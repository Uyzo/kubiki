-- Кубики: рейтинг (мир и друзья) и статистика.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно.
-- Безопасность: к таблицам у игроков нет прямого доступа, только через функции ниже.
-- Каждая функция работает от имени игрока (auth.uid()) и проверяет входные данные.

create table if not exists public.players (
  id uuid primary key references auth.users(id) on delete cascade,
  nick text not null,
  code text not null unique,                 -- код для добавления в друзья
  classic_best int not null default 0,
  is_admin boolean not null default false,   -- видит статистику
  created_at timestamptz not null default now()
);
create table if not exists public.daily_scores (
  player uuid not null references public.players(id) on delete cascade,
  day date not null,
  score int not null,
  at timestamptz not null default now(),
  primary key (player, day)
);
create table if not exists public.friends (
  a uuid not null references public.players(id) on delete cascade,
  b uuid not null references public.players(id) on delete cascade,
  at timestamptz not null default now(),
  primary key (a, b)
);
create table if not exists public.events (
  id bigint generated always as identity primary key,
  player uuid not null references public.players(id) on delete cascade,
  kind text not null,
  mode text,
  score int,
  at timestamptz not null default now()
);
create index if not exists events_player_at on public.events (player, at);
create index if not exists events_at on public.events (at);
create index if not exists daily_day_score on public.daily_scores (day, score desc);
create index if not exists players_best on public.players (classic_best desc);

alter table public.players enable row level security;
alter table public.daily_scores enable row level security;
alter table public.friends enable row level security;
alter table public.events enable row level security;
revoke all on public.players, public.daily_scores, public.friends, public.events from anon, authenticated;

-- проверка ника: 2–16 символов, буквы, цифры, пробел, _ - .
create or replace function public._clean_nick(p text) returns text
language plpgsql immutable set search_path = '' as $$
declare n text := regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g');
begin
  if char_length(n) < 2 or char_length(n) > 16 or n !~ '^[[:alnum:] _.\-]+$' then
    raise exception 'bad_nick';
  end if;
  return n;
end $$;

-- создать игрока при первом входе (ник «Игрок 1234»), вернуть свои данные
create or replace function public.me() returns json
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.players;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.players where id = uid;
  if not found then
    insert into public.players (id, nick, code)
    values (uid, 'Игрок ' || (1000 + floor(random() * 9000))::int,
            substr(md5(gen_random_uuid()::text), 1, 8))
    returning * into r;
  end if;
  return json_build_object('nick', r.nick, 'code', r.code, 'best', r.classic_best, 'admin', r.is_admin);
end $$;

create or replace function public.set_nick(p_nick text) returns text
language plpgsql security definer set search_path = '' as $$
declare n text := public._clean_nick(p_nick);
begin
  update public.players set nick = n where id = auth.uid();
  if not found then raise exception 'no_player'; end if;
  return n;
end $$;

create or replace function public.submit_classic(p_score int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_score is null or p_score < 0 or p_score > 1000000 then raise exception 'bad_score'; end if;
  update public.players set classic_best = greatest(classic_best, p_score) where id = auth.uid();
end $$;

create or replace function public.submit_daily(p_day date, p_score int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_score is null or p_score < 0 or p_score > 1000000 then raise exception 'bad_score'; end if;
  -- только вчера/сегодня/завтра по UTC: у игроков разные часовые пояса
  if p_day is null or p_day < current_date - 1 or p_day > current_date + 1 then raise exception 'bad_day'; end if;
  if not exists (select 1 from public.players where id = auth.uid()) then raise exception 'no_player'; end if;
  insert into public.daily_scores (player, day, score) values (auth.uid(), p_day, p_score)
  on conflict (player, day) do nothing;   -- одна попытка в день: первый результат окончательный
end $$;

-- добавить в друзья по коду (дружба взаимная)
create or replace function public.add_friend(p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); other public.players;
begin
  select * into other from public.players where code = p_code;
  if not found or other.id = uid then return null; end if;
  if (select count(*) from public.friends where a = uid) >= 300 then raise exception 'too_many_friends'; end if;
  insert into public.friends (a, b) values (uid, other.id), (other.id, uid) on conflict do nothing;
  return other.nick;
end $$;

-- рейтинг: p_scope 'world' | 'friends', p_kind 'daily' | 'classic'. Без id игроков наружу.
create or replace function public.leaderboard(p_scope text, p_kind text, p_day date default null)
returns table (pos bigint, nick text, score int, me boolean)
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if p_scope not in ('world', 'friends') or p_kind not in ('daily', 'classic') then raise exception 'bad_args'; end if;
  return query
  with pool as (
    select p.id from public.players p
    where p_scope = 'world' or p.id = uid or p.id in (select f.b from public.friends f where f.a = uid)
  ), s as (
    select p.id, p.nick, case when p_kind = 'classic' then p.classic_best else d.score end as sc,
           case when p_kind = 'classic' then p.created_at else d.at end as t
    from public.players p
    join pool on pool.id = p.id
    left join public.daily_scores d on p_kind = 'daily' and d.player = p.id and d.day = p_day
  ), ranked as (
    select row_number() over (order by s.sc desc, s.t asc) as pos, s.id, s.nick, s.sc
    from s where s.sc is not null and s.sc > 0
  )
  select r.pos, r.nick, r.sc, r.id = uid from ranked r
  where r.pos <= 50 or r.id = uid
  order by r.pos;
end $$;

-- статистика событий: open, start, end, share
create or replace function public.log_event(p_kind text, p_mode text default null, p_score int default null) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if p_kind not in ('open', 'start', 'end', 'share') then return; end if;
  if p_mode is not null and p_mode not in ('classic', 'daily') then return; end if;
  if not exists (select 1 from public.players where id = uid) then return; end if;
  -- защита от мусора: не больше 300 событий в час от одного игрока
  if (select count(*) from public.events where player = uid and at > now() - interval '1 hour') >= 300 then return; end if;
  insert into public.events (player, kind, mode, score)
  values (uid, p_kind, p_mode, case when p_score between 0 and 1000000 then p_score end);
end $$;

-- сводка для владельца (is_admin)
create or replace function public.stats() returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if not coalesce((select is_admin from public.players where id = auth.uid()), false) then raise exception 'forbidden'; end if;
  return json_build_object(
    'players', (select count(*) from public.players),
    'days', (select coalesce(json_agg(x order by x.day desc), '[]') from (
      select (e.at at time zone 'UTC')::date as day,
             count(distinct e.player) as players,
             count(*) filter (where e.kind = 'end') as games,
             count(*) filter (where e.kind = 'share') as shares,
             count(distinct e.player) filter (where (p.created_at at time zone 'UTC')::date = (e.at at time zone 'UTC')::date) as new
      from public.events e join public.players p on p.id = e.player
      where e.at > now() - interval '14 days' group by 1) x),
    'd1', (select json_build_object('cohort', count(*), 'returned', count(*) filter (where exists (
              select 1 from public.events e where e.player = p.id
              and (e.at at time zone 'UTC')::date = (p.created_at at time zone 'UTC')::date + 1)))
           from public.players p where p.created_at < date_trunc('day', now())
             and p.created_at > now() - interval '30 days')
  );
end $$;

revoke all on function public._clean_nick(text) from public, anon, authenticated;
revoke all on function public.me(), public.set_nick(text), public.submit_classic(int), public.submit_daily(date, int),
  public.add_friend(text), public.leaderboard(text, text, date), public.log_event(text, text, int), public.stats() from public, anon;
grant execute on function public.me(), public.set_nick(text), public.submit_classic(int), public.submit_daily(date, int),
  public.add_friend(text), public.leaderboard(text, text, date), public.log_event(text, text, int), public.stats() to authenticated;
