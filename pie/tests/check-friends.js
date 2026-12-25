// Стол с друзьями целиком: настоящий PostgreSQL (своя проверочная база, не боевая) и несколько «телефонов» в jsdom.
// PGURL=postgres://… NODE_PATH=…/node_modules node pie/tests/check-friends.js ; нужны pg и jsdom
'use strict';
const { Pool } = require('pg'), { JSDOM, VirtualConsole } = require('jsdom'), fs = require('fs'), path = require('path'), S = require('../tools/friends-server.js'), P = path.join(__dirname, '..');
const pool = new Pool({ connectionString: process.env.PGURL, max: 12 }), call = S.rpc(pool), sleep = ms => new Promise(r => setTimeout(r, ms)); let bad = 0, n = 0;
const ok = (c, t) => { n++; if (!c) { bad++; console.log('НЕ ТАК:', t) } }, no = async (p, m, t) => { let e = null; try { await p } catch (x) { e = x } ok(e && e.message.includes(m), t + ' → ' + (e ? e.message : 'прошло')) };
const errs = [];
const html = fs.readFileSync(path.join(P, 'index.html'), 'utf8').replace(/<link[^>]*>/g, '').replace(/<script src="([^"]+)"><\/script>/g, (m, f) => f.includes('fb.js') ? '' : `<script>${fs.readFileSync(path.join(P, f), 'utf8')}</script>`);
function phone(u, hero) {
  const vc = new VirtualConsole(); vc.on('jsdomError', e => errs.push(u + ' ' + e.message + (e.detail ? e.detail.stack : '')));
  const w = new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/pie/', virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.PIE_INLINE = 1; w.PIE_LIMIT = 1500; w.PIE_POLL = 60; w.PIE_FAST = 200; w.PIE_RPC = (f, a) => call(u, f, JSON.parse(JSON.stringify(a || {}))); w.localStorage.setItem('pie.lang', 'en'); w.localStorage.setItem('pie.v2', JSON.stringify({ hero, name: 'P' + u })) } }).window;
  const $ = i => w.document.getElementById(i); const t = { u, w, $, silent: false, ended: 0, places: [] };
  t.timer = setInterval(() => { const G = w.GAME; if (!G.g || t.silent) return; G.speed(200); if (G.want) { const v = w.PIE.view(G.g, t.seat), m = w.PIE.think(v, Math.random); if (G.want.k === 'press') { const b = w.document.querySelector(`.dome[data-b="${m.b}"]`); if (b && !b.disabled) b.click() } else G.give(Object.assign(m, { f: 2 })) } }, 4);
  return t;
}
const until = async (f, ms, what) => { const t0 = Date.now(); while (!f() && Date.now() - t0 < ms) await sleep(20); ok(f(), 'не дождались: ' + what); return f() };
(async () => {
  await S.setup(pool); await pool.query('truncate public.players cascade'); for (let i = 1; i <= 7; i++) await pool.query('insert into auth.users values ($1) on conflict do nothing', [S.uid(i)]);
  // 1. права и проверки сервера
  await no(call(0, 'pie_create', { p_name: 'x', p_hero: 'dill', p_thr: 'pie', p_level: 1 }), 'permission denied', 'без входа нельзя');
  await no(call(1, 'pie_create', { p_name: 'x', p_hero: 'dill', p_thr: 'pie', p_level: 1 }), 'no_player', 'без записи игрока нельзя');
  for (let i = 1; i <= 7; i++) await call(i, 'me', {});
  await no(call(1, 'pie_create', { p_name: 'x', p_hero: 'd1; drop', p_thr: 'pie', p_level: 1 }), 'bad_input', 'плохой герой');
  const A = { p_hero: 'dill', p_thr: 'pie' }, id = await call(1, 'pie_create', { p_name: ' <b>Очень длинное имя игрока</b> ', ...A, p_level: 1 }); ok(/^[a-z2-9]{6}$/.test(id), 'код ' + id);
  await no(call(1, 'pie_start', { p_room: id }), 'need_two', 'одному начать нельзя');
  ok(await call(2, 'pie_join', { p_room: 'zzzzzz', p_name: 'b', ...A }) === -1, 'нет стола');
  ok(await call(2, 'pie_sync', { p_room: id, p_gen: 0, p_from: 0 }) === null, 'чужой стол не видно');
  ok(await call(2, 'pie_join', { p_room: id, p_name: '', ...A }) === 1 && await call(2, 'pie_join', { p_room: id, p_name: 'Б', ...A }) === 1, 'место 1 и повторный вход');
  ok(await call(3, 'pie_join', { p_room: id, p_name: 'c', ...A }) === 2 && await call(4, 'pie_join', { p_room: id, p_name: 'd', ...A }) === 3 && await call(5, 'pie_join', { p_room: id, p_name: 'e', ...A }) === -2, 'четыре места');
  await no(call(2, 'pie_start', { p_room: id }), 'not_host', 'начинает хозяин'); ok(await call(1, 'pie_start', { p_room: id }) === 1, 'начали');
  const s = await call(2, 'pie_sync', { p_room: id, p_gen: 0, p_from: 0 }); ok(s.me === 1 && s.host === 0 && s.playing && s.gen === 1 && s.seed >= 0 && s.seed < 4294967296 && s.seats.length === 4 && s.moves.length === 0, 'состояние'); ok([...s.seats[0].name].length <= 14 && !/[<>&]/.test(s.seats[0].name) && s.seats[1].name === 'Б', 'имена ' + s.seats.map(x => x.name));
  ok(!JSON.stringify(s).includes('0000-4000'), 'чужие номера игроков не отдаём');
  const mv = (u, nn, seat, m, g) => call(u, 'pie_move', { p_room: id, p_gen: g || 1, p_n: nn, p_seat: seat, p_move: m });
  ok(await mv(1, 0, 0, { a: 'serve', idx: [0] }) === true, 'ход принят'); ok(await mv(2, 0, 1, { a: 'call' }) === false, 'занятый номер'); ok(await mv(2, 5, 1, { a: 'call' }) === false, 'номер через один');
  await no(mv(2, 1, 0, { a: 'call' }), 'not_yours', 'за другого нельзя'); ok(await mv(2, 1, 0, { a: 'auto' }) === false, 'рано за другого'); await no(mv(5, 1, 0, { a: 'call' }), 'not_here', 'не за столом'); await no(mv(2, 1, 1, { a: 'hack' }), 'bad_input', 'неизвестный ход'); await no(mv(2, 1, 1, { a: 'serve', x: 'y'.repeat(300) }), 'bad_input', 'слишком длинный'); ok(await mv(2, 1, 1, { a: 'call' }, 9) === false, 'другая партия');
  const race = await Promise.all([1, 2, 3, 4].map(u => mv(u, 1, u - 1, { a: 'call' }))); ok(race.filter(Boolean).length === 1, 'из четырёх одновременных прошёл один: ' + race);
  await pool.query("update public.pie_rooms set moved_at = now() - interval '26 seconds'"); ok(await mv(2, 2, 0, { a: 'auto' }) === true, 'молчит 25 секунд');
  await call(3, 'pie_leave', { p_room: id }); ok(await mv(2, 3, 2, { a: 'auto' }) === true, 'ушёл — сразу'); ok(await call(5, 'pie_join', { p_room: id, p_name: 'e', ...A }) === -3, 'идёт партия'); ok(await call(3, 'pie_join', { p_room: id, p_name: 'c', ...A }) === 2, 'вернулся на своё место');
  await no(pool.query("begin; set local role authenticated; select * from public.pie_rooms").finally(() => pool.query('rollback')), 'permission denied', 'таблица закрыта');
  for (let i = 0; i < 20; i++) await call(6, 'pie_join', { p_room: 'zzzzzz', p_name: 'b', ...A }); await no(call(6, 'pie_join', { p_room: id, p_name: 'b', ...A }), 'too_many', 'перебор кодов');
  console.log('сервер: проверок', n, 'не прошло', bad);

  // 2. партии на трёх телефонах, четвёртое место у бота
  const ph = [phone(1, 'crumb'), phone(2, 'dill'), phone(3, 'crumb')];
  const join = async (t, code) => { t.$('fr').click(); if (code) { t.$('cd').value = code; t.$('jn').click() } else t.$('mk').click(); await until(() => t.$('lob'), 5000, 'стол у ' + t.u) };
  await join(ph[0]); const code = ph[0].$('code').textContent.toLowerCase(); await join(ph[1], code); await join(ph[2], code); ph.forEach((t, i) => t.seat = i);
  const round = async (name, live) => {
    ph.forEach(t => t.log = null); await until(() => ph[0].$('st'), 6000, 'кнопка начала'); ph[0].$('st').click();
    if (live) await live();
    const L = ph.filter(t => !t.off); if (!await until(() => L.every(t => t.$('toT')), 25000, name)) { console.log(L.map(t => JSON.stringify({ u: t.u, end: !!t.$('toT'), g: t.w.GAME.g && { ph: t.w.GAME.g.phase, turn: t.w.GAME.g.turn, r: t.w.GAME.g.round, pr: t.w.GAME.g.press, outs: t.w.GAME.g.outs }, want: t.w.GAME.want && t.w.GAME.want.k, st: t.$('layer').textContent.slice(0, 80) })).join('\n'), errs.slice(0, 2)); process.exit(1) } const sum = L.map(t => JSON.stringify([t.w.GAME.g.outs, t.w.GAME.g.round, t.w.GAME.g.players.map(p => [p.pressed, p.pie, p.seenLies])]));
    ok(new Set(sum).size === 1, name + ': телефоны разошлись ' + sum.join('\n')); const pl = L.map(t => t.w.document.querySelector('.box h2').textContent); console.log(name + ':', pl.join(' | '), 'раундов', L[0].w.GAME.g.round); L.forEach(t => t.$('toT') && t.$('toT').click()); await sleep(300);
  };
  await round('партия 1'); await round('партия 2'); await round('партия 3');
  await round('один замолчал', async () => { ph[2].silent = true; const t = setInterval(() => pool.query("update public.pie_rooms set moved_at = moved_at - interval '26 seconds'"), 500); await until(() => ph[0].$('toT'), 60000, 'партия без него'); clearInterval(t); ph[2].silent = false });
  await round('один ушёл', async () => { await sleep(700); const t = ph[2]; if (t.w.GAME.g.over) return; t.$('quit').click(); t.w.document.querySelector('[data-q]').click(); t.off = true });
  ph[1].$('lv2').click(); await until(() => !ph[0].$('st'), 6000, 'хозяин остался один'); ph[0].$('lv2').click(); await sleep(400); ok((await pool.query('select count(*)::int c from public.pie_rooms where id = $1', [code])).rows[0].c === 0, 'пустой стол убран');
  ok(!errs.length, errs.slice(0, 3).join('\n').slice(0, 1500)); console.log('всего проверок', n, bad ? 'не прошло ' + bad : 'всё в порядке'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
