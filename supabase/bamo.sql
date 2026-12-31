-- Bamo, вся база одним файлом: столы, случайные соперники, турниры, лиги, друзья и приглашения, почта, сохранение прогресса, удаление аккаунта, настройки по странам.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно. Нужны таблица players и функция me() из schema.sql.
-- Как устроено: сервер выдаёт зерно партии и хранит по порядку ходы; карты и правила каждый телефон считает сам и одинаково.
-- Безопасность: к таблицам нет прямого доступа, только через функции. Каждая работает от имени игрока (auth.uid()), проверяет входные данные и частоту.

create table if not exists public.bamo_rooms (
  id text primary key check (id ~ '^[a-z2-9]{6}$'),
  open boolean not null,                                   -- true — случайные соперники, false — по приглашению
  host uuid not null references public.players(id) on delete cascade,
  tbl text not null check (tbl ~ '^(warm|spark|flame|blaze|inferno|titan|cup[0-3][0-2])$'),  -- режим или круг турнира
  pairs boolean not null default false,                    -- двое на двое: места 0 и 2 против 1 и 3
  gen int not null default 0, seed bigint, playing boolean not null default false, started_at timestamptz,
  floor bigint not null default 0,                         -- самый тонкий кошелёк за столом при старте: от него предел множителя
  created_at timestamptz not null default now(), joined_at timestamptz not null default now(), moved_at timestamptz not null default now()
);
create table if not exists public.bamo_seats (
  room text not null references public.bamo_rooms(id) on delete cascade, seat int not null check (seat between 0 and 3),
  player uuid not null references public.players(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 16), hero text not null check (hero ~ '^[a-z]{2,12}(\.[a-z]{0,12}(\.[a-z]{2,12})?)?$'), wallet bigint not null default 0 check (wallet >= 0),
  react text, react_n int not null default 0, react_at timestamptz,  -- последняя реакция
  left_at timestamptz, seen_at timestamptz not null default now(), primary key (room, seat), unique (room, player)
);
create table if not exists public.bamo_moves (
  room text not null references public.bamo_rooms(id) on delete cascade, gen int not null, n int not null check (n between 0 and 1999), seat int not null check (seat between 0 and 3), move jsonb not null, primary key (room, gen, n)
);
create table if not exists public.bamo_tries (player uuid not null references public.players(id) on delete cascade, at timestamptz not null default now(), kind text not null default 'code');
create table if not exists public.bamo_week (
  player uuid not null references public.players(id) on delete cascade, week int not null, tier int not null check (tier between 0 and 6), grp int not null,
  name text not null, hero text not null, cups int not null default 0, n int not null default 0, day date not null default current_date, day_n int not null default 0, at timestamptz not null default now(), next int, primary key (player, week)
);
create table if not exists public.bamo_reports (player uuid not null references public.players(id) on delete cascade, by_player uuid not null references public.players(id) on delete cascade, name text not null, at timestamptz not null default now(), primary key (player, by_player));
-- люди: код для поиска, имя и облик, когда заходил. Дружба: a < b, st — кто позвал ('a', 'b'), дружат ('ok') или закрылись ('no')
create table if not exists public.bamo_people (player uuid primary key references public.players(id) on delete cascade, tag text not null unique check (tag ~ '^[A-Z2-9]{6}$'), name text not null, hero text not null, seen_at timestamptz not null default now(), made_at timestamptz not null default now());
create table if not exists public.bamo_friends (a uuid not null references public.players(id) on delete cascade, b uuid not null references public.players(id) on delete cascade, st text not null check (st in ('a', 'b', 'ok', 'no')), by_player uuid not null, at timestamptz not null default now(), primary key (a, b), check (a < b));
create table if not exists public.bamo_met (a uuid not null references public.players(id) on delete cascade, b uuid not null references public.players(id) on delete cascade, at timestamptz not null default now(), primary key (a, b));
create table if not exists public.bamo_calls (to_player uuid not null references public.players(id) on delete cascade, from_player uuid not null references public.players(id) on delete cascade, room text not null references public.bamo_rooms(id) on delete cascade, at timestamptz not null default now(), primary key (to_player, from_player));
-- письма всем игрокам: body {"en": ["заголовок", "текст"], "ru": […]}, gift {"coins": 500, "gems": 10, "box": 1, "picks": 1} или пусто
create table if not exists public.bamo_news (id bigint generated always as identity primary key, body jsonb not null, gift jsonb, at timestamptz not null default now(), until timestamptz not null default now() + interval '14 days');
create table if not exists public.bamo_saves (player uuid primary key references public.players(id) on delete cascade, data jsonb not null, rev int not null default 1, at timestamptz not null default now());
create table if not exists public.bamo_conf (key text primary key, val jsonb not null);
insert into public.bamo_conf values ('coins_off', '["US","ID"]'), ('gems_off', '[]'), ('packs_off', '["BE","JP","BR"]'), ('promo', '[]') on conflict do nothing;   -- страны, где не показываем пакеты монет, алмазов и паки случайных карт
create index if not exists bamo_rooms_wait on public.bamo_rooms (tbl, pairs, created_at) where open and not playing;
create index if not exists bamo_rooms_host on public.bamo_rooms (host, created_at); create index if not exists bamo_rooms_created on public.bamo_rooms (created_at);
create index if not exists bamo_people_name on public.bamo_people (lower(name) text_pattern_ops); create index if not exists bamo_friends_b on public.bamo_friends (b); create index if not exists bamo_calls_from on public.bamo_calls (from_player);
create index if not exists bamo_seats_player on public.bamo_seats (player); create index if not exists bamo_tries_at on public.bamo_tries (player, at); create index if not exists bamo_week_grp on public.bamo_week (week, tier, grp, cups desc);

alter table public.bamo_rooms enable row level security; alter table public.bamo_seats enable row level security; alter table public.bamo_moves enable row level security; alter table public.bamo_tries enable row level security;
alter table public.bamo_week enable row level security; alter table public.bamo_reports enable row level security; alter table public.bamo_conf enable row level security;
alter table public.bamo_people enable row level security; alter table public.bamo_friends enable row level security; alter table public.bamo_met enable row level security; alter table public.bamo_calls enable row level security; alter table public.bamo_news enable row level security; alter table public.bamo_saves enable row level security;
revoke all on public.bamo_rooms, public.bamo_seats, public.bamo_moves, public.bamo_tries, public.bamo_week, public.bamo_reports, public.bamo_conf, public.bamo_people, public.bamo_friends, public.bamo_met, public.bamo_calls, public.bamo_news, public.bamo_saves from public, anon, authenticated;

-- имя: чистим, а если на него пожаловались трое, показываем обычное Player с номером
create or replace function public._bamo_name(p text, u uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when (select count(*) from public.bamo_reports where player = u) >= 3 then 'Player ' || (10000000 + abs(hashtext(u::text)::bigint) % 90000000)
    else coalesce(nullif(trim(left(regexp_replace(regexp_replace(coalesce(p, ''), '[[:cntrl:]<>&"@/\\]', '', 'g'), '\s+', ' ', 'g'), 16)), ''), 'Player') end
$$;
create or replace function public._bamo_in(p_hero text, p_wallet bigint) returns uuid language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if p_hero is null or p_hero !~ '^[a-z]{2,12}(\.[a-z]{0,12}(\.[a-z]{2,12})?)?$' or p_wallet is null or p_wallet < 0 or p_wallet > 1000000000000 then raise exception 'bad_input'; end if;
  return uid;
end $$;
create or replace function public._bamo_make(uid uuid, p_open boolean, p_tbl text, p_pairs boolean, p_name text, p_hero text, p_wallet bigint) returns text language plpgsql security definer set search_path = '' as $$
declare rid text; abc constant text := 'abcdefghjkmnpqrstuvwxyz23456789'; i int; b bytea;
begin
  if p_tbl is null or p_tbl !~ '^(warm|spark|flame|blaze|inferno|titan|cup[0-3][0-2])$' or (p_tbl like 'cup%' and not p_open) then raise exception 'bad_input'; end if;
  if (select count(*) from public.bamo_rooms where host = uid and created_at > now() - interval '1 day') >= 300 then raise exception 'too_many'; end if;
  delete from public.bamo_rooms where id in (select id from public.bamo_rooms where created_at < now() - interval '1 day' or (open and created_at < now() - interval '2 hours') limit 200);
  delete from public.bamo_tries where at < now() - interval '1 day';
  for t in 1..8 loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex'); rid := '';
    foreach i in array array[0, 1, 2, 3, 4, 5] loop rid := rid || substr(abc, 1 + get_byte(b, i) % length(abc), 1); end loop;
    begin
      insert into public.bamo_rooms (id, open, host, tbl, pairs) values (rid, p_open, uid, p_tbl, coalesce(p_pairs, false));
      insert into public.bamo_seats (room, seat, player, name, hero, wallet) values (rid, 0, uid, public._bamo_name(p_name, uid), p_hero, p_wallet); return rid;
    exception when unique_violation then null; end;
  end loop; raise exception 'try_again';
end $$;

-- стол по приглашению: хозяин садится на место 0
create or replace function public.bamo_create(p_name text, p_hero text, p_wallet bigint, p_tbl text, p_pairs boolean) returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in(p_hero, p_wallet); begin return public._bamo_make(uid, false, p_tbl, p_pairs, p_name, p_hero, p_wallet); end $$;

-- сесть за стол по коду: место, −1 нет стола, −2 нет мест, −3 партия идёт
create or replace function public.bamo_join(p_room text, p_name text, p_hero text, p_wallet bigint) returns int language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in(p_hero, p_wallet); r public.bamo_rooms; s int;
begin
  if (select count(*) from public.bamo_tries where player = uid and kind = 'code' and at > now() - interval '10 minutes') >= 20 then raise exception 'too_many'; end if;
  select * into r from public.bamo_rooms where id = p_room and not open for update;
  if not found then insert into public.bamo_tries (player) values (uid); return -1; end if;
  select seat into s from public.bamo_seats where room = r.id and player = uid;
  if found then update public.bamo_seats set seen_at = now(), left_at = null where room = r.id and player = uid;
    if not r.playing then update public.bamo_seats set name = public._bamo_name(p_name, uid), hero = p_hero, wallet = p_wallet where room = r.id and player = uid; end if; return s; end if;
  if r.playing then return -3; end if;
  delete from public.bamo_seats where room = r.id and player <> r.host and (left_at is not null or seen_at < now() - interval '1 minute');
  select min(x) into s from generate_series(0, 3) x where not exists (select 1 from public.bamo_seats where room = r.id and seat = x); if s is null then return -2; end if;
  insert into public.bamo_seats (room, seat, player, name, hero, wallet) values (r.id, s, uid, public._bamo_name(p_name, uid), p_hero, p_wallet); return s;
end $$;

-- случайные соперники: подсесть к тем, кто ждёт за таким же столом, или открыть свой
create or replace function public.bamo_find(p_name text, p_hero text, p_wallet bigint, p_tbl text, p_pairs boolean) returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in(p_hero, p_wallet); r public.bamo_rooms; s int;
begin
  if (select count(*) from public.bamo_tries where player = uid and kind = 'find' and at > now() - interval '1 minute') >= 12 then raise exception 'too_many'; end if;
  insert into public.bamo_tries (player, kind) values (uid, 'find'); perform pg_advisory_xact_lock(hashtext('bamo_find'), hashtext(coalesce(p_tbl, '') || coalesce(p_pairs, false)));  -- двое, нажавшие разом, не разойдутся по разным столам
  delete from public.bamo_seats q using public.bamo_rooms z where q.room = z.id and z.open and not z.playing and q.player = uid;  -- мой прошлый поиск
  for r in select * from public.bamo_rooms z where z.open and not z.playing and z.gen = 0 and z.tbl = p_tbl and z.pairs = coalesce(p_pairs, false) and z.created_at > now() - interval '1 minute'
      and exists (select 1 from public.bamo_seats q where q.room = z.id and q.seen_at > now() - interval '5 seconds') order by z.created_at limit 5 for update skip locked loop
    delete from public.bamo_seats where room = r.id and seen_at < now() - interval '5 seconds';
    select min(x) into s from generate_series(0, 3) x where not exists (select 1 from public.bamo_seats where room = r.id and seat = x);
    if s is not null then insert into public.bamo_seats (room, seat, player, name, hero, wallet) values (r.id, s, uid, public._bamo_name(p_name, uid), p_hero, p_wallet); update public.bamo_rooms set joined_at = now() where id = r.id; return r.id; end if;
  end loop;
  return public._bamo_make(uid, true, p_tbl, p_pairs, p_name, p_hero, p_wallet);
end $$;

-- начать партию. По приглашению — хозяин; случайный стол — любой сидящий, когда мест нет или никто новый не сел 3 секунды. Меньше двух живых не начинаем
create or replace function public.bamo_start(p_room text, p_tbl text, p_pairs boolean) returns int language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.bamo_rooms; k int; q public.bamo_seats[];
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.bamo_rooms where id = p_room for update; if not found or not exists (select 1 from public.bamo_seats where room = r.id and player = uid) then raise exception 'not_here'; end if;
  if r.playing then return r.gen; end if;
  if not r.open and r.host <> uid then raise exception 'not_host'; end if;
  if r.open and r.gen > 0 then return r.gen; end if; if r.gen >= 100 then raise exception 'too_many'; end if;
  delete from public.bamo_seats where room = r.id and player <> uid and (left_at is not null or seen_at < now() - case when r.open then interval '6 seconds' else interval '1 minute' end);
  select count(*) into k from public.bamo_seats where room = r.id; if k < 2 then raise exception 'need_two'; end if;
  if r.open and k < 4 and r.joined_at > now() - interval '3 seconds' then return r.gen; end if;
  if not r.open and p_tbl is not null then if p_tbl !~ '^(warm|spark|flame|blaze|inferno|titan)$' then raise exception 'bad_input'; end if; r.tbl := p_tbl; end if; if not r.open and p_pairs is not null then r.pairs := p_pairs; end if;
  -- за приглашённым столом первые двое садятся в одну пару: места 0 и 2
  if r.pairs and not r.open then
    select array_agg(x order by x.seat) into q from public.bamo_seats x where x.room = r.id; delete from public.bamo_seats where room = r.id;
    for i in 1..k loop q[i].seat := (array[0, 2, 1, 3])[i]; insert into public.bamo_seats select (q[i]).*; end loop;
  end if;
  delete from public.bamo_moves where room = r.id; insert into public.bamo_met (a, b, at) select x.player, y.player, now() from public.bamo_seats x join public.bamo_seats y on x.room = y.room and x.player < y.player where x.room = r.id on conflict (a, b) do update set at = now();
  update public.bamo_rooms set gen = gen + 1, playing = true, moved_at = now(), started_at = now(), tbl = r.tbl, pairs = r.pairs, seed = floor(random() * 4294967296)::bigint, floor = (select min(wallet) from public.bamo_seats where room = r.id) where id = r.id;
  return r.gen + 1;
end $$;

create or replace function public.bamo_sync(p_room text, p_gen int, p_from int, p_wallet bigint) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.bamo_rooms; s int;
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select * into r from public.bamo_rooms where id = p_room; if not found then return null; end if;
  update public.bamo_seats set seen_at = now(), wallet = case when r.playing or p_wallet is null or p_wallet < 0 or p_wallet > 1000000000000 then wallet else p_wallet end where room = p_room and player = uid returning seat into s;
  if not found then  -- в этот миг хозяин мог рассаживать пары: ждём конца и смотрим ещё раз
    select * into r from public.bamo_rooms where id = p_room for share; if not found then return null; end if;
    update public.bamo_seats set seen_at = now(), wallet = case when r.playing or p_wallet is null or p_wallet < 0 or p_wallet > 1000000000000 then wallet else p_wallet end where room = p_room and player = uid returning seat into s;
    if not found then return null; end if; end if;
  return json_build_object('gen', r.gen, 'playing', r.playing, 'seed', r.seed, 'tbl', r.tbl, 'floor', r.floor, 'open', r.open, 'pairs', r.pairs, 't', case when r.playing then round(extract(epoch from now() - r.started_at)::numeric, 1) else 0 end, 'me', s, 'host', (select seat from public.bamo_seats where room = r.id and player = r.host),
    'seats', (select json_agg(json_build_object('seat', x.seat, 'name', x.name, 'hero', x.hero, 'wallet', x.wallet, 'left', x.left_at is not null, 'gone', x.left_at is not null or x.seen_at < now() - interval '15 seconds', 'r', x.react, 'rn', x.react_n, 'tag', (select tag from public.bamo_people where player = x.player)) order by x.seat) from public.bamo_seats x where x.room = r.id),
    'moves', (select coalesce(json_agg(json_build_object('n', m.n, 's', m.seat, 'm', m.move) order by m.n), '[]') from public.bamo_moves m where m.room = r.id and m.gen = r.gen and m.n >= case when p_gen = r.gen then greatest(coalesce(p_from, 0), 0) else 0 end));
end $$;

-- ход. За себя — любой; за молчащего — только «сам» (auto); «время вышло» (time) закрывает окно последней карты
create or replace function public.bamo_move(p_room text, p_gen int, p_n int, p_seat int, p_move jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.bamo_rooms; mine int; x public.bamo_seats; wait interval; a text := coalesce(p_move->>'a', '');
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  select seat into mine from public.bamo_seats where room = p_room and player = uid and left_at is null; if not found then raise exception 'not_here'; end if;
  if p_move is null or jsonb_typeof(p_move) <> 'object' or octet_length(p_move::text) > 200 or a not in ('drop', 'draw', 'keep', 'shout', 'snitch', 'auto', 'time', 'stop') or p_n is null or p_n not between 0 and 1999 or p_seat is null then raise exception 'bad_input'; end if;
  select * into r from public.bamo_rooms where id = p_room for update;
  if not r.playing or r.gen is distinct from p_gen then return false; end if;
  if p_n <> (select count(*) from public.bamo_moves where room = r.id and gen = r.gen) then return false; end if;
  if a = 'stop' and r.started_at > now() - interval '180 seconds' then return false; end if;  -- партия идёт три минуты
  if a = 'time' and r.moved_at > now() - interval '2 seconds' then return false; end if;
  if p_seat <> mine then
    if p_move <> '{"a":"auto"}'::jsonb then raise exception 'not_yours'; end if;
    select * into x from public.bamo_seats where room = r.id and seat = p_seat; if not found then raise exception 'bad_input'; end if;
    wait := case when x.left_at is not null then interval '0' when x.seen_at < now() - interval '15 seconds' then interval '6 seconds' else interval '20 seconds' end;
    if r.moved_at > now() - wait then return false; end if;
  end if;
  insert into public.bamo_moves (room, gen, n, seat, move) values (r.id, r.gen, p_n, p_seat, p_move); update public.bamo_rooms set moved_at = now() where id = r.id; return true;
end $$;

-- реакция или брошенный предмет (egg@2 — предмет и место, куда летит): не чаще раза в секунду, видно всем сидящим
create or replace function public.bamo_react(p_room text, p_r text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if; if p_r is null or p_r !~ '^[a-z]{2,12}(@[0-3])?$' then raise exception 'bad_input'; end if;
  update public.bamo_seats set react = p_r, react_n = react_n + 1, react_at = now() where room = p_room and player = auth.uid() and left_at is null and (react_at is null or react_at < now() - interval '1 second');
end $$;

create or replace function public.bamo_done(p_room text, p_gen int) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if; if not exists (select 1 from public.bamo_seats where room = p_room and player = uid) then raise exception 'not_here'; end if;
  update public.bamo_rooms set playing = false where id = p_room and gen = p_gen and playing and (select count(*) from public.bamo_moves where room = p_room and gen = p_gen) >= 1;
  if found then delete from public.bamo_seats where room = p_room and left_at is not null and player <> (select host from public.bamo_rooms where id = p_room); end if;
end $$;

create or replace function public.bamo_leave(p_room text) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.bamo_rooms;
begin
  if uid is null then raise exception 'not_signed_in'; end if; select * into r from public.bamo_rooms where id = p_room for update; if not found then return; end if;
  if r.playing then update public.bamo_seats set left_at = now() where room = r.id and player = uid;
  elsif r.host = uid and not r.open then delete from public.bamo_rooms where id = r.id;
  else delete from public.bamo_seats where room = r.id and player = uid; if not exists (select 1 from public.bamo_seats where room = r.id) then delete from public.bamo_rooms where id = r.id; end if; end if;
end $$;

-- пожаловаться на имя соперника за своим столом
create or replace function public.bamo_report(p_room text, p_seat int) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); x public.bamo_seats;
begin
  if uid is null then raise exception 'not_signed_in'; end if; if not exists (select 1 from public.bamo_seats where room = p_room and player = uid) then raise exception 'not_here'; end if;
  if (select count(*) from public.bamo_reports where by_player = uid and at > now() - interval '1 day') >= 10 then raise exception 'too_many'; end if;
  select * into x from public.bamo_seats where room = p_room and seat = p_seat; if not found or x.player = uid then return; end if;
  insert into public.bamo_reports (player, by_player, name) values (x.player, uid, x.name) on conflict do nothing;
end $$;

-- ---- недельные лиги: в группе до 30 живых игроков, компьютерные места не занимают
create or replace function public._bamo_wk() returns int language sql stable set search_path = '' as $$ select floor((extract(epoch from now()) - 345600) / 604800)::int $$;
-- закрыть прошлую неделю игрока: место, переход, алмазы. Призы за места, если в группе было хотя бы пятеро
create or replace function public._bamo_close(uid uuid) returns json language plpgsql security definer set search_path = '' as $$
declare w public.bamo_week; place int; size int; t int; g int := 0;
begin
  select * into w from public.bamo_week where player = uid and week < public._bamo_wk() order by week desc limit 1 for update; if not found or w.next is not null then return null; end if;
  select count(*), count(*) filter (where cups > w.cups or (cups = w.cups and at < w.at)) + 1 into size, place from public.bamo_week where week = w.week and tier = w.tier and grp = w.grp and cups > 0;
  t := w.tier; if w.cups > 0 then
    if place <= greatest(1, least(7, size / 3)) and w.cups >= 40 and t < 6 then t := t + 1; g := 10; elsif size >= 15 and place > size - 7 and t > 0 then t := t - 1; end if;
    if size >= 5 then g := g + case place when 1 then 25 when 2 then 15 when 3 then 10 else 0 end; end if; end if;
  update public.bamo_week set next = t where player = uid and week = w.week; delete from public.bamo_week where player = uid and week < w.week - 8;
  return json_build_object('place', place, 'size', size, 'from', w.tier, 'to', t, 'gems', g, 'cups', w.cups);
end $$;
create or replace function public.bamo_score(p_name text, p_hero text, p_cups int) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in(p_hero, 0); wk int := public._bamo_wk(); w public.bamo_week; res json; t int; g int;
begin
  if p_cups is null or p_cups not between 0 and 60 then raise exception 'bad_input'; end if;
  perform pg_advisory_xact_lock(hashtext('bamo_week'), hashtext(uid::text)); res := public._bamo_close(uid); select * into w from public.bamo_week where player = uid and week = wk;
  if not found and p_cups > 0 then
    select coalesce(next, tier) into t from public.bamo_week where player = uid and week < wk order by week desc limit 1; t := coalesce(t, 0);
    perform pg_advisory_xact_lock(hashtext('bamo_grp'), t); select max(grp) into g from public.bamo_week where week = wk and tier = t;
    if g is null then g := 1; elsif (select count(*) from public.bamo_week where week = wk and tier = t and grp = g) >= 30 then g := g + 1; end if;
    insert into public.bamo_week (player, week, tier, grp, name, hero, cups, n, day_n, at) values (uid, wk, t, g, public._bamo_name(p_name, uid), p_hero, p_cups, 1, 1, now());
  elsif found and p_cups > 0 and w.at < now() - interval '25 seconds' and (w.day <> current_date or w.day_n < 200) then
    update public.bamo_week set cups = cups + p_cups, n = n + 1, day_n = case when day = current_date then day_n + 1 else 1 end, day = current_date, at = now(), name = public._bamo_name(p_name, uid), hero = p_hero where player = uid and week = wk;
  end if;
  return public._bamo_board(uid, res);
end $$;
create or replace function public._bamo_board(uid uuid, res json) returns json language plpgsql stable security definer set search_path = '' as $$
declare wk int := public._bamo_wk(); w public.bamo_week;
begin
  select * into w from public.bamo_week where player = uid and week = wk;
  return json_build_object('week', wk, 'tier', case when w.player is not null then w.tier else coalesce((select coalesce(next, tier) from public.bamo_week where player = uid order by week desc limit 1), 0) end, 'result', res,
    'rows', (select coalesce(json_agg(json_build_object('name', q.name, 'hero', q.hero, 'cups', q.cups, 'me', q.player = uid) order by q.cups desc, q.at), '[]') from public.bamo_week q where w.player is not null and q.week = wk and q.tier = w.tier and q.grp = w.grp));
end $$;

-- ---- друзья. Игрока снаружи видно только по коду (tag), внутренние номера не выдаём
create or replace function public._bamo_me(uid uuid, p_name text, p_hero text) returns text language plpgsql security definer set search_path = '' as $$
declare t text; abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea; nm text := public._bamo_name(p_name, uid);
begin
  update public.bamo_people set name = nm, hero = p_hero, seen_at = now() where player = uid returning tag into t; if found then return t; end if;
  for k in 1..8 loop b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex'); t := ''; for i in 0..5 loop t := t || substr(abc, 1 + get_byte(b, i) % 32, 1); end loop;
    begin insert into public.bamo_people (player, tag, name, hero) values (uid, t, nm, p_hero); return t; exception when unique_violation then if exists (select 1 from public.bamo_people where player = uid) then return (select tag from public.bamo_people where player = uid); end if; end; end loop; raise exception 'try_again';
end $$;
-- как мы связаны: ok — друзья, out — я позвал, in — позвали меня, no — закрыто, null — никак
create or replace function public._bamo_tie(uid uuid, x uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when st in ('ok', 'no') then st when (st = 'a') = (a = uid) then 'out' else 'in' end from public.bamo_friends where a = least(uid, x) and b = greatest(uid, x) $$;
create or replace function public._bamo_card(uid uuid, x public.bamo_people) returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('tag', x.tag, 'name', public._bamo_name(x.name, x.player), 'hero', x.hero, 'on', x.seen_at > now() - interval '45 seconds', 'ago', round(extract(epoch from now() - x.seen_at)), 'tie', public._bamo_tie(uid, x.player)) $$;
-- заглянуть: отметиться в сети и забрать друзей, заявки, приглашения за стол и письма
create or replace function public.bamo_hello(p_name text, p_hero text) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in(p_hero, 0); t text := public._bamo_me(uid, p_name, p_hero);
begin
  delete from public.bamo_calls where to_player = uid and at < now() - interval '3 minutes';
  return json_build_object('tag', t,
    'friends', (select coalesce(json_agg(public._bamo_card(uid, x) order by x.seen_at desc), '[]') from public.bamo_people x join public.bamo_friends f on f.st = 'ok' and ((f.a = uid and f.b = x.player) or (f.b = uid and f.a = x.player))),
    'asks', (select coalesce(json_agg(public._bamo_card(uid, x)), '[]') from public.bamo_people x join public.bamo_friends f on (f.st = 'b' and f.a = uid and f.b = x.player) or (f.st = 'a' and f.b = uid and f.a = x.player)),
    'calls', (select coalesce(json_agg(json_build_object('room', c.room, 'tbl', z.tbl, 'pairs', z.pairs, 'who', public._bamo_card(uid, x)) order by c.at desc), '[]') from public.bamo_calls c join public.bamo_people x on x.player = c.from_player join public.bamo_rooms z on z.id = c.room and not z.playing where c.to_player = uid and c.at > now() - interval '90 seconds' and exists (select 1 from public.bamo_seats s where s.room = c.room and s.player = c.from_player and s.seen_at > now() - interval '20 seconds')),
    'news', (select coalesce(json_agg(json_build_object('id', n.id, 'body', n.body, 'gift', n.gift) order by n.id), '[]') from public.bamo_news n where n.at <= now() and n.until > now()));
end $$;
-- поиск по коду или началу имени
create or replace function public.bamo_look(p_q text) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in('fox', 0); q text := trim(left(coalesce(p_q, ''), 16));
begin
  if (select count(*) from public.bamo_tries where player = uid and kind = 'look' and at > now() - interval '1 minute') >= 20 then raise exception 'too_many'; end if; insert into public.bamo_tries (player, kind) values (uid, 'look');
  q := regexp_replace(q, '^#|[%\\]', '', 'g'); if char_length(q) < 3 then return '[]'::json; end if;
  return (select coalesce(json_agg(public._bamo_card(uid, x)), '[]') from (select * from public.bamo_people x where x.player <> uid and (x.tag = upper(q) or lower(x.name) like replace(lower(q), '_', '\_') || '%') and coalesce(public._bamo_tie(uid, x.player), '') <> 'no' order by x.tag = upper(q) desc, x.seen_at desc limit 12) x);
end $$;
-- p_op: ask — позвать дружить, yes — принять, no — отказать, drop — убрать, block — закрыться от игрока
create or replace function public.bamo_friend(p_tag text, p_op text) returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in('fox', 0); x uuid; lo uuid; hi uuid; t text; mark text;
begin
  select player into x from public.bamo_people where tag = upper(coalesce(p_tag, '')); if x is null or x = uid then raise exception 'no_player'; end if; lo := least(uid, x); hi := greatest(uid, x); mark := case when uid = lo then 'a' else 'b' end;
  perform pg_advisory_xact_lock(hashtext('bamo_friend'), hashtext(lo::text || hi::text)); t := public._bamo_tie(uid, x);
  if p_op = 'ask' then
    if t = 'no' or t = 'ok' or t = 'out' then return coalesce(t, ''); end if; if t = 'in' then p_op := 'yes'; else
      if (select count(*) from public.bamo_friends where by_player = uid and at > now() - interval '1 day') >= 40 then raise exception 'too_many'; end if;
      if (select count(*) from public.bamo_friends where (a = uid or b = uid) and st = 'ok') >= 200 then raise exception 'full'; end if;
      insert into public.bamo_friends (a, b, st, by_player) values (lo, hi, mark, uid); return 'out'; end if; end if;
  if p_op = 'yes' then if t is distinct from 'in' then return coalesce(t, ''); end if; update public.bamo_friends set st = 'ok', at = now() where a = lo and b = hi; return 'ok';
  elsif p_op in ('no', 'drop') then delete from public.bamo_friends where a = lo and b = hi and st <> 'no'; return '';
  elsif p_op = 'block' then insert into public.bamo_friends (a, b, st, by_player) values (lo, hi, 'no', uid) on conflict (a, b) do update set st = 'no', by_player = uid, at = now(); delete from public.bamo_calls where (to_player = uid and from_player = x) or (to_player = x and from_player = uid); return 'no'; end if; raise exception 'bad_input';
end $$;
-- позвать за свой стол друга или того, с кем играли за последний час
create or replace function public.bamo_call(p_tag text, p_room text) returns boolean language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in('fox', 0); x uuid; t text;
begin
  select player into x from public.bamo_people where tag = upper(coalesce(p_tag, '')); if x is null or x = uid then raise exception 'no_player'; end if; t := coalesce(public._bamo_tie(uid, x), '');
  if not exists (select 1 from public.bamo_seats s join public.bamo_rooms z on z.id = s.room where s.room = p_room and s.player = uid and not z.open) then raise exception 'not_here'; end if;
  if t = 'no' or (t <> 'ok' and not exists (select 1 from public.bamo_met where a = least(uid, x) and b = greatest(uid, x) and at > now() - interval '1 hour')) then return false; end if;
  if (select count(*) from public.bamo_tries where player = uid and kind = 'call' and at > now() - interval '10 minutes') >= 30 then raise exception 'too_many'; end if; insert into public.bamo_tries (player, kind) values (uid, 'call');
  insert into public.bamo_calls (to_player, from_player, room) values (x, uid, p_room) on conflict (to_player, from_player) do update set room = p_room, at = now(); return true;
end $$;

-- ---- сохранение прогресса: один слепок на игрока. rev не даёт старому телефону затереть новое
create or replace function public.bamo_save(p_data jsonb, p_rev int) returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._bamo_in('fox', 0); r int;
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 120000 then raise exception 'bad_input'; end if;
  select rev into r from public.bamo_saves where player = uid for update;
  if not found then insert into public.bamo_saves (player, data) values (uid, p_data); return json_build_object('rev', 1); end if;
  if r is distinct from p_rev then return json_build_object('rev', r, 'data', (select data from public.bamo_saves where player = uid)); end if;
  update public.bamo_saves set data = p_data, rev = r + 1, at = now() where player = uid; return json_build_object('rev', r + 1);
end $$;
create or replace function public.bamo_load() returns json language sql stable security definer set search_path = '' as $$ select json_build_object('rev', rev, 'data', data, 'at', at) from public.bamo_saves where player = auth.uid() $$;
-- удалить себя: всё, что связано с игроком, стирается вместе с ним, и сам вход тоже
create or replace function public.bamo_delete() returns boolean language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); begin if uid is null then raise exception 'not_signed_in'; end if; delete from public.players where id = uid; delete from auth.users where id = uid; return true; end $$;

-- настройки: где показывать пакеты монет и алмазов. Страна — по адресу запроса, если сервер её видит, иначе по телефону
create or replace function public.bamo_setup(p_region text) returns json language plpgsql stable security definer set search_path = '' as $$
declare c text; h json;
begin
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  c := upper(coalesce(nullif(h->>'cf-ipcountry', ''), left(coalesce(p_region, ''), 2)));
  return json_build_object('coins', not coalesce((select val ? c or val ? '*' from public.bamo_conf where key = 'coins_off'), false), 'gems', not coalesce((select val ? c or val ? '*' from public.bamo_conf where key = 'gems_off'), false),
    'packs', not coalesce((select val ? c or val ? '*' from public.bamo_conf where key = 'packs_off'), false),
    'promo', coalesce((select val from public.bamo_conf where key = 'promo'), '[]'::jsonb)); -- какие свои игры рекламировать, например ["cubes"]
end $$;

revoke all on function public._bamo_name(text, uuid), public._bamo_in(text, bigint), public._bamo_make(uuid, boolean, text, boolean, text, text, bigint), public._bamo_wk(), public._bamo_close(uuid), public._bamo_board(uuid, json), public.bamo_create(text, text, bigint, text, boolean), public.bamo_join(text, text, text, bigint),
  public.bamo_find(text, text, bigint, text, boolean), public.bamo_start(text, text, boolean), public.bamo_sync(text, int, int, bigint), public.bamo_move(text, int, int, int, jsonb), public.bamo_react(text, text), public.bamo_done(text, int), public.bamo_leave(text), public.bamo_report(text, int), public.bamo_score(text, text, int), public.bamo_setup(text),
  public._bamo_me(uuid, text, text), public._bamo_tie(uuid, uuid), public._bamo_card(uuid, public.bamo_people), public.bamo_hello(text, text), public.bamo_look(text), public.bamo_friend(text, text), public.bamo_call(text, text), public.bamo_save(jsonb, int), public.bamo_load(), public.bamo_delete() from public, anon, authenticated;
grant execute on function public.bamo_create(text, text, bigint, text, boolean), public.bamo_join(text, text, text, bigint), public.bamo_find(text, text, bigint, text, boolean), public.bamo_start(text, text, boolean), public.bamo_sync(text, int, int, bigint), public.bamo_move(text, int, int, int, jsonb),
  public.bamo_react(text, text), public.bamo_done(text, int), public.bamo_leave(text), public.bamo_report(text, int), public.bamo_score(text, text, int), public.bamo_setup(text),
  public.bamo_hello(text, text), public.bamo_look(text), public.bamo_friend(text, text), public.bamo_call(text, text), public.bamo_save(jsonb, int), public.bamo_load(), public.bamo_delete() to authenticated;
