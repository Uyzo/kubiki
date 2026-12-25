-- Petwo (питомец на двоих): общие питомцы, приглашения, рисунки, перенос на другой телефон, статистика.
-- Вставить целиком в Supabase → SQL Editor → Run. Нужны только schema.sql и 002_pult.sql (уже загружены). Можно запускать повторно.
-- Безопасность: к таблицам нет прямого доступа — только через функции ниже, каждая работает от имени игрока (auth.uid())
-- и видит только своих питомцев. Правила жизни питомца повторяют pet/core.js (проверка: pet-app/tests/server.js).

create table if not exists public.pet_pets (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,                      -- код приглашения второго хозяина
  state jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.pet_members (
  pet uuid not null references public.pet_pets(id) on delete cascade,
  player uuid not null references public.players(id) on delete cascade,
  slot int not null check (slot in (0, 1)),       -- 0 — левая половинка сердца, 1 — правая
  nick text not null,
  token text not null unique default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), -- ключ виджета: только чтение
  joined_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  primary key (pet, player), unique (pet, slot)
);
create index if not exists pet_members_player on public.pet_members (player);
create table if not exists public.pet_notes (      -- приветы и рисунки друг другу
  id bigint generated always as identity primary key,
  pet uuid not null references public.pet_pets(id) on delete cascade,
  slot int not null,
  kind text not null check (kind in ('touch', 'draw')),
  body jsonb not null,
  at timestamptz not null default now()
);
create index if not exists pet_notes_pet on public.pet_notes (pet, id desc);
create table if not exists public.pet_profile (    -- монеты, наряды, сад и питомцы «для одного»
  player uuid primary key references public.players(id) on delete cascade,
  data jsonb not null, updated_at timestamptz not null default now()
);
create table if not exists public.pet_codes (
  code text primary key, player uuid not null unique references public.players(id) on delete cascade, at timestamptz not null default now()
);
create table if not exists public.pet_tries (player uuid not null references public.players(id) on delete cascade, at timestamptz not null default now());
create index if not exists pet_tries_player_at on public.pet_tries (player, at);
create table if not exists public.pet_reports (    -- жалобы на второго хозяина: что он присылал
  id bigint generated always as identity primary key,
  reporter uuid references public.players(id) on delete set null, target uuid, notes jsonb, at timestamptz not null default now()
);
create table if not exists public.pet_events (
  id bigint generated always as identity primary key,
  player uuid not null references public.players(id) on delete cascade,
  kind text not null, val int, at timestamptz not null default now()
);
create index if not exists pet_events_player_at on public.pet_events (player, at);
create index if not exists pet_events_at on public.pet_events (at);

alter table public.pet_pets enable row level security;
alter table public.pet_members enable row level security;
alter table public.pet_notes enable row level security;
alter table public.pet_profile enable row level security;
alter table public.pet_codes enable row level security;
alter table public.pet_tries enable row level security;
alter table public.pet_reports enable row level security;
alter table public.pet_events enable row level security;
revoke all on public.pet_pets, public.pet_members, public.pet_notes, public.pet_profile, public.pet_codes, public.pet_tries, public.pet_reports, public.pet_events from anon, authenticated;

-- ===== служебное =====
create or replace function public._pet_uid() returns uuid language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  return uid;
end $$;
create or replace function public._pet_rnd(n int) returns text language plpgsql volatile set search_path = '' as $$
declare c text := ''; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := decode(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'hex');
begin
  -- байты 6 и 8 каждого uuid служебные, их пропускаем
  for i in 0..15 loop if i not in (6, 8) and char_length(c) < n then c := c || substr(abc, 1 + get_byte(b, i) % 32, 1); end if; end loop;
  return c;
end $$;
create or replace function public._pet_txt(p text, n int, d text) returns text language sql immutable set search_path = '' as $$
  select coalesce(nullif(left(btrim(regexp_replace(coalesce(p, ''), '[[:cntrl:]<>]+', ' ', 'g')), n), ''), d) $$;
create or replace function public._pet_num(p jsonb, lo float, hi float, d float) returns float language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(p) = 'number' then greatest(lo, least(hi, (p #>> '{}')::float)) else d end $$;
create or replace function public._pet_day(ms float, tz float) returns text language sql immutable set search_path = '' as $$
  select to_char(to_timestamp((ms - tz * 60000) / 1000) at time zone 'UTC', 'YYYY-MM-DD') $$;
create or replace function public._pet_ms() returns float language sql stable set search_path = '' as $$ select floor(extract(epoch from now()) * 1000)::float $$;

-- привести присланного питомца к правильному виду (клиенту не верим)
create or replace function public._pet_clean(s jsonb) returns jsonb language plpgsql stable set search_path = '' as $$
declare now_ms float := public._pet_ms(); tz float; k text; w jsonb := '{}'; b jsonb := '{}'; r jsonb;
begin
  if s is null or jsonb_typeof(s) <> 'object' or length(s::text) > 6000 then raise exception 'bad_input'; end if;
  tz := public._pet_num(s->'tz', -840, 840, 0);
  foreach k in array array['coat', 'head', 'face', 'neck', 'back'] loop
    if s->'wear'->>k ~ '^[a-z]{1,12}$' then w := w || jsonb_build_object(k, s->'wear'->>k); end if;
  end loop;
  r := jsonb_build_object('v', 1, 'kind', case when s->>'kind' ~ '^[a-z]{1,12}$' then s->>'kind' else 'cat' end,
    'name', public._pet_txt(s->>'name', 14, 'Buddy'), 'born', public._pet_num(s->'born', now_ms - 1e11, now_ms, now_ms),
    'xp', floor(public._pet_num(s->'xp', 0, 100000, 0)), 'flowers', floor(public._pet_num(s->'flowers', 0, 5000, 0)),
    'food', public._pet_num(s->'food', 0, 100, 40), 'joy', public._pet_num(s->'joy', 0, 100, 50), 'clean', public._pet_num(s->'clean', 0, 100, 50), 'rest', public._pet_num(s->'rest', 0, 100, 70),
    't', public._pet_num(s->'t', now_ms - 1e11, now_ms, now_ms), 'sleep', coalesce(s->'sleep' = 'true'::jsonb, false), 'day', public._pet_day(now_ms, tz), 'a', '[]'::jsonb, 'b', '[]'::jsonb,
    'tz', tz, 'wear', w, 'room', case when s->>'room' ~ '^[a-z]{1,12}$' then s->>'room' else 'cozy' end, 'best', b, 'duo', false);
  if s->>'day' = r->>'day' and jsonb_typeof(s->'a') = 'array' then
    r := r || jsonb_build_object('a', (select coalesce(jsonb_agg(distinct x), '[]') from jsonb_array_elements_text(s->'a') x where x in ('feed', 'wash', 'play', 'pat', 'sleep')));
  end if;
  return r;
end $$;

-- пересчёт показателей (как Core.settle)
create or replace function public._pet_settle(s jsonb, now_ms float) returns jsonb language plpgsql stable set search_path = '' as $$
declare h float := greatest(0, (now_ms - (s->>'t')::float) / 3600000); sl boolean := (s->>'sleep')::boolean; k float := case when sl then 1.0 / 3 else 1 end; d text;
begin
  s := s || jsonb_build_object('food', greatest(0, (s->>'food')::float - 5 * k * h), 'joy', greatest(0, (s->>'joy')::float - 4 * k * h), 'clean', greatest(0, (s->>'clean')::float - 2.5 * k * h),
    'rest', greatest(0, least(100, case when sl then (s->>'rest')::float + 25 * h else (s->>'rest')::float - 4.5 * h end)), 't', greatest(now_ms, (s->>'t')::float));
  d := public._pet_day(now_ms, (s->>'tz')::float);
  if d > s->>'day' then s := s || jsonb_build_object('day', d, 'a', '[]'::jsonb, 'b', '[]'::jsonb); end if;
  return s;
end $$;
create or replace function public._pet_lit(s jsonb) returns boolean language sql immutable set search_path = '' as $$
  select case when (s->>'duo')::boolean then jsonb_array_length(s->'a') > 0 and jsonb_array_length(s->'b') > 0 else jsonb_array_length(s->'a') >= 3 end $$;

-- как видит питомца один из хозяев
create or replace function public._pet_view(p_pet uuid, p_uid uuid) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', p.id, 'code', p.code, 'state', p.state, 'me', m.slot, 'token', m.token, 'now', public._pet_ms(),
    'members', (select jsonb_agg(jsonb_build_object('slot', x.slot, 'nick', x.nick, 'ago', floor(extract(epoch from now() - x.seen_at))) order by x.slot) from public.pet_members x where x.pet = p.id),
    'notes', (select coalesce(jsonb_agg(n order by (n->>'id')::bigint desc), '[]') from (select jsonb_build_object('id', q.id, 'slot', q.slot, 'kind', q.kind, 'body', q.body, 'at', floor(extract(epoch from q.at) * 1000)) n
               from public.pet_notes q where q.pet = p.id order by q.id desc limit 12) z))
  from public.pet_pets p join public.pet_members m on m.pet = p.id and m.player = p_uid where p.id = p_pet $$;

-- ===== питомец на двоих =====
-- сделать своего питомца общим: возвращает код приглашения
create or replace function public.pet_share(p_state jsonb, p_nick text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); pid uuid; st jsonb := public._pet_clean(p_state);
begin
  if (select count(*) from public.pet_members where player = uid) >= 12 then raise exception 'too_many'; end if;
  loop
    begin insert into public.pet_pets (code, state) values (public._pet_rnd(8), st) returning id into pid; exit;
    exception when unique_violation then end;
  end loop;
  insert into public.pet_members (pet, player, slot, nick) values (pid, uid, 0, public._pet_txt(p_nick, 16, '…'));
  return public._pet_view(pid, uid);
end $$;

-- посмотреть приглашение до входа: имя питомца и кто зовёт
create or replace function public.pet_invite(p_code text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); r jsonb;
begin
  if (select count(*) from public.pet_tries where player = uid and at > now() - interval '1 hour') >= 40 then raise exception 'too_many'; end if;
  insert into public.pet_tries (player) values (uid);
  select jsonb_build_object('state', p.state, 'nick', (select m.nick from public.pet_members m where m.pet = p.id order by m.slot limit 1),
    'full', (select count(*) from public.pet_members m where m.pet = p.id) >= 2, 'mine', exists (select 1 from public.pet_members m where m.pet = p.id and m.player = uid))
    into r from public.pet_pets p where p.code = upper(btrim(coalesce(p_code, '')));
  return r;
end $$;

create or replace function public.pet_join(p_code text, p_nick text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); r public.pet_pets;
begin
  if (select count(*) from public.pet_tries where player = uid and at > now() - interval '1 hour') >= 40 then raise exception 'too_many'; end if;
  insert into public.pet_tries (player) values (uid);
  select * into r from public.pet_pets where code = upper(btrim(coalesce(p_code, ''))) for update;
  if not found then return jsonb_build_object('err', 'not_found'); end if;
  if exists (select 1 from public.pet_members where pet = r.id and player = uid) then return public._pet_view(r.id, uid); end if;
  if (select count(*) from public.pet_members where pet = r.id) >= 2 then return jsonb_build_object('err', 'full'); end if;
  if (select count(*) from public.pet_members where player = uid) >= 12 then raise exception 'too_many'; end if;
  insert into public.pet_members (pet, player, slot, nick) values (r.id, uid, 1, public._pet_txt(p_nick, 16, '…'));
  update public.pet_pets set state = public._pet_settle(r.state, public._pet_ms()) || jsonb_build_object('duo', true), updated_at = now() where id = r.id;
  return public._pet_view(r.id, uid);
end $$;

create or replace function public.pet_sync() returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid();
begin
  update public.pet_members set seen_at = now() where player = uid and seen_at < now() - interval '2 seconds';
  return (select coalesce(jsonb_agg(public._pet_view(m.pet, uid) order by m.joined_at), '[]') from public.pet_members m where m.player = uid);
end $$;

-- уход (как Core.act)
create or replace function public.pet_act(p_pet uuid, p_kind text, p_arg jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); sl int; s jsonb; now_ms float := public._pet_ms(); before float; gain float; lit boolean; bloom boolean := false; l text; a jsonb := coalesce(p_arg, '{}');
begin
  select slot into sl from public.pet_members where pet = p_pet and player = uid;
  if sl is null then raise exception 'forbidden'; end if;
  if p_kind not in ('feed', 'wash', 'play', 'pat', 'sleep', 'wake') then raise exception 'bad_input'; end if;
  select state into s from public.pet_pets where id = p_pet for update;
  s := public._pet_settle(s, now_ms); lit := public._pet_lit(s);
  before := (s->>'food')::float + (s->>'joy')::float + (s->>'clean')::float + (s->>'rest')::float;
  if p_kind = 'feed' then
    s := s || jsonb_build_object('food', least(100, (s->>'food')::float + public._pet_num(a->'food', 0, 60, 0)), 'joy', least(100, (s->>'joy')::float + public._pet_num(a->'joy', 0, 30, 0)), 'sleep', false);
  elsif p_kind = 'wash' then s := s || jsonb_build_object('clean', 100, 'sleep', false);
  elsif p_kind = 'play' then s := s || jsonb_build_object('joy', least(100, (s->>'joy')::float + 15 + public._pet_num(a->'score', 0, 35, 0)), 'sleep', false);
  elsif p_kind = 'pat' then s := s || jsonb_build_object('joy', least(100, (s->>'joy')::float + 4));
  else s := s || jsonb_build_object('sleep', p_kind = 'sleep'); end if;
  gain := greatest(0, round((((s->>'food')::float + (s->>'joy')::float + (s->>'clean')::float + (s->>'rest')::float - before) * 0.15)::numeric));
  if p_kind <> 'wake' then
    l := case sl when 0 then 'a' else 'b' end;
    if not (s->l) ? p_kind then s := jsonb_set(s, array[l], (s->l) || to_jsonb(p_kind)); end if;
    s := s || jsonb_build_object('last', jsonb_build_object('slot', sl, 'kind', p_kind, 'at', now_ms));
  end if;
  if public._pet_lit(s) and not lit then bloom := true; gain := gain + 40; s := s || jsonb_build_object('flowers', (s->>'flowers')::int + 1); end if;
  s := s || jsonb_build_object('xp', (s->>'xp')::float + gain);
  update public.pet_pets set state = s, updated_at = now() where id = p_pet;
  return public._pet_view(p_pet, uid) || jsonb_build_object('gain', gain, 'bloom', bloom);
end $$;

-- наряд, комната, имя, рекорд в мини-игре
create or replace function public.pet_set(p_pet uuid, p_key text, p_val jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); sl int; s jsonb; k text;
begin
  select slot into sl from public.pet_members where pet = p_pet and player = uid;
  if sl is null then raise exception 'forbidden'; end if;
  select state into s from public.pet_pets where id = p_pet for update;
  if p_key in ('coat', 'head', 'face', 'neck', 'back') and (jsonb_typeof(p_val) = 'null' or p_val #>> '{}' ~ '^[a-z]{1,12}$') then
    s := jsonb_set(s, '{wear}', case when jsonb_typeof(p_val) = 'null' then (s->'wear') - p_key else (s->'wear') || jsonb_build_object(p_key, p_val #>> '{}') end);
  elsif p_key = 'room' and p_val #>> '{}' ~ '^[a-z]{1,12}$' then s := s || jsonb_build_object('room', p_val #>> '{}');
  elsif p_key = 'name' then s := s || jsonb_build_object('name', public._pet_txt(p_val #>> '{}', 14, s->>'name'));
  elsif p_key ~ '^best:[a-z]{1,8}$' and jsonb_typeof(p_val) = 'number' then
    k := split_part(p_key, ':', 2) || sl; -- у каждого хозяина свой рекорд: catch0, catch1
    s := jsonb_set(s, '{best}', (s->'best') || jsonb_build_object(k, greatest(coalesce((s->'best'->>k)::float, 0), public._pet_num(p_val, 0, 99999, 0))));
  else raise exception 'bad_input'; end if;
  update public.pet_pets set state = s, updated_at = now() where id = p_pet;
  return public._pet_view(p_pet, uid);
end $$;

-- привет (touch: номер) или рисунок (draw: линии [[цвет, толщина, x, y, x, y…]…], поле 256×256)
create or replace function public.pet_note(p_pet uuid, p_kind text, p_body jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); sl int;
begin
  select slot into sl from public.pet_members where pet = p_pet and player = uid;
  if sl is null then raise exception 'forbidden'; end if;
  if (select count(*) from public.pet_notes where pet = p_pet and slot = sl and at > now() - interval '1 hour') >= 40 then raise exception 'too_many'; end if;
  if p_kind = 'touch' then
    if jsonb_typeof(p_body) <> 'number' or (p_body #>> '{}')::float not between 0 and 20 then raise exception 'bad_input'; end if;
  elsif p_kind = 'draw' then
    if jsonb_typeof(p_body) <> 'array' or length(p_body::text) > 30000 or jsonb_array_length(p_body) not between 1 and 400
       or exists (select 1 from jsonb_array_elements(p_body) e where jsonb_typeof(e) <> 'array') then raise exception 'bad_input'; end if;
    if exists (select 1 from jsonb_array_elements(p_body) e, jsonb_array_elements(e) v where jsonb_typeof(v) <> 'number') then raise exception 'bad_input'; end if;
  else raise exception 'bad_input'; end if;
  insert into public.pet_notes (pet, slot, kind, body) values (p_pet, sl, p_kind, p_body);
  delete from public.pet_notes where pet = p_pet and id <= (select id from public.pet_notes where pet = p_pet order by id desc offset 90 limit 1);
  return public._pet_view(p_pet, uid);
end $$;

-- выйти: питомец остаётся у второго, ссылка меняется. p_report — ещё и пожаловаться
create or replace function public.pet_leave(p_pet uuid, p_report boolean default false) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); sl int; s jsonb; other uuid;
begin
  select state into s from public.pet_pets where id = p_pet for update;
  select slot into sl from public.pet_members where pet = p_pet and player = uid;
  if sl is null then raise exception 'forbidden'; end if;
  select player into other from public.pet_members where pet = p_pet and player <> uid;
  if p_report and other is not null then
    insert into public.pet_reports (reporter, target, notes) values (uid, other, (select jsonb_agg(jsonb_build_object('kind', n.kind, 'body', n.body, 'at', n.at)) from
      (select * from public.pet_notes where pet = p_pet and slot <> sl order by id desc limit 10) n));
  end if;
  delete from public.pet_members where pet = p_pet and player = uid;
  if other is null then delete from public.pet_pets where id = p_pet; return; end if;
  delete from public.pet_notes where pet = p_pet and slot = sl;
  if sl = 0 then
    update public.pet_members set slot = 0 where pet = p_pet;
    update public.pet_notes set slot = 0 where pet = p_pet;
    s := s || jsonb_build_object('a', s->'b');
  end if;
  update public.pet_pets set code = public._pet_rnd(8), state = (s - 'last') || jsonb_build_object('duo', false, 'b', '[]'::jsonb), updated_at = now() where id = p_pet;
end $$;

-- виджет на экране телефона читает питомца по своему ключу, без входа в аккаунт
create or replace function public.pet_peek(p_token text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('state', p.state, 'me', m.slot, 'now', public._pet_ms(), 'nick', (select x.nick from public.pet_members x where x.pet = p.id and x.slot <> m.slot),
    'draw', (select jsonb_build_object('id', n.id, 'body', n.body) from public.pet_notes n where n.pet = p.id and n.slot <> m.slot and n.kind = 'draw' order by n.id desc limit 1),
    'touch', (select jsonb_build_object('id', n.id, 'body', n.body) from public.pet_notes n where n.pet = p.id and n.slot <> m.slot and n.kind = 'touch' order by n.id desc limit 1))
  from public.pet_members m join public.pet_pets p on p.id = m.pet where char_length(p_token) = 64 and m.token = p_token $$;

-- ===== сохранение, перенос, удаление =====
create or replace function public.pet_save(p_data jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid();
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' or length(p_data::text) > 65536 then raise exception 'bad_input'; end if;
  insert into public.pet_profile (player, data) values (uid, p_data) on conflict (player) do update set data = excluded.data, updated_at = now();
end $$;
create or replace function public.pet_load() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := public._pet_uid();
begin return (select data from public.pet_profile where player = uid); end $$;
create or replace function public.pet_code() returns text language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); c text;
begin
  select code into c from public.pet_codes where player = uid; if c is not null then return c; end if;
  loop begin c := public._pet_rnd(10); insert into public.pet_codes (code, player) values (c, uid); return c; exception when unique_violation then end; end loop;
end $$;
-- переезд: на новом телефоне вводят код со старого; питомцы, монеты и наряды переходят к новому аккаунту, код сгорает
create or replace function public.pet_restore(p_code text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); src uuid; d jsonb;
begin
  if (select count(*) from public.pet_tries where player = uid and at > now() - interval '1 hour') >= 40 then raise exception 'too_many'; end if;
  insert into public.pet_tries (player) values (uid);
  select player into src from public.pet_codes where code = upper(btrim(coalesce(p_code, '')));
  if src is null or src = uid then return null; end if;
  select data into d from public.pet_profile where player = src;
  insert into public.pet_profile (player, data) values (uid, coalesce(d, '{}')) on conflict (player) do update set data = excluded.data, updated_at = now();
  delete from public.pet_members m where m.player = src and exists (select 1 from public.pet_members x where x.pet = m.pet and x.player = uid);
  update public.pet_members set player = uid where player = src;
  delete from public.pet_codes where player = src; delete from public.pet_profile where player = src;
  return coalesce(d, '{}');
end $$;
-- удалить все свои данные в Petwo (аккаунт общий с «Кубиками», поэтому сам аккаунт не трогаем)
create or replace function public.pet_forget() returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := public._pet_uid(); r record;
begin
  for r in select pet from public.pet_members where player = uid loop perform public.pet_leave(r.pet, false); end loop;
  delete from public.pet_profile where player = uid; delete from public.pet_codes where player = uid;
  delete from public.pet_events where player = uid; delete from public.pet_tries where player = uid;
end $$;

-- ===== статистика =====
create or replace function public.pet_log(p_kind text, p_val int default null) returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_kind not in ('open', 'hatch', 'care', 'bloom', 'invite', 'join', 'draw', 'touch', 'game', 'item', 'ad', 'buy', 'garden', 'widget', 'ping') then return; end if;
  if not exists (select 1 from public.players where id = uid) then return; end if;
  if (select count(*) from public.pet_events where player = uid and at > now() - interval '1 hour') >= 400 then return; end if;
  insert into public.pet_events (player, kind, val) values (uid, p_kind, case when p_val between 0 and 1000000 then p_val end);
end $$;
create or replace function public.pet_stats() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if not public._is_admin() then raise exception 'forbidden'; end if;
  return (with ev as (select player, kind, val, (at at time zone 'UTC')::date d from public.pet_events where at > now() - interval '60 days'),
    pl as (select player, min(d) d0 from ev group by player), act as (select distinct player, d from ev)
    select jsonb_build_object('players', (select count(*) from pl), 'pets', (select count(*) from public.pet_pets), 'pairs', (select count(*) from public.pet_pets where (state->>'duo')::boolean),
      'd1', (select jsonb_build_object('cohort', count(*), 'back', count(*) filter (where exists (select 1 from act a where a.player = pl.player and a.d = pl.d0 + 1))) from pl where d0 between today - 30 and today - 1),
      'd7', (select jsonb_build_object('cohort', count(*), 'back', count(*) filter (where exists (select 1 from act a where a.player = pl.player and a.d = pl.d0 + 7))) from pl where d0 between today - 37 and today - 7),
      'kinds', (select coalesce(jsonb_object_agg(kind, n), '{}') from (select kind, count(*) n from ev group by kind) k),
      'reports', (select count(*) from public.pet_reports),
      'days', (select jsonb_agg(jsonb_build_object('d', g.d, 'dau', (select count(*) from act a where a.d = g.d), 'new', (select count(*) from pl where pl.d0 = g.d),
        'joins', (select count(*) from ev where ev.d = g.d and kind = 'join'), 'ads', (select count(*) from ev where ev.d = g.d and kind = 'ad'), 'buys', (select count(*) from ev where ev.d = g.d and kind = 'buy')) order by g.d)
        from (select generate_series(today - 29, today, interval '1 day')::date d) g)));
end $$;

revoke all on function public._pet_uid(), public._pet_rnd(int), public._pet_txt(text, int, text), public._pet_num(jsonb, float, float, float), public._pet_day(float, float), public._pet_ms(),
  public._pet_clean(jsonb), public._pet_settle(jsonb, float), public._pet_lit(jsonb), public._pet_view(uuid, uuid) from public, anon, authenticated;
revoke all on function public.pet_share(jsonb, text), public.pet_invite(text), public.pet_join(text, text), public.pet_sync(), public.pet_act(uuid, text, jsonb), public.pet_set(uuid, text, jsonb),
  public.pet_note(uuid, text, jsonb), public.pet_leave(uuid, boolean), public.pet_peek(text), public.pet_save(jsonb), public.pet_load(), public.pet_code(), public.pet_restore(text), public.pet_forget(),
  public.pet_log(text, int), public.pet_stats() from public, anon;
grant execute on function public.pet_share(jsonb, text), public.pet_invite(text), public.pet_join(text, text), public.pet_sync(), public.pet_act(uuid, text, jsonb), public.pet_set(uuid, text, jsonb),
  public.pet_note(uuid, text, jsonb), public.pet_leave(uuid, boolean), public.pet_save(jsonb), public.pet_load(), public.pet_code(), public.pet_restore(text), public.pet_forget(),
  public.pet_log(text, int), public.pet_stats() to authenticated;
grant execute on function public.pet_peek(text) to anon, authenticated;
