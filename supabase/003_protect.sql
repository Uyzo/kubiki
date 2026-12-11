-- Кубики, шаг 3: защита рекордов от подделки и отзывы игроков.
-- Вставить целиком в Supabase → SQL Editor → Run. Можно запускать повторно.
--
-- Как работает защита: телефон присылает не очки, а список ходов.
-- Сервер сам выдаёт фигуры (задание дня — по дате, классика — по своему случайному зерну),
-- переигрывает партию, проверяет каждый ход и сам считает очки.

-- формы фигур: s — номер фигуры, r — поворот (0–3), клетки (cy, cx). Сгенерировано из кода игры.
create table if not exists public._shapes (s int, r int, h int, w int, cy int[], cx int[], primary key (s, r));
alter table public._shapes enable row level security;
revoke all on public._shapes from anon, authenticated;
truncate public._shapes;
insert into public._shapes values
(0,0,1,1,array[0],array[0]),
(0,1,1,1,array[0],array[0]),
(0,2,1,1,array[0],array[0]),
(0,3,1,1,array[0],array[0]),
(1,0,1,2,array[0,0],array[0,1]),
(1,1,2,1,array[0,1],array[0,0]),
(1,2,1,2,array[0,0],array[1,0]),
(1,3,2,1,array[1,0],array[0,0]),
(2,0,2,1,array[0,1],array[0,0]),
(2,1,1,2,array[0,0],array[1,0]),
(2,2,2,1,array[1,0],array[0,0]),
(2,3,1,2,array[0,0],array[0,1]),
(3,0,1,3,array[0,0,0],array[0,1,2]),
(3,1,3,1,array[0,1,2],array[0,0,0]),
(3,2,1,3,array[0,0,0],array[2,1,0]),
(3,3,3,1,array[2,1,0],array[0,0,0]),
(4,0,3,1,array[0,1,2],array[0,0,0]),
(4,1,1,3,array[0,0,0],array[2,1,0]),
(4,2,3,1,array[2,1,0],array[0,0,0]),
(4,3,1,3,array[0,0,0],array[0,1,2]),
(5,0,1,4,array[0,0,0,0],array[0,1,2,3]),
(5,1,4,1,array[0,1,2,3],array[0,0,0,0]),
(5,2,1,4,array[0,0,0,0],array[3,2,1,0]),
(5,3,4,1,array[3,2,1,0],array[0,0,0,0]),
(6,0,4,1,array[0,1,2,3],array[0,0,0,0]),
(6,1,1,4,array[0,0,0,0],array[3,2,1,0]),
(6,2,4,1,array[3,2,1,0],array[0,0,0,0]),
(6,3,1,4,array[0,0,0,0],array[0,1,2,3]),
(7,0,1,5,array[0,0,0,0,0],array[0,1,2,3,4]),
(7,1,5,1,array[0,1,2,3,4],array[0,0,0,0,0]),
(7,2,1,5,array[0,0,0,0,0],array[4,3,2,1,0]),
(7,3,5,1,array[4,3,2,1,0],array[0,0,0,0,0]),
(8,0,5,1,array[0,1,2,3,4],array[0,0,0,0,0]),
(8,1,1,5,array[0,0,0,0,0],array[4,3,2,1,0]),
(8,2,5,1,array[4,3,2,1,0],array[0,0,0,0,0]),
(8,3,1,5,array[0,0,0,0,0],array[0,1,2,3,4]),
(9,0,2,2,array[0,0,1,1],array[0,1,0,1]),
(9,1,2,2,array[0,1,0,1],array[1,1,0,0]),
(9,2,2,2,array[1,1,0,0],array[1,0,1,0]),
(9,3,2,2,array[1,0,1,0],array[0,0,1,1]),
(10,0,3,3,array[0,0,0,1,1,1,2,2,2],array[0,1,2,0,1,2,0,1,2]),
(10,1,3,3,array[0,1,2,0,1,2,0,1,2],array[2,2,2,1,1,1,0,0,0]),
(10,2,3,3,array[2,2,2,1,1,1,0,0,0],array[2,1,0,2,1,0,2,1,0]),
(10,3,3,3,array[2,1,0,2,1,0,2,1,0],array[0,0,0,1,1,1,2,2,2]),
(11,0,2,2,array[0,0,1],array[0,1,0]),
(11,1,2,2,array[0,1,0],array[1,1,0]),
(11,2,2,2,array[1,1,0],array[1,0,1]),
(11,3,2,2,array[1,0,1],array[0,0,1]),
(12,0,2,2,array[0,0,1],array[0,1,1]),
(12,1,2,2,array[0,1,1],array[1,1,0]),
(12,2,2,2,array[1,1,0],array[1,0,0]),
(12,3,2,2,array[1,0,0],array[0,0,1]),
(13,0,2,2,array[0,1,1],array[0,0,1]),
(13,1,2,2,array[0,0,1],array[1,0,0]),
(13,2,2,2,array[1,0,0],array[1,1,0]),
(13,3,2,2,array[1,1,0],array[0,1,1]),
(14,0,2,2,array[0,1,1],array[1,0,1]),
(14,1,2,2,array[1,0,1],array[1,0,0]),
(14,2,2,2,array[1,0,0],array[0,1,0]),
(14,3,2,2,array[0,1,0],array[0,1,1]),
(15,0,2,3,array[0,1,1,1],array[0,0,1,2]),
(15,1,3,2,array[0,0,1,2],array[1,0,0,0]),
(15,2,2,3,array[1,0,0,0],array[2,2,1,0]),
(15,3,3,2,array[2,2,1,0],array[0,1,1,1]),
(16,0,2,3,array[0,1,1,1],array[2,0,1,2]),
(16,1,3,2,array[2,0,1,2],array[1,0,0,0]),
(16,2,2,3,array[1,0,0,0],array[0,2,1,0]),
(16,3,3,2,array[0,2,1,0],array[0,1,1,1]),
(17,0,2,3,array[0,0,0,1],array[0,1,2,0]),
(17,1,3,2,array[0,1,2,0],array[1,1,1,0]),
(17,2,2,3,array[1,1,1,0],array[2,1,0,2]),
(17,3,3,2,array[2,1,0,2],array[0,0,0,1]),
(18,0,2,3,array[0,0,0,1],array[0,1,2,2]),
(18,1,3,2,array[0,1,2,2],array[1,1,1,0]),
(18,2,2,3,array[1,1,1,0],array[2,1,0,0]),
(18,3,3,2,array[2,1,0,0],array[0,0,0,1]),
(19,0,3,2,array[0,1,2,2],array[0,0,0,1]),
(19,1,2,3,array[0,0,0,1],array[2,1,0,0]),
(19,2,3,2,array[2,1,0,0],array[1,1,1,0]),
(19,3,2,3,array[1,1,1,0],array[0,1,2,2]),
(20,0,3,2,array[0,1,2,2],array[1,1,0,1]),
(20,1,2,3,array[1,1,0,1],array[2,1,0,0]),
(20,2,3,2,array[2,1,0,0],array[0,0,1,0]),
(20,3,2,3,array[0,0,1,0],array[0,1,2,2]),
(21,0,3,2,array[0,0,1,2],array[0,1,0,0]),
(21,1,2,3,array[0,1,0,0],array[2,2,1,0]),
(21,2,3,2,array[2,2,1,0],array[1,0,1,1]),
(21,3,2,3,array[1,0,1,1],array[0,0,1,2]),
(22,0,3,2,array[0,0,1,2],array[0,1,1,1]),
(22,1,2,3,array[0,1,1,1],array[2,2,1,0]),
(22,2,3,2,array[2,2,1,0],array[1,0,0,0]),
(22,3,2,3,array[1,0,0,0],array[0,0,1,2]),
(23,0,2,3,array[0,0,0,1],array[0,1,2,1]),
(23,1,3,2,array[0,1,2,1],array[1,1,1,0]),
(23,2,2,3,array[1,1,1,0],array[2,1,0,1]),
(23,3,3,2,array[2,1,0,1],array[0,0,0,1]),
(24,0,2,3,array[0,1,1,1],array[1,0,1,2]),
(24,1,3,2,array[1,0,1,2],array[1,0,0,0]),
(24,2,2,3,array[1,0,0,0],array[1,2,1,0]),
(24,3,3,2,array[1,2,1,0],array[0,1,1,1]),
(25,0,3,2,array[0,1,1,2],array[0,0,1,0]),
(25,1,2,3,array[0,0,1,0],array[2,1,1,0]),
(25,2,3,2,array[2,1,1,0],array[1,1,0,1]),
(25,3,2,3,array[1,1,0,1],array[0,1,1,2]),
(26,0,3,2,array[0,1,1,2],array[1,0,1,1]),
(26,1,2,3,array[1,0,1,1],array[2,1,1,0]),
(26,2,3,2,array[2,1,1,0],array[0,1,0,0]),
(26,3,2,3,array[0,1,0,0],array[0,1,1,2]),
(27,0,2,3,array[0,0,1,1],array[0,1,1,2]),
(27,1,3,2,array[0,1,1,2],array[1,1,0,0]),
(27,2,2,3,array[1,1,0,0],array[2,1,1,0]),
(27,3,3,2,array[2,1,1,0],array[0,0,1,1]),
(28,0,2,3,array[0,0,1,1],array[1,2,0,1]),
(28,1,3,2,array[1,2,0,1],array[1,1,0,0]),
(28,2,2,3,array[1,1,0,0],array[1,0,2,1]),
(28,3,3,2,array[1,0,2,1],array[0,0,1,1]),
(29,0,3,2,array[0,1,1,2],array[0,0,1,1]),
(29,1,2,3,array[0,0,1,1],array[2,1,1,0]),
(29,2,3,2,array[2,1,1,0],array[1,1,0,0]),
(29,3,2,3,array[1,1,0,0],array[0,1,1,2]),
(30,0,3,2,array[0,1,1,2],array[1,0,1,0]),
(30,1,2,3,array[1,0,1,0],array[2,1,1,0]),
(30,2,3,2,array[2,1,1,0],array[0,1,0,1]),
(30,3,2,3,array[0,1,0,1],array[0,1,1,2]),
(31,0,3,3,array[0,1,2,2,2],array[0,0,0,1,2]),
(31,1,3,3,array[0,0,0,1,2],array[2,1,0,0,0]),
(31,2,3,3,array[2,1,0,0,0],array[2,2,2,1,0]),
(31,3,3,3,array[2,2,2,1,0],array[0,1,2,2,2]),
(32,0,3,3,array[0,1,2,2,2],array[2,2,0,1,2]),
(32,1,3,3,array[2,2,0,1,2],array[2,1,0,0,0]),
(32,2,3,3,array[2,1,0,0,0],array[0,0,2,1,0]),
(32,3,3,3,array[0,0,2,1,0],array[0,1,2,2,2]),
(33,0,3,3,array[0,0,0,1,2],array[0,1,2,0,0]),
(33,1,3,3,array[0,1,2,0,0],array[2,2,2,1,0]),
(33,2,3,3,array[2,2,2,1,0],array[2,1,0,2,2]),
(33,3,3,3,array[2,1,0,2,2],array[0,0,0,1,2]),
(34,0,3,3,array[0,0,0,1,2],array[0,1,2,2,2]),
(34,1,3,3,array[0,1,2,2,2],array[2,2,2,1,0]),
(34,2,3,3,array[2,2,2,1,0],array[2,1,0,0,0]),
(34,3,3,3,array[2,1,0,0,0],array[0,0,0,1,2]);

-- 32-битная арифметика как в JavaScript (Math.imul), числа без знака в bigint
create or replace function public._imul(a bigint, b bigint) returns bigint
language sql immutable set search_path = '' as $$
  select ((a * (b & 65535)) + (((a * (b >> 16)) & 65535) << 16)) & 4294967295
$$;
-- FNV-1a, как hash() в игре
create or replace function public._hash(p text) returns bigint
language plpgsql immutable set search_path = '' as $$
declare h bigint := 2166136261; i int;
begin
  for i in 1 .. length(p) loop h := public._imul(h # ascii(substr(p, i, 1)), 16777619); end loop;
  return h;
end $$;
-- шаг генератора mulberry32: принимает состояние, возвращает [новое состояние, число 0..2^32-1]
create or replace function public._mb(a bigint) returns bigint[]
language plpgsql immutable set search_path = '' as $$
declare t bigint;
begin
  a := (a + 1831565813) & 4294967295;
  t := public._imul(a # (a >> 15), 1 | a);
  t := ((t + public._imul(t # (t >> 7), 61 | t)) & 4294967295) # t;
  return array[a, t # (t >> 14)];
end $$;
-- помещается ли фигура (s, r) куда-нибудь на поле
create or replace function public._any_fit(b int[], p_s int, p_r int) returns boolean
language plpgsql stable set search_path = '' as $$
declare sh public._shapes; r0 int; c0 int; j int; ok boolean;
begin
  select * into sh from public._shapes where s = p_s and r = p_r;
  for r0 in 0 .. 8 - sh.h loop for c0 in 0 .. 8 - sh.w loop
    ok := true;
    for j in 1 .. array_length(sh.cy, 1) loop
      if b[(r0 + sh.cy[j]) * 8 + c0 + sh.cx[j] + 1] <> 0 then ok := false; exit; end if;
    end loop;
    if ok then return true; end if;
  end loop; end loop;
  return false;
end $$;

-- переиграть партию по ходам и вернуть очки; при невозможном ходе — ошибка bad_move
-- ход: [0,i,строка,столбец] — поставить; [1,i] — в запас; [2,i] — повернуть. i: 0–2 фигуры, 3 — запас
create or replace function public._replay(p_mode text, p_day date, p_seed bigint, p_moves jsonb) returns int
language plpgsql stable set search_path = '' as $$
declare
  b int[] := array_fill(0, array[64]);
  ts int[]; tr int[] := array[0, 0, 0];
  hs int; hr int;
  k int := 0; rs bigint := p_seed; rot int := 3; score int := 0; combo int := 0; lines int := 0;
  mv jsonb; t int; i int; ps int; pr int; r0 int; c0 int; sh public._shapes; j int; n int; pts int; prev int;
  full_r boolean[]; full_c boolean[]; x int; y int; f boolean; m bigint[]; tries int; fits boolean;
begin
  if jsonb_typeof(p_moves) <> 'array' or jsonb_array_length(p_moves) > 6000 then raise exception 'bad_moves'; end if;
  -- первая тройка фигур
  if p_mode = 'daily' then ts := public._daily_tray(p_day, 0);
  else ts := null; end if;
  <<deal>> loop exit deal when ts is not null;
    -- классика: как classicTray() в игре — до 30 попыток найти тройку, где хоть одна фигура помещается
    for tries in 1 .. 30 loop
      ts := array[]::int[];
      for j in 1 .. 3 loop
        m := public._mb(rs); rs := m[1]; ts := ts || ((m[2] * 35) >> 32)::int;
        m := public._mb(rs); rs := m[1];   -- цвет: число тратится, но на очки не влияет
      end loop;
      fits := public._any_fit(b, ts[1], 0) or public._any_fit(b, ts[2], 0) or public._any_fit(b, ts[3], 0);
      if fits then exit deal; end if;
    end loop;
    ts := array[0, 0, 0];
    for j in 1 .. 3 loop m := public._mb(rs); rs := m[1]; end loop;
    exit deal;
  end loop;

  for mv in select value from jsonb_array_elements(p_moves) loop
    if jsonb_typeof(mv) <> 'array' then raise exception 'bad_move'; end if;
    t := (mv->>0)::int; i := (mv->>1)::int;
    if t is null or i is null or i < 0 or i > 3 then raise exception 'bad_move'; end if;
    if i = 3 then ps := hs; pr := hr; else ps := ts[i + 1]; pr := tr[i + 1]; end if;
    if ps is null then raise exception 'bad_move'; end if;

    if t = 2 then                                   -- поворот
      if rot <= 0 then raise exception 'bad_move'; end if;
      rot := rot - 1; pr := (pr + 1) % 4;
      if i = 3 then hr := pr; else tr[i + 1] := pr; end if;
      continue;
    elsif t = 1 then                                -- в запас
      if i = 3 then raise exception 'bad_move'; end if;
      ts[i + 1] := hs; tr[i + 1] := coalesce(hr, 0); hs := ps; hr := pr;
    elsif t = 0 then                                -- поставить
      r0 := (mv->>2)::int; c0 := (mv->>3)::int;
      select * into sh from public._shapes where s = ps and r = pr;
      if r0 is null or c0 is null or r0 < 0 or c0 < 0 or r0 + sh.h > 8 or c0 + sh.w > 8 then raise exception 'bad_move'; end if;
      for j in 1 .. array_length(sh.cy, 1) loop
        if b[(r0 + sh.cy[j]) * 8 + c0 + sh.cx[j] + 1] <> 0 then raise exception 'bad_move'; end if;
        b[(r0 + sh.cy[j]) * 8 + c0 + sh.cx[j] + 1] := 1;
      end loop;
      if i = 3 then hs := null; hr := null; else ts[i + 1] := null; tr[i + 1] := 0; end if;
      score := score + array_length(sh.cy, 1);
      full_r := array_fill(true, array[8]); full_c := array_fill(true, array[8]);
      for y in 0 .. 7 loop for x in 0 .. 7 loop
        if b[y * 8 + x + 1] = 0 then full_r[y + 1] := false; full_c[x + 1] := false; end if;
      end loop; end loop;
      n := 0;
      for y in 1 .. 8 loop if full_r[y] then n := n + 1; end if; if full_c[y] then n := n + 1; end if; end loop;
      if n > 0 then
        combo := combo + 1; prev := lines; lines := lines + n;
        if lines / 5 > prev / 5 and rot < 9 then rot := rot + 1; end if;
        pts := 10 * n * n * combo;
        for y in 0 .. 7 loop for x in 0 .. 7 loop
          if full_r[y + 1] or full_c[x + 1] then b[y * 8 + x + 1] := 0; end if;
        end loop; end loop;
        if not (0 <> any (b)) then pts := pts + 300; end if;
        score := score + pts;
      else
        combo := 0;
      end if;
    else
      raise exception 'bad_move';
    end if;

    -- все три фигуры разыграны — новая тройка
    if ts[1] is null and ts[2] is null and ts[3] is null then
      k := k + 1; tr := array[0, 0, 0];
      if p_mode = 'daily' then ts := public._daily_tray(p_day, k);
      else
        f := false;
        for tries in 1 .. 30 loop
          ts := array[]::int[];
          for j in 1 .. 3 loop
            m := public._mb(rs); rs := m[1]; ts := ts || ((m[2] * 35) >> 32)::int;
            m := public._mb(rs); rs := m[1];
          end loop;
          if public._any_fit(b, ts[1], 0) or public._any_fit(b, ts[2], 0) or public._any_fit(b, ts[3], 0) then f := true; exit; end if;
        end loop;
        if not f then ts := array[0, 0, 0]; for j in 1 .. 3 loop m := public._mb(rs); rs := m[1]; end loop; end if;
      end if;
    end if;
  end loop;
  return score;
end $$;

-- тройка фигур задания дня, как dailyTray() в игре
create or replace function public._daily_tray(p_day date, p_k int) returns int[]
language plpgsql immutable set search_path = '' as $$
declare rs bigint := public._hash(to_char(p_day, 'YYYY-MM-DD') || '#' || p_k); m bigint[]; out int[] := array[]::int[]; j int;
begin
  for j in 1 .. 3 loop
    m := public._mb(rs); rs := m[1]; out := out || ((m[2] * 35) >> 32)::int;
    m := public._mb(rs); rs := m[1];
  end loop;
  return out;
end $$;

-- партии классики: зерно выдаёт сервер, результат принимается один раз
create table if not exists public.games (
  id bigint generated always as identity primary key,
  player uuid not null references public.players(id) on delete cascade,
  seed bigint not null,
  created_at timestamptz not null default now(),
  score int
);
create index if not exists games_player on public.games (player, created_at);
alter table public.games enable row level security;
revoke all on public.games from anon, authenticated;

create or replace function public.new_game() returns json
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); g public.games;
begin
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if (select count(*) from public.games where player = uid and created_at > now() - interval '1 hour') >= 60 then raise exception 'too_many_games'; end if;
  insert into public.games (player, seed) values (uid, floor(random() * 4294967296)::bigint) returning * into g;
  return json_build_object('id', g.id, 'seed', g.seed);
end $$;

drop function if exists public.submit_classic(int);
create or replace function public.submit_classic(p_game bigint, p_moves jsonb) returns int
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); g public.games; sc int;
begin
  select * into g from public.games where id = p_game and player = uid for update;
  if not found then raise exception 'bad_game'; end if;
  if g.score is not null then return g.score; end if;
  sc := public._replay('classic', null, g.seed, p_moves);
  update public.games set score = sc where id = g.id;
  update public.players set classic_best = greatest(classic_best, sc) where id = uid;
  return sc;
end $$;

drop function if exists public.submit_daily(date, int);
create or replace function public.submit_daily(p_day date, p_moves jsonb) returns int
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); sc int;
begin
  if p_day is null or p_day < current_date - 1 or p_day > current_date + 1 then raise exception 'bad_day'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  select score into sc from public.daily_scores where player = uid and day = p_day;
  if found then return sc; end if;   -- одна попытка в день
  sc := public._replay('daily', p_day, 0, p_moves);
  insert into public.daily_scores (player, day, score) values (uid, p_day, sc) on conflict (player, day) do nothing;
  return sc;
end $$;

-- рекорды, присланные до защиты, проверить нельзя — обнуляем
update public.players set classic_best = 0 where classic_best > 0 and not exists (select 1 from public.games g where g.player = players.id and g.score = players.classic_best);

-- события: добавлен mismatch — очки на телефоне не совпали с проверкой сервера (признак ошибки или подделки)
create or replace function public.log_event(p_kind text, p_mode text default null, p_score int default null) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if p_kind not in ('open', 'end', 'share', 'ping', 'mismatch') then return; end if;
  if p_mode is not null and p_mode not in ('classic', 'daily') then return; end if;
  if not exists (select 1 from public.players where id = uid) then return; end if;
  if (select count(*) from public.events where player = uid and at > now() - interval '1 hour') >= 300 then return; end if;
  insert into public.events (player, kind, mode, score)
  values (uid, p_kind, p_mode, case when p_score between 0 and 1000000 then p_score end);
end $$;

-- отзывы игроков
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  player uuid not null references public.players(id) on delete cascade,
  kind text not null,
  body text not null,
  status text not null default 'new',
  at timestamptz not null default now()
);
create index if not exists feedback_at on public.feedback (at desc);
alter table public.feedback enable row level security;
revoke all on public.feedback from anon, authenticated;

create or replace function public.send_feedback(p_kind text, p_body text) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); t text := btrim(coalesce(p_body, ''));
begin
  if p_kind not in ('idea', 'bug', 'other') then raise exception 'bad_kind'; end if;
  if char_length(t) < 3 or char_length(t) > 1000 then raise exception 'bad_body'; end if;
  if not exists (select 1 from public.players where id = uid) then raise exception 'no_player'; end if;
  if (select count(*) from public.feedback where player = uid and at > now() - interval '1 day') >= 10 then raise exception 'too_many'; end if;
  insert into public.feedback (player, kind, body) values (uid, p_kind, t);
end $$;

create or replace function public.feedback_list() returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public._is_admin() then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(json_build_object('id', f.id, 'kind', f.kind, 'body', f.body, 'status', f.status, 'at', f.at, 'nick', p.nick) order by f.at desc), '[]')
          from (select * from public.feedback order by at desc limit 300) f join public.players p on p.id = f.player);
end $$;

create or replace function public.feedback_set(p_id bigint, p_status text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public._is_admin() then raise exception 'forbidden'; end if;
  if p_status not in ('new', 'seen', 'done') then raise exception 'bad_status'; end if;
  update public.feedback set status = p_status where id = p_id;
end $$;

revoke all on function public._imul(bigint, bigint), public._hash(text), public._mb(bigint), public._any_fit(int[], int, int),
  public._replay(text, date, bigint, jsonb), public._daily_tray(date, int) from public, anon, authenticated;
revoke all on function public.new_game(), public.submit_classic(bigint, jsonb), public.submit_daily(date, jsonb),
  public.send_feedback(text, text), public.feedback_list(), public.feedback_set(bigint, text) from public, anon;
grant execute on function public.new_game(), public.submit_classic(bigint, jsonb), public.submit_daily(date, jsonb),
  public.send_feedback(text, text), public.feedback_list(), public.feedback_set(bigint, text) to authenticated;
