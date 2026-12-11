-- Кубики, шаг 2: доступ владельца к пульту и расширенная статистика.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно.

-- владельцы пульта: аккаунты с почтой и паролем, добавляются вручную через SQL
create table if not exists public.admins (id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public._is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where id = auth.uid())
      or coalesce((select is_admin from public.players where id = auth.uid()), false)
$$;
revoke all on function public._is_admin() from public, anon, authenticated;

-- события: open (зашёл), end (партия окончена), share (поделился), ping (раз в минуту, пока играет)
create or replace function public.log_event(p_kind text, p_mode text default null, p_score int default null) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if p_kind not in ('open', 'end', 'share', 'ping') then return; end if;
  if p_mode is not null and p_mode not in ('classic', 'daily') then return; end if;
  if not exists (select 1 from public.players where id = uid) then return; end if;
  if (select count(*) from public.events where player = uid and at > now() - interval '1 hour') >= 300 then return; end if;
  insert into public.events (player, kind, mode, score)
  values (uid, p_kind, p_mode, case when p_score between 0 and 1000000 then p_score end);
end $$;

create or replace function public.stats() returns json
language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if not public._is_admin() then raise exception 'forbidden'; end if;
  return (
    with ev as (
      select e.player, e.kind, e.mode, (e.at at time zone 'UTC')::date as d
      from public.events e where e.at > now() - interval '60 days'
    ), pl as (
      select p.id, (p.created_at at time zone 'UTC')::date as d0 from public.players p
    ), pd as (                      -- игрок × день: минуты (пинги) и партии
      select player, d, count(*) filter (where kind = 'ping') as mins, count(*) filter (where kind = 'end') as games
      from ev group by player, d
    ), days as (
      select g::date as d from generate_series(today - 29, today, interval '1 day') g
    ), act as (select distinct player, d from ev)
    select json_build_object(
      'today', today,
      'players', (select count(*) from pl),
      'played', (select count(distinct player) from ev where kind = 'end'),
      'friendships', (select count(*) / 2 from public.friends),
      'sharers', (select count(distinct player) from ev where kind = 'share'),
      'mins_avg', (select round(avg(mins)::numeric, 1) from pd),
      'games_avg', (select round(avg(games)::numeric, 1) from pd),
      'd1', (select json_build_object('cohort', count(*), 'back', count(*) filter (where exists
               (select 1 from act a where a.player = pl.id and a.d = pl.d0 + 1)))
             from pl where pl.d0 between today - 30 and today - 1),
      'd7', (select json_build_object('cohort', count(*), 'back', count(*) filter (where exists
               (select 1 from act a where a.player = pl.id and a.d = pl.d0 + 7)))
             from pl where pl.d0 between today - 37 and today - 7),
      'best', (select coalesce(max(classic_best), 0) from public.players),
      'days', (select json_agg(json_build_object(
                 'd', days.d,
                 'dau', (select count(distinct a.player) from act a where a.d = days.d),
                 'new', (select count(*) from pl where pl.d0 = days.d),
                 'games', (select count(*) from ev where ev.d = days.d and ev.kind = 'end'),
                 'daily', (select count(distinct ev.player) from ev where ev.d = days.d and ev.kind = 'end' and ev.mode = 'daily'),
                 'mins', (select coalesce(sum(pd.mins), 0) from pd where pd.d = days.d),
                 'shares', (select count(*) from ev where ev.d = days.d and ev.kind = 'share')
               ) order by days.d) from days)
    )
  );
end $$;

revoke all on function public.log_event(text, text, int), public.stats() from public, anon;
grant execute on function public.log_event(text, text, int), public.stats() to authenticated;
