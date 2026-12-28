-- Hot Four: стол по приглашению, случайные соперники, недельные лиги (только живые игроки), настройки магазина и новые альбомы.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно. Нужны таблица players и функция me() из schema.sql.
-- Как устроено: сервер выдаёт зерно партии и хранит по порядку ходы; карты и правила каждый телефон считает сам и одинаково.
-- Безопасность: к таблицам нет прямого доступа, только через функции. Каждая работает от имени игрока (auth.uid()), проверяет входные данные и частоту.

create table if not exists public.hot_rooms (
  id text primary key check (id ~ '^[a-z2-9]{6}$'),
  open boolean not null,                                   -- true — случайные соперники, false — по приглашению
  host uuid not null references public.players(id) on delete cascade,
  tbl text not null check (tbl in ('warm', 'spark', 'flame', 'blaze', 'inferno')),
  gen int not null default 0, seed bigint, playing boolean not null default false,
  floor bigint not null default 0,                         -- самый тонкий кошелёк за столом при старте: от него предел множителя
  created_at timestamptz not null default now(), joined_at timestamptz not null default now(), moved_at timestamptz not null default now()
);
create table if not exists public.hot_seats (
  room text not null references public.hot_rooms(id) on delete cascade, seat int not null check (seat between 0 and 3),
  player uuid not null references public.players(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 16), hero text not null check (hero ~ '^[a-z]{2,12}$'), wallet bigint not null default 0 check (wallet >= 0),
  left_at timestamptz, seen_at timestamptz not null default now(), primary key (room, seat), unique (room, player)
);
create table if not exists public.hot_moves (
  room text not null references public.hot_rooms(id) on delete cascade, gen int not null, n int not null check (n between 0 and 1999), seat int not null check (seat between 0 and 3), move jsonb not null, primary key (room, gen, n)
);
create table if not exists public.hot_tries (player uuid not null references public.players(id) on delete cascade, at timestamptz not null default now(), kind text not null default 'code');
create table if not exists public.hot_week (
  player uuid not null references public.players(id) on delete cascade, week int not null, tier int not null check (tier between 0 and 6), grp int not null,
  name text not null, hero text not null, cups int not null default 0, n int not null default 0, day date not null default current_date, day_n int not null default 0, at timestamptz not null default now(), next int, primary key (player, week)
);
create table if not exists public.hot_reports (player uuid not null references public.players(id) on delete cascade, by_player uuid not null references public.players(id) on delete cascade, name text not null, at timestamptz not null default now(), primary key (player, by_player));
create table if not exists public.hot_conf (key text primary key, val jsonb not null);
create table if not exists public.hot_packs (id text primary key check (id ~ '^[a-z0-9_]{2,20}$'), body jsonb not null check (octet_length(body::text) < 90000));
insert into public.hot_conf values ('coins_off', '[]'), ('gems_off', '[]') on conflict do nothing;   -- страны, где пакеты монет или алмазов не показываем: ["AU","BE"]
create index if not exists hot_rooms_wait on public.hot_rooms (tbl, created_at) where open and not playing;
create index if not exists hot_rooms_host on public.hot_rooms (host, created_at); create index if not exists hot_rooms_created on public.hot_rooms (created_at);
create index if not exists hot_seats_player on public.hot_seats (player); create index if not exists hot_tries_at on public.hot_tries (player, at); create index if not exists hot_week_grp on public.hot_week (week, tier, grp, cups desc);

alter table public.hot_rooms enable row level security; alter table public.hot_seats enable row level security; alter table public.hot_moves enable row level security; alter table public.hot_tries enable row level security;
alter table public.hot_week enable row level security; alter table public.hot_reports enable row level security; alter table public.hot_conf enable row level security; alter table public.hot_packs enable row level security;
revoke all on public.hot_rooms, public.hot_seats, public.hot_moves, public.hot_tries, public.hot_week, public.hot_reports, public.hot_conf, public.hot_packs from public, anon, authenticated;

-- имя: чистим, а если на него пожаловались трое, показываем обычное Player с номером
create or replace function public._hot_name(p text, u uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when (select count(*) from public.hot_reports where player = u) >= 3 then 'Player ' || (10000000 + abs(hashtext(u::text)::bigint) % 90000000)
    else coalesce(nullif(trim(left(regexp_replace(regexp_replace(coalesce(p, ''), '[[:cntrl:]<>&"@/\\]', '', 'g'), '\s+', ' ', 'g'), 16)), ''), 'Player') end
$$;
create or replace function public._hot_in(p_hero text, p_wallet bigint) returns uuid language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_hero is null or p_hero !~ '^[a-z]{2,12}$' or p_wallet is null or p_wallet < 0 or p_wallet > 1000000000000 then raise exception 'bad_input'; end if;
  return uid;
end $$;
create or replace function public._hot_make(uid uuid, p_open boolean, p_tbl text, p_name text, p_hero text, p_wallet bigint) returns text language plpgsql security definer set search_path = '' as $$
declare rid text; abc constant text := 'abcdefghjkmnpqrstuvwxyz23456789'; i int; b bytea;
begin
  if p_tbl is null or p_tbl not in ('warm', 'spark', 'flame', 'blaze', 'inferno') then raise exception 'bad_input'; end if;
  if (select count(*) from public.hot_rooms where host = uid and created_at > now() - interval '1 day') >= 300 then raise exception 'too_many'; end if;
  delete from public.hot_rooms where id in (select id from public.hot_rooms where created_at < now() - interval '1 day' or (open and created_at < now() - interval '2 hours') limit 200);
  delete from public.hot_tries where at < now() - interval '1 day';
  for t in 1..8 loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex'); rid := '';
    foreach i in array array[0, 1, 2, 3, 4, 5] loop rid := rid || substr(abc, 1 + get_byte(b, i) % length(abc), 1); end loop;
    begin
      insert into public.hot_rooms (id, open, host, tbl) values (rid, p_open, uid, p_tbl);
      insert into public.hot_seats (room, seat, player, name, hero, wallet) values (rid, 0, uid, public._hot_name(p_name, uid), p_hero, p_wallet); return rid;
    exception when unique_violation then null; end;
  end loop; raise exception 'try_again';
end $$;

-- стол по приглашению: хозяин садится на место 0
create or replace function public.hot_create(p_name text, p_hero text, p_wallet bigint, p_tbl text) returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._hot_in(p_hero, p_wallet); begin return public._hot_make(uid, false, p_tbl, p_name, p_hero, p_wallet); end $$;

-- сесть за стол по коду: место, −1 нет стола, −2 нет мест, −3 партия идёт
create or replace function public.hot_join(p_room text, p_name text, p_hero text, p_wallet bigint) returns int language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._hot_in(p_hero, p_wallet); r public.hot_rooms; s int;
begin
  if (select count(*) from public.hot_tries where player = uid and kind = 'code' and at > now() - interval '10 minutes') >= 20 then raise exception 'too_many'; end if;
  select * into r from public.hot_rooms where id = p_room and not open for update;
  if not found then insert into public.hot_tries (player) values (uid); return -1; end if;
  select seat into s from public.hot_seats where room = r.id and player = uid;
  if found then update public.hot_seats set seen_at = now(), left_at = null where room = r.id and player = uid;
    if not r.playing then update public.hot_seats set name = public._hot_name(p_name, uid), hero = p_hero, wallet = p_wallet where room = r.id and player = uid; end if; return s; end if;
  if r.playing then return -3; end if;
  delete from public.hot_seats where room = r.id and player <> r.host and (left_at is not null or seen_at < now() - interval '1 minute');
  select min(x) into s from generate_series(0, 3) x where not exists (select 1 from public.hot_seats where room = r.id and seat = x); if s is null then return -2; end if;
  insert into public.hot_seats (room, seat, player, name, hero, wallet) values (r.id, s, uid, public._hot_name(p_name, uid), p_hero, p_wallet); return s;
end $$;

-- случайные соперники: подсесть к тем, кто ждёт за таким же столом, или открыть свой
create or replace function public.hot_find(p_name text, p_hero text, p_wallet bigint, p_tbl text) returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._hot_in(p_hero, p_wallet); r public.hot_rooms; s int;
begin
  if (select count(*) from public.hot_tries where player = uid and kind = 'find' and at > now() - interval '1 minute') >= 12 then raise exception 'too_many'; end if;
  insert into public.hot_tries (player, kind) values (uid, 'find'); perform pg_advisory_xact_lock(hashtext('hot_find'), hashtext(coalesce(p_tbl, '')));  -- двое, нажавшие разом, не разойдутся по разным столам
  delete from public.hot_seats q using public.hot_rooms z where q.room = z.id and z.open and not z.playing and q.player = uid;  -- мой прошлый поиск
  for r in select * from public.hot_rooms z where z.open and not z.playing and z.gen = 0 and z.tbl = p_tbl and z.created_at > now() - interval '1 minute'
      and exists (select 1 from public.hot_seats q where q.room = z.id and q.seen_at > now() - interval '5 seconds') order by z.created_at limit 5 for update skip locked loop
    delete from public.hot_seats where room = r.id and seen_at < now() - interval '5 seconds';
    select min(x) into s from generate_series(0, 3) x where not exists (select 1 from public.hot_seats where room = r.id and seat = x);
    if s is not null then insert into public.hot_seats (room, seat, player, name, hero, wallet) values (r.id, s, uid, public._hot_name(p_name, uid), p_hero, p_wallet); update public.hot_rooms set joined_at = now() where id = r.id; return r.id; end if;
  end loop;
  return public._hot_make(uid, true, p_tbl, p_name, p_hero, p_wallet);
end $$;

-- начать партию. По приглашению — хозяин; случайный стол — любой сидящий, когда мест нет или никто новый не сел 3 секунды. Меньше двух живых не начинаем
create or replace function public.hot_start(p_room text, p_tbl text) returns int language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.hot_rooms; k int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.hot_rooms where id = p_room for update; if not found or not exists (select 1 from public.hot_seats where room = r.id and player = uid) then raise exception 'not_here'; end if;
  if r.playing then return r.gen; end if;
  if not r.open and r.host <> uid then raise exception 'not_host'; end if;
  if r.open and r.gen > 0 then return r.gen; end if; if r.gen >= 100 then raise exception 'too_many'; end if;
  delete from public.hot_seats where room = r.id and player <> uid and (left_at is not null or seen_at < now() - case when r.open then interval '6 seconds' else interval '1 minute' end);
  select count(*) into k from public.hot_seats where room = r.id; if k < 2 then raise exception 'need_two'; end if;
  if r.open and k < 4 and r.joined_at > now() - interval '3 seconds' then return r.gen; end if;
  if not r.open and p_tbl is not null then if p_tbl not in ('warm', 'spark', 'flame', 'blaze', 'inferno') then raise exception 'bad_input'; end if; r.tbl := p_tbl; end if;
  delete from public.hot_moves where room = r.id;
  update public.hot_rooms set gen = gen + 1, playing = true, moved_at = now(), tbl = r.tbl, seed = floor(random() * 4294967296)::bigint, floor = (select min(wallet) from public.hot_seats where room = r.id) where id = r.id;
  return r.gen + 1;
end $$;

create or replace function public.hot_sync(p_room text, p_gen int, p_from int, p_wallet bigint) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.hot_rooms; s int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.hot_rooms where id = p_room; if not found then return null; end if;
  update public.hot_seats set seen_at = now(), wallet = case when r.playing or p_wallet is null or p_wallet < 0 or p_wallet > 1000000000000 then wallet else p_wallet end where room = p_room and player = uid returning seat into s;
  if not found then return null; end if;
  return json_build_object('gen', r.gen, 'playing', r.playing, 'seed', r.seed, 'tbl', r.tbl, 'floor', r.floor, 'open', r.open, 'me', s, 'host', (select seat from public.hot_seats where room = r.id and player = r.host),
    'seats', (select json_agg(json_build_object('seat', x.seat, 'name', x.name, 'hero', x.hero, 'wallet', x.wallet, 'left', x.left_at is not null, 'gone', x.left_at is not null or x.seen_at < now() - interval '15 seconds') order by x.seat) from public.hot_seats x where x.room = r.id),
    'moves', (select coalesce(json_agg(json_build_object('n', m.n, 's', m.seat, 'm', m.move) order by m.n), '[]') from public.hot_moves m where m.room = r.id and m.gen = r.gen and m.n >= case when p_gen = r.gen then greatest(coalesce(p_from, 0), 0) else 0 end));
end $$;

-- ход. За себя — любой; за молчащего — только «сам» (auto); «время вышло» (time) закрывает окно последней карты
create or replace function public.hot_move(p_room text, p_gen int, p_n int, p_seat int, p_move jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.hot_rooms; mine int; x public.hot_seats; wait interval; a text := coalesce(p_move->>'a', '');
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select seat into mine from public.hot_seats where room = p_room and player = uid and left_at is null; if not found then raise exception 'not_here'; end if;
  if p_move is null or jsonb_typeof(p_move) <> 'object' or octet_length(p_move::text) > 200 or a not in ('drop', 'draw', 'keep', 'shout', 'snitch', 'auto', 'time') or p_n is null or p_n not between 0 and 1999 or p_seat is null then raise exception 'bad_input'; end if;
  select * into r from public.hot_rooms where id = p_room for update;
  if not r.playing or r.gen is distinct from p_gen then return false; end if;
  if p_n <> (select count(*) from public.hot_moves where room = r.id and gen = r.gen) then return false; end if;
  if a = 'time' and r.moved_at > now() - interval '2 seconds' then return false; end if;
  if p_seat <> mine then
    if p_move <> '{"a":"auto"}'::jsonb then raise exception 'not_yours'; end if;
    select * into x from public.hot_seats where room = r.id and seat = p_seat; if not found then raise exception 'bad_input'; end if;
    wait := case when x.left_at is not null then interval '0' when x.seen_at < now() - interval '15 seconds' then interval '6 seconds' else interval '20 seconds' end;
    if r.moved_at > now() - wait then return false; end if;
  end if;
  insert into public.hot_moves (room, gen, n, seat, move) values (r.id, r.gen, p_n, p_seat, p_move); update public.hot_rooms set moved_at = now() where id = r.id; return true;
end $$;

create or replace function public.hot_done(p_room text, p_gen int) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if; if not exists (select 1 from public.hot_seats where room = p_room and player = uid) then raise exception 'not_here'; end if;
  update public.hot_rooms set playing = false where id = p_room and gen = p_gen and playing and (select count(*) from public.hot_moves where room = p_room and gen = p_gen) >= 1;
  if found then delete from public.hot_seats where room = p_room and left_at is not null and player <> (select host from public.hot_rooms where id = p_room); end if;
end $$;

create or replace function public.hot_leave(p_room text) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.hot_rooms;
begin
  if uid is null then raise exception 'not_signed_in'; end if; select * into r from public.hot_rooms where id = p_room for update; if not found then return; end if;
  if r.playing then update public.hot_seats set left_at = now() where room = r.id and player = uid;
  elsif r.host = uid and not r.open then delete from public.hot_rooms where id = r.id;
  else delete from public.hot_seats where room = r.id and player = uid; if not exists (select 1 from public.hot_seats where room = r.id) then delete from public.hot_rooms where id = r.id; end if; end if;
end $$;

-- пожаловаться на имя соперника за своим столом
create or replace function public.hot_report(p_room text, p_seat int) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); x public.hot_seats;
begin
  if uid is null then raise exception 'not_signed_in'; end if; if not exists (select 1 from public.hot_seats where room = p_room and player = uid) then raise exception 'not_here'; end if;
  if (select count(*) from public.hot_reports where by_player = uid and at > now() - interval '1 day') >= 10 then raise exception 'too_many'; end if;
  select * into x from public.hot_seats where room = p_room and seat = p_seat; if not found or x.player = uid then return; end if;
  insert into public.hot_reports (player, by_player, name) values (x.player, uid, x.name) on conflict do nothing;
end $$;

-- ---- недельные лиги: в группе до 30 живых игроков, компьютерные места не занимают
create or replace function public._hot_wk() returns int language sql stable set search_path = '' as $$ select floor((extract(epoch from now()) - 345600) / 604800)::int $$;
-- закрыть прошлую неделю игрока: место, переход, алмазы. Призы за места, если в группе было хотя бы пятеро
create or replace function public._hot_close(uid uuid) returns json language plpgsql security definer set search_path = '' as $$
declare w public.hot_week; place int; size int; t int; g int := 0;
begin
  select * into w from public.hot_week where player = uid and week < public._hot_wk() order by week desc limit 1 for update; if not found or w.next is not null then return null; end if;
  select count(*), count(*) filter (where cups > w.cups or (cups = w.cups and at < w.at)) + 1 into size, place from public.hot_week where week = w.week and tier = w.tier and grp = w.grp and cups > 0;
  t := w.tier; if w.cups > 0 then
    if place <= greatest(1, least(7, size / 3)) and w.cups >= 40 and t < 6 then t := t + 1; g := 10; elsif size >= 15 and place > size - 7 and t > 0 then t := t - 1; end if;
    if size >= 5 then g := g + case place when 1 then 25 when 2 then 15 when 3 then 10 else 0 end; end if; end if;
  update public.hot_week set next = t where player = uid and week = w.week; delete from public.hot_week where player = uid and week < w.week - 8;
  return json_build_object('place', place, 'size', size, 'from', w.tier, 'to', t, 'gems', g, 'cups', w.cups);
end $$;
create or replace function public.hot_score(p_name text, p_hero text, p_cups int) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._hot_in(p_hero, 0); wk int := public._hot_wk(); w public.hot_week; res json; t int; g int;
begin
  if p_cups is null or p_cups not between 0 and 60 then raise exception 'bad_input'; end if;
  perform pg_advisory_xact_lock(hashtext('hot_week'), hashtext(uid::text)); res := public._hot_close(uid); select * into w from public.hot_week where player = uid and week = wk;
  if not found and p_cups > 0 then
    select coalesce(next, tier) into t from public.hot_week where player = uid and week < wk order by week desc limit 1; t := coalesce(t, 0);
    perform pg_advisory_xact_lock(hashtext('hot_grp'), t); select max(grp) into g from public.hot_week where week = wk and tier = t;
    if g is null then g := 1; elsif (select count(*) from public.hot_week where week = wk and tier = t and grp = g) >= 30 then g := g + 1; end if;
    insert into public.hot_week (player, week, tier, grp, name, hero, cups, n, day_n, at) values (uid, wk, t, g, public._hot_name(p_name, uid), p_hero, p_cups, 1, 1, now());
  elsif found and p_cups > 0 and w.at < now() - interval '25 seconds' and (w.day <> current_date or w.day_n < 200) then
    update public.hot_week set cups = cups + p_cups, n = n + 1, day_n = case when day = current_date then day_n + 1 else 1 end, day = current_date, at = now(), name = public._hot_name(p_name, uid), hero = p_hero where player = uid and week = wk;
  end if;
  return public._hot_board(uid, res);
end $$;
create or replace function public._hot_board(uid uuid, res json) returns json language plpgsql stable security definer set search_path = '' as $$
declare wk int := public._hot_wk(); w public.hot_week;
begin
  select * into w from public.hot_week where player = uid and week = wk;
  return json_build_object('week', wk, 'tier', case when w.player is not null then w.tier else coalesce((select coalesce(next, tier) from public.hot_week where player = uid order by week desc limit 1), 0) end, 'result', res,
    'rows', (select coalesce(json_agg(json_build_object('name', q.name, 'hero', q.hero, 'cups', q.cups, 'me', q.player = uid) order by q.cups desc, q.at), '[]') from public.hot_week q where w.player is not null and q.week = wk and q.tier = w.tier and q.grp = w.grp));
end $$;

-- настройки: где показывать пакеты монет и алмазов. Страна — по адресу запроса, если сервер её видит, иначе по телефону
create or replace function public.hot_setup(p_region text) returns json language plpgsql stable security definer set search_path = '' as $$
declare c text; h json;
begin
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  c := upper(coalesce(nullif(h->>'cf-ipcountry', ''), left(coalesce(p_region, ''), 2)));
  return json_build_object('coins', not coalesce((select val ? c or val ? '*' from public.hot_conf where key = 'coins_off'), false), 'gems', not coalesce((select val ? c or val ? '*' from public.hot_conf where key = 'gems_off'), false));
end $$;
create or replace function public.hot_pack(p_id text) returns jsonb language sql stable security definer set search_path = '' as $$ select body from public.hot_packs where id = p_id $$;

revoke all on function public._hot_name(text, uuid), public._hot_in(text, bigint), public._hot_make(uuid, boolean, text, text, text, bigint), public._hot_wk(), public._hot_close(uuid), public._hot_board(uuid, json), public.hot_create(text, text, bigint, text), public.hot_join(text, text, text, bigint),
  public.hot_find(text, text, bigint, text), public.hot_start(text, text), public.hot_sync(text, int, int, bigint), public.hot_move(text, int, int, int, jsonb), public.hot_done(text, int), public.hot_leave(text), public.hot_report(text, int), public.hot_score(text, text, int), public.hot_setup(text), public.hot_pack(text) from public, anon, authenticated;
grant execute on function public.hot_create(text, text, bigint, text), public.hot_join(text, text, text, bigint), public.hot_find(text, text, bigint, text), public.hot_start(text, text), public.hot_sync(text, int, int, bigint), public.hot_move(text, int, int, int, jsonb),
  public.hot_done(text, int), public.hot_leave(text), public.hot_report(text, int), public.hot_score(text, text, int), public.hot_setup(text), public.hot_pack(text) to authenticated;
