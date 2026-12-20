-- «Выход»: прогресс в аккаунте, перенос на другой телефон по коду, статистика для пульта, уровни больше 999.
-- Вставить целиком в Supabase → SQL Editor → Run, после 004_challenges.sql. Можно запускать повторно.
-- Безопасность: к таблицам нет прямого доступа — только через функции ниже, каждая работает от имени игрока (auth.uid()).

-- 1. Прогресс игрока (звёзды, рекорды, монеты, серия). Хранится как JSON, телефон сливает его со своим.
create table if not exists public.vyhod_progress (
  player uuid primary key references public.players(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.vyhod_progress enable row level security;
revoke all on public.vyhod_progress from anon, authenticated;

create or replace function public.vyhod_save(p_data jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or length(p_data::text) > 65536 then raise exception 'bad_input'; end if;
  insert into public.vyhod_progress (player, data) values (uid, p_data)
    on conflict (player) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function public.vyhod_load() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  return (select data from public.vyhod_progress where player = uid);
end $$;

-- 2. Перенос прогресса: код из 8 знаков показывается на старом телефоне и вводится на новом.
create table if not exists public.vyhod_codes (
  code text primary key,
  player uuid not null unique references public.players(id) on delete cascade,
  at timestamptz not null default now()
);
create table if not exists public.vyhod_restore_tries (
  player uuid not null references public.players(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists vyhod_restore_tries_player_at on public.vyhod_restore_tries (player, at);
alter table public.vyhod_codes enable row level security;
alter table public.vyhod_restore_tries enable row level security;
revoke all on public.vyhod_codes, public.vyhod_restore_tries from anon, authenticated;

create or replace function public.vyhod_code() returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); c text; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  select code into c from public.vyhod_codes where player = uid;
  if c is not null then return c; end if;
  loop
    c := '';
    for i in 1..8 loop c := c || substr(abc, 1 + floor(random() * 32)::int, 1); end loop;
    begin
      insert into public.vyhod_codes (code, player) values (c, uid);
      return c;
    exception when unique_violation then -- такой код уже есть, пробуем другой
    end;
  end loop;
end $$;

-- вернуть прогресс по коду (null — код не найден); не больше 10 попыток в час, чтобы коды нельзя было перебрать
create or replace function public.vyhod_restore(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); src uuid; d jsonb;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if (select count(*) from public.vyhod_restore_tries where player = uid and at > now() - interval '1 hour') >= 10 then
    raise exception 'too_many';
  end if;
  insert into public.vyhod_restore_tries (player) values (uid);
  -- неверный код не бросает ошибку, а возвращает null: иначе откатилась бы и запись о попытке
  if p_code is null or upper(p_code) !~ '^[A-Z2-9]{8}$' then return null; end if;
  select player into src from public.vyhod_codes where code = upper(p_code);
  if src is null then return null; end if;
  select data into d from public.vyhod_progress where player = src;
  if d is null then return null; end if;
  insert into public.vyhod_progress (player, data) values (uid, d)
    on conflict (player) do update set data = excluded.data, updated_at = now();
  return d;
end $$;

-- 3. События для пульта: открыл игру, начал уровень, прошёл, бросил, взял подсказку, посмотрел рекламу, купил.
create table if not exists public.vyhod_events (
  id bigint generated always as identity primary key,
  player uuid not null references public.players(id) on delete cascade,
  kind text not null check (kind in ('open', 'start', 'win', 'quit', 'hint', 'ad', 'buy', 'ping')),
  level int,            -- номер уровня; 0 — уровень дня
  moves int,
  at timestamptz not null default now()
);
create index if not exists vyhod_events_player_at on public.vyhod_events (player, at);
create index if not exists vyhod_events_at on public.vyhod_events (at);
alter table public.vyhod_events enable row level security;
revoke all on public.vyhod_events from anon, authenticated;

create or replace function public.vyhod_log(p_kind text, p_level int default null, p_moves int default null) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_kind not in ('open', 'start', 'win', 'quit', 'hint', 'ad', 'buy', 'ping') then return; end if;
  if not exists (select 1 from public.players where id = uid) then return; end if;
  if (select count(*) from public.vyhod_events where player = uid and at > now() - interval '1 hour') >= 400 then return; end if;
  insert into public.vyhod_events (player, kind, level, moves)
  values (uid, p_kind, case when p_level between 0 and 100000 then p_level end, case when p_moves between 0 and 9999 then p_moves end);
end $$;

-- статистика «Выхода» для пульта (только владельцам): игроки, возврат, минуты и где бросают
create or replace function public.vyhod_stats() returns json
language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if not public._is_admin() then raise exception 'forbidden'; end if;
  return (
    with ev as (
      select e.player, e.kind, e.level, (e.at at time zone 'UTC')::date as d from public.vyhod_events e where e.at > now() - interval '60 days'
    ), pl as (
      select player, min(d) as d0 from ev group by player
    ), act as (select distinct player, d from ev), pd as (
      select player, d, count(*) filter (where kind = 'ping') as mins, count(*) filter (where kind = 'win') as wins from ev group by player, d
    ), lv as (
      select level, count(distinct player) filter (where kind = 'start') as started, count(distinct player) filter (where kind = 'win') as won
      from ev where level > 0 group by level
    )
    select json_build_object(
      'players', (select count(*) from pl),
      'played', (select count(distinct player) from ev where kind = 'win'),
      'mins_avg', (select round(avg(mins)::numeric, 1) from pd),
      'wins_avg', (select round(avg(wins)::numeric, 1) from pd),
      'd1', (select json_build_object('cohort', count(*), 'back', count(*) filter (where exists
               (select 1 from act a where a.player = pl.player and a.d = pl.d0 + 1))) from pl where pl.d0 between today - 30 and today - 1),
      'd7', (select json_build_object('cohort', count(*), 'back', count(*) filter (where exists
               (select 1 from act a where a.player = pl.player and a.d = pl.d0 + 7))) from pl where pl.d0 between today - 37 and today - 7),
      'max_level', (select coalesce(max(level), 0) from ev where kind = 'win'),
      'levels', (select coalesce(json_agg(json_build_object('n', level, 'started', started, 'won', won) order by level), '[]') from lv where level <= 200),
      'ads', (select count(*) from ev where kind = 'ad'),
      'buys', (select count(*) from ev where kind = 'buy'),
      'hints', (select count(*) from ev where kind = 'hint'),
      'days', (select coalesce(json_agg(json_build_object('d', g.d,
          'dau', (select count(*) from act a where a.d = g.d), 'new', (select count(*) from pl where pl.d0 = g.d),
          'wins', (select count(*) from ev where ev.d = g.d and ev.kind = 'win'), 'mins', (select count(*) from ev where ev.d = g.d and ev.kind = 'ping'),
          'ads', (select count(*) from ev where ev.d = g.d and ev.kind = 'ad'), 'buys', (select count(*) from ev where ev.d = g.d and ev.kind = 'buy')
        ) order by g.d), '[]') from (select generate_series(today - 29, today, interval '1 day')::date as d) g)
    ));
end $$;

-- 4. Уровней теперь больше 999: вызовы друзьям принимают номера до 9999.
alter table public.challenges drop constraint if exists challenges_level_check;
alter table public.challenges add constraint challenges_level_check
  check (level ~ '^([1-9][0-9]{0,3}|d[0-9]{4}-[0-9]{2}-[0-9]{2})$');

create or replace function public.challenge_create(p_game text, p_level text, p_moves int) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cid text;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_game is distinct from 'vyhod' or p_level !~ '^([1-9][0-9]{0,3}|d[0-9]{4}-[0-9]{2}-[0-9]{2})$'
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

-- Удалить свои данные (требование Google Play): анонимный аккаунт и всё, что к нему привязано
-- (прогресс, коды, события, вызовы, ответы, отзывы — через каскад от auth.users). Админа не удаляем.
create or replace function public.vyhod_forget() returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from public.admins where id = uid) then raise exception 'admin'; end if;
  delete from auth.users where id = uid;
end $$;

revoke all on function public.vyhod_save(jsonb), public.vyhod_load(), public.vyhod_code(), public.vyhod_restore(text),
  public.vyhod_log(text, int, int), public.vyhod_stats(), public.vyhod_forget() from public, anon;
grant execute on function public.vyhod_save(jsonb), public.vyhod_load(), public.vyhod_code(), public.vyhod_restore(text),
  public.vyhod_log(text, int, int), public.vyhod_stats(), public.vyhod_forget() to authenticated;
