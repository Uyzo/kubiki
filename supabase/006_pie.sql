-- Pie or Lie: стол для друзей по ссылке.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно. Нужны таблица players и функция me() из schema.sql.
-- Как устроено: сервер выдаёт зерно партии и хранит по порядку ходы; карты и правила каждый телефон считает сам и одинаково.
-- Безопасность: к таблицам нет прямого доступа, только через функции ниже. Каждая работает от имени игрока (auth.uid()),
-- пускает только сидящих за этим столом, проверяет входные данные и ограничивает частоту. Столы старше суток удаляются.

create table if not exists public.pie_rooms (
  id text primary key check (id ~ '^[a-z2-9]{6}$'),       -- код стола из ссылки
  host uuid not null references public.players(id) on delete cascade,
  level int not null default 1 check (level between 1 and 3),  -- сила ботов на пустых местах
  gen int not null default 0,                              -- номер партии за этим столом, 0 — ещё не играли
  seed bigint,
  playing boolean not null default false,
  created_at timestamptz not null default now(),
  moved_at timestamptz not null default now()              -- время последнего хода или начала партии
);
create table if not exists public.pie_seats (
  room text not null references public.pie_rooms(id) on delete cascade,
  seat int not null check (seat between 0 and 3),
  player uuid not null references public.players(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 14),
  hero text not null check (hero ~ '^[a-z]{2,12}$'),
  thr text not null check (thr ~ '^[a-z]{2,12}$'),
  left_at timestamptz,                                     -- вышел из-за стола во время партии
  seen_at timestamptz not null default now(),
  primary key (room, seat), unique (room, player)
);
create table if not exists public.pie_moves (
  room text not null references public.pie_rooms(id) on delete cascade,
  gen int not null,
  n int not null check (n between 0 and 999),
  seat int not null check (seat between 0 and 3),
  move jsonb not null,
  primary key (room, gen, n)
);
create table if not exists public.pie_tries (              -- против перебора кодов
  player uuid not null references public.players(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists pie_rooms_host_at on public.pie_rooms (host, created_at);
create index if not exists pie_rooms_created on public.pie_rooms (created_at);
create index if not exists pie_seats_player on public.pie_seats (player);
create index if not exists pie_tries_player_at on public.pie_tries (player, at);

alter table public.pie_rooms enable row level security;
alter table public.pie_seats enable row level security;
alter table public.pie_moves enable row level security;
alter table public.pie_tries enable row level security;
revoke all on public.pie_rooms, public.pie_seats, public.pie_moves, public.pie_tries from public, anon, authenticated;

create or replace function public._pie_name(p text) returns text
language sql immutable set search_path = '' as $$
  select coalesce(nullif(trim(left(regexp_replace(regexp_replace(coalesce(p, ''), '[[:cntrl:]<>&"@/\\]', '', 'g'), '\s+', ' ', 'g'), 14)), ''), 'Player')
$$;

-- накрыть стол: хозяин сразу садится на место 0
create or replace function public.pie_create(p_name text, p_hero text, p_thr text, p_level int) returns text
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); rid text; abc constant text := 'abcdefghjkmnpqrstuvwxyz23456789'; i int; b bytea;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_hero is null or p_hero !~ '^[a-z]{2,12}$' or p_thr is null or p_thr !~ '^[a-z]{2,12}$' or p_level is null or p_level not between 1 and 3 then raise exception 'bad_input'; end if;
  if (select count(*) from public.pie_rooms where host = uid and created_at > now() - interval '1 day') >= 40 then raise exception 'too_many'; end if;
  delete from public.pie_rooms where id in (select id from public.pie_rooms where created_at < now() - interval '1 day' limit 200);
  delete from public.pie_tries where at < now() - interval '1 day';
  for t in 1..8 loop
    b := decode(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'hex'); rid := '';
    foreach i in array array[0, 1, 2, 3, 4, 5] loop rid := rid || substr(abc, 1 + get_byte(b, i) % length(abc), 1); end loop;
    begin
      insert into public.pie_rooms (id, host, level) values (rid, uid, p_level);
      insert into public.pie_seats (room, seat, player, name, hero, thr) values (rid, 0, uid, public._pie_name(p_name), p_hero, p_thr);
      return rid;
    exception when unique_violation then null;
    end;
  end loop;
  raise exception 'try_again';
end $$;

-- сесть за стол по коду; кто уже сидит, возвращается на своё место
create or replace function public.pie_join(p_room text, p_name text, p_hero text, p_thr text) returns int
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.pie_rooms; s int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_hero is null or p_hero !~ '^[a-z]{2,12}$' or p_thr is null or p_thr !~ '^[a-z]{2,12}$' then raise exception 'bad_input'; end if;
  if (select count(*) from public.pie_tries where player = uid and at > now() - interval '10 minutes') >= 20 then raise exception 'too_many'; end if;
  select * into r from public.pie_rooms where id = p_room for update;
  if not found then insert into public.pie_tries (player) values (uid); return -1; end if;   -- такого стола нет
  select seat into s from public.pie_seats where room = r.id and player = uid;
  if found then
    if r.playing then update public.pie_seats set seen_at = now(), left_at = null where room = r.id and player = uid;
    else update public.pie_seats set seen_at = now(), left_at = null, name = public._pie_name(p_name), hero = p_hero, thr = p_thr where room = r.id and player = uid; end if;
    return s;
  end if;
  if r.playing then return -3; end if;                                                        -- партия уже идёт
  select min(x) into s from generate_series(0, 3) x where not exists (select 1 from public.pie_seats where room = r.id and seat = x);
  if s is null then return -2; end if;                                                        -- мест нет
  insert into public.pie_seats (room, seat, player, name, hero, thr) values (r.id, s, uid, public._pie_name(p_name), p_hero, p_thr);
  return s;
end $$;

-- начать партию (первую или следующую): только хозяин и только вдвоём и больше
create or replace function public.pie_start(p_room text) returns int
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.pie_rooms;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.pie_rooms where id = p_room for update;
  if not found or r.host <> uid then raise exception 'not_host'; end if;
  if r.playing then return r.gen; end if;
  if r.gen >= 60 then raise exception 'too_many'; end if;
  delete from public.pie_seats where room = r.id and player <> uid and (left_at is not null or seen_at < now() - interval '1 minute');
  if (select count(*) from public.pie_seats where room = r.id) < 2 then raise exception 'need_two'; end if;
  delete from public.pie_moves where room = r.id;
  update public.pie_rooms set gen = gen + 1, playing = true, moved_at = now(), seed = floor(random() * 4294967296)::bigint where id = r.id;
  return r.gen + 1;
end $$;

-- состояние стола и новые ходы; заодно отмечает, что игрок на связи
create or replace function public.pie_sync(p_room text, p_gen int, p_from int) returns json
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.pie_rooms; s int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  update public.pie_seats set seen_at = now() where room = p_room and player = uid returning seat into s;
  if not found then return null; end if;
  select * into r from public.pie_rooms where id = p_room;
  return json_build_object('gen', r.gen, 'playing', r.playing, 'seed', r.seed, 'level', r.level, 'me', s,
    'host', (select seat from public.pie_seats where room = r.id and player = r.host),
    'seats', (select json_agg(json_build_object('seat', x.seat, 'name', x.name, 'hero', x.hero, 'thr', x.thr, 'left', x.left_at is not null, 'gone', x.left_at is not null or x.seen_at < now() - interval '20 seconds') order by x.seat) from public.pie_seats x where x.room = r.id),
    'moves', (select coalesce(json_agg(json_build_object('n', m.n, 's', m.seat, 'm', m.move) order by m.n), '[]') from public.pie_moves m where m.room = r.id and m.gen = r.gen and m.n >= case when p_gen = r.gen then greatest(coalesce(p_from, 0), 0) else 0 end));
end $$;

-- записать ход. За себя можно всегда; за другого — только «сам» ({"a":"auto"}), если он молчит 25 секунд или ушёл
create or replace function public.pie_move(p_room text, p_gen int, p_n int, p_seat int, p_move jsonb) returns boolean
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.pie_rooms; mine int; x public.pie_seats; wait interval;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select seat into mine from public.pie_seats where room = p_room and player = uid;
  if not found then raise exception 'not_here'; end if;
  if p_move is null or jsonb_typeof(p_move) <> 'object' or octet_length(p_move::text) > 160 or coalesce(p_move->>'a', '') not in ('serve', 'call', 'believe', 'special', 'press', 'auto')
     or p_n is null or p_n not between 0 and 999 or p_seat is null then raise exception 'bad_input'; end if;
  select * into r from public.pie_rooms where id = p_room for update;
  if not r.playing or r.gen is distinct from p_gen then return false; end if;
  if p_n <> (select count(*) from public.pie_moves where room = r.id and gen = r.gen) then return false; end if;  -- кто-то успел раньше
  if p_seat <> mine then
    if p_move <> '{"a":"auto"}'::jsonb then raise exception 'not_yours'; end if;
    select * into x from public.pie_seats where room = r.id and seat = p_seat;
    if not found then raise exception 'bad_input'; end if;
    wait := case when x.left_at is not null then interval '0' when x.seen_at < now() - interval '20 seconds' then interval '8 seconds' else interval '25 seconds' end;
    if r.moved_at > now() - wait then return false; end if;
  end if;
  insert into public.pie_moves (room, gen, n, seat, move) values (r.id, r.gen, p_n, p_seat, p_move);
  update public.pie_rooms set moved_at = now() where id = r.id;
  return true;
end $$;

-- партия закончилась: стол снова ждёт хозяина
create or replace function public.pie_done(p_room text, p_gen int) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.pie_seats where room = p_room and player = uid) then raise exception 'not_here'; end if;
  update public.pie_rooms set playing = false where id = p_room and gen = p_gen and playing
    and (select count(*) from public.pie_moves where room = p_room and gen = p_gen) >= 1;
  if found then delete from public.pie_seats where room = p_room and left_at is not null and player <> (select host from public.pie_rooms where id = p_room); end if;  -- кто ушёл, освобождает место
end $$;

-- уйти: до партии место освобождается, во время партии за ушедшего ходит компьютер; ушёл хозяин до партии — стол закрыт
create or replace function public.pie_leave(p_room text) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.pie_rooms;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.pie_rooms where id = p_room for update; if not found then return; end if;
  if r.playing then update public.pie_seats set left_at = now() where room = r.id and player = uid;
  elsif r.host = uid then delete from public.pie_rooms where id = r.id;
  else delete from public.pie_seats where room = r.id and player = uid; end if;
end $$;

revoke all on function public._pie_name(text), public.pie_create(text, text, text, int), public.pie_join(text, text, text, text), public.pie_start(text),
  public.pie_sync(text, int, int), public.pie_move(text, int, int, int, jsonb), public.pie_done(text, int), public.pie_leave(text) from public, anon, authenticated;
grant execute on function public.pie_create(text, text, text, int), public.pie_join(text, text, text, text), public.pie_start(text),
  public.pie_sync(text, int, int), public.pie_move(text, int, int, int, jsonb), public.pie_done(text, int), public.pie_leave(text) to authenticated;
