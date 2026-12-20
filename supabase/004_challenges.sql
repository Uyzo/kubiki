-- Вызовы друзьям с ответом («Аня прошла твой вызов за 7 ходов — ответь»).
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно.
-- Безопасность: как и раньше, к таблицам нет прямого доступа — только через функции ниже.
-- Каждая функция работает от имени игрока (auth.uid()), проверяет входные данные и ограничивает частоту.

create table if not exists public.challenges (
  id text primary key,                                   -- короткий код для ссылки
  owner uuid not null references public.players(id) on delete cascade,
  game text not null check (game in ('vyhod')),
  level text not null check (level ~ '^([1-9][0-9]{0,2}|d[0-9]{4}-[0-9]{2}-[0-9]{2})$'),  -- '12' или 'd2026-12-20'
  moves int not null check (moves between 1 and 999),
  parent text references public.challenges(id) on delete set null,  -- ответом на какой вызов создан
  at timestamptz not null default now()
);
create table if not exists public.challenge_answers (
  id bigint generated always as identity primary key,
  challenge text not null references public.challenges(id) on delete cascade,
  player uuid not null references public.players(id) on delete cascade,
  moves int not null check (moves between 1 and 999),
  counter text references public.challenges(id) on delete set null,  -- встречный вызов от ответившего
  seen boolean not null default false,
  at timestamptz not null default now(),
  unique (challenge, player)
);
create index if not exists challenges_owner_at on public.challenges (owner, at);
create index if not exists answers_challenge on public.challenge_answers (challenge);
create index if not exists answers_player_at on public.challenge_answers (player, at);

alter table public.challenges enable row level security;
alter table public.challenge_answers enable row level security;
revoke all on public.challenges, public.challenge_answers from anon, authenticated;

-- создать вызов; одинаковый вызов за последние сутки не дублируется
create or replace function public.challenge_create(p_game text, p_level text, p_moves int) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cid text;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_game is distinct from 'vyhod' or p_level !~ '^([1-9][0-9]{0,2}|d[0-9]{4}-[0-9]{2}-[0-9]{2})$'
     or p_moves is null or p_moves not between 1 and 999 then raise exception 'bad_input'; end if;
  select id into cid from public.challenges
    where owner = uid and game = p_game and level = p_level and moves = p_moves and at > now() - interval '1 day' limit 1;
  if cid is not null then return cid; end if;
  if (select count(*) from public.challenges where owner = uid and at > now() - interval '1 day') >= 60 then
    raise exception 'too_many';
  end if;
  cid := substr(md5(gen_random_uuid()::text), 1, 10);
  insert into public.challenges (id, owner, game, level, moves) values (cid, uid, p_game, p_level, p_moves);
  return cid;
end $$;

-- прочитать вызов по коду из ссылки: кто бросил и за сколько ходов
create or replace function public.challenge_get(p_id text) returns json
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r record;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select c.game, c.level, c.moves, c.owner = uid as mine, p.nick into r
    from public.challenges c join public.players p on p.id = c.owner where c.id = p_id;
  if not found then return null; end if;
  return json_build_object('game', r.game, 'level', r.level, 'moves', r.moves, 'mine', r.mine, 'nick', r.nick);
end $$;

-- ответить на вызов своим результатом; создаётся встречный вызов, чтобы автор мог ответить
create or replace function public.challenge_answer(p_id text, p_moves int) returns json
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); c public.challenges; a public.challenge_answers; cid text;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_moves is null or p_moves not between 1 and 999 then raise exception 'bad_input'; end if;
  select * into c from public.challenges where id = p_id;
  if not found then raise exception 'no_challenge'; end if;
  if c.owner = uid then raise exception 'own'; end if;
  if (select count(*) from public.challenge_answers where player = uid and at > now() - interval '1 day') >= 100 then
    raise exception 'too_many';
  end if;
  select * into a from public.challenge_answers where challenge = p_id and player = uid;
  if found and a.moves <= p_moves then
    return json_build_object('counter', a.counter, 'moves', c.moves, 'best', a.moves);
  end if;
  -- встречный вызов: тот же уровень, мой результат
  select id into cid from public.challenges
    where owner = uid and game = c.game and level = c.level and moves = p_moves and parent = p_id limit 1;
  if cid is null then
    cid := substr(md5(gen_random_uuid()::text), 1, 10);
    insert into public.challenges (id, owner, game, level, moves, parent) values (cid, uid, c.game, c.level, p_moves, p_id);
  end if;
  insert into public.challenge_answers (challenge, player, moves, counter) values (p_id, uid, p_moves, cid)
    on conflict (challenge, player) do update set moves = excluded.moves, counter = excluded.counter, seen = false, at = now();
  return json_build_object('counter', cid, 'moves', c.moves, 'best', p_moves);
end $$;

-- новые ответы на мои вызовы (до 20)
create or replace function public.challenge_inbox() returns json
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  return (select coalesce(json_agg(x order by x.at desc), '[]') from (
    select a.id, p.nick, a.moves, c.moves as my_moves, c.game, c.level, a.counter, a.at
      from public.challenge_answers a
      join public.challenges c on c.id = a.challenge
      join public.players p on p.id = a.player
     where c.owner = uid and not a.seen
     order by a.at desc limit 20) x);
end $$;

-- отметить ответы прочитанными (только ответы на свои вызовы)
create or replace function public.challenge_seen(p_ids bigint[]) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if coalesce(array_length(p_ids, 1), 0) > 50 then raise exception 'bad_input'; end if;
  update public.challenge_answers a set seen = true
    from public.challenges c where c.id = a.challenge and c.owner = uid and a.id = any(p_ids);
end $$;

revoke all on function public.challenge_create(text, text, int), public.challenge_get(text), public.challenge_answer(text, int),
  public.challenge_inbox(), public.challenge_seen(bigint[]) from public, anon;
grant execute on function public.challenge_create(text, text, int), public.challenge_get(text), public.challenge_answer(text, int),
  public.challenge_inbox(), public.challenge_seen(bigint[]) to authenticated;
