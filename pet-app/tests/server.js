// Проверка pet.sql на локальном Postgres: node pet-app/tests/server.js <модуль с call/user/pool>
// Сверяет правила сервера с pet/core.js и пробует обойти защиту. Живой Supabase не трогает.
'use strict';
const path = require('path'), assert = require('assert'), Core = require('../../pet/core.js');
const E = require(path.resolve(process.argv[2] || './env.js'));
const near = (a, b, m) => assert(Math.abs(a - b) < .6, m + ': ' + a + ' ≠ ' + b);
const fails = async (f, re, m) => { let e = null; try { await f(); } catch (x) { e = x; } assert(e && re.test(e.message), m + ' → ' + (e ? e.message : 'прошло')); };
(async () => {
  let n = 0; const ok = m => { n++; console.log('✓', m); };
  // 1. пересчёт показателей совпадает с игрой
  for (let i = 0; i < 300; i++) {
    const t = 1.79e12 + Math.random() * 1e10 | 0, tz = Math.round(Math.random() * 28 - 14) * 60, s = Core.create('mint', 'x', t, tz);
    for (const k of Core.STATS) s[k] = Math.random() * 100; s.sleep = Math.random() < .5; s.a = ['feed']; const now = Math.floor(t + Math.random() * 1e8), a = Core.settle(s, now);
    const b = (await E.pool.query('select public._pet_settle($1::jsonb,$2) j', [JSON.stringify(s), now])).rows[0].j;
    for (const k of Core.STATS) near(a[k], b[k], k); assert.equal(a.day, b.day); assert.deepEqual(a.a, b.a);
  } ok('пересчёт: 300 случайных состояний');
  const U = async () => { const u = await E.user(); await E.call(u, 'me'); return u; };
  const [A, B, C] = [await U(), await U(), await U()], st = Core.create('berry', 'Leafy', Date.now(), 0);
  // 2. уход даёт то же, что в игре
  const v = await E.call(A, 'pet_share', { p_state: st, p_nick: 'Sam' }); let loc = Object.assign({}, st);
  for (const [k, arg] of [['pat', {}], ['feed', { food: 28, joy: 4 }], ['play', { score: 20 }], ['wash', {}], ['sleep', {}], ['wake', {}], ['feed', { food: 999, joy: 999 }]]) {
    const r = Core.act(loc, k, 0, Date.now(), arg), s = await E.call(A, 'pet_act', { p_pet: v.id, p_kind: k, p_arg: arg }); loc = r.p;
    for (const q of Core.STATS) near(r.p[q], s.state[q], k + '.' + q); assert.equal(r.gain, s.gain, k + ' опыт'); assert.equal(r.bloom, s.bloom, k + ' цветок'); assert.equal(r.p.flowers, s.state.flowers); assert.deepEqual(r.p.a, s.state.a);
  } ok('уход: опыт, цветок и листья совпали');
  // 3. приглашение
  const inv = await E.call(B, 'pet_invite', { p_code: v.code }); assert(inv.nick === 'Sam' && !inv.full && !inv.mine && !JSON.stringify(inv).includes(v.token)); const j = await E.call(B, 'pet_join', { p_code: v.code.toLowerCase(), p_nick: '<b>Mia</b>' });
  assert(j.state.duo && j.me === 1 && j.members[1].nick.indexOf('<') < 0); assert.equal((await E.call(C, 'pet_join', { p_code: v.code, p_nick: 'Eve' })).err, 'full'); ok('второй вошёл, третьего не пускает');
  const f0 = (await E.call(A, 'pet_sync'))[0].state.flowers; const p1 = await E.call(B, 'pet_act', { p_pet: v.id, p_kind: 'pat', p_arg: {} }); assert(p1.state.b.length === 1 && p1.state.flowers >= f0); ok('второй зажёг свой лист');
  // 4. чужим нельзя
  for (const [f, a] of [['pet_act', { p_pet: v.id, p_kind: 'feed', p_arg: {} }], ['pet_set', { p_pet: v.id, p_key: 'name', p_val: 'x' }], ['pet_note', { p_pet: v.id, p_kind: 'touch', p_body: 1 }], ['pet_leave', { p_pet: v.id }]]) await fails(() => E.call(C, f, a), /forbidden/, f);
  assert.equal((await E.call(C, 'pet_sync')).length, 0); await fails(() => E.call(null, 'pet_sync', {}, 'anon'), /permission denied/, 'без входа'); ok('посторонний ничего не видит и не меняет');
  const c = await E.pool.connect(); try { await c.query('set role authenticated'); for (const t of ['pet_pets', 'pet_members', 'pet_notes', 'pet_profile', 'pet_codes', 'pet_reports', 'pet_events']) await fails(() => c.query('select * from public.' + t), /permission denied/, t); await fails(() => c.query("select public._pet_view(gen_random_uuid(), gen_random_uuid())"), /permission denied/, '_pet_view'); } finally { await c.query('reset role'); c.release(); } ok('таблицы и внутренние функции закрыты');
  // 5. рисунки
  const nt = await E.call(B, 'pet_note', { p_pet: v.id, p_kind: 'draw', p_body: [[1, 9, 10, 10, 50, 50]] }); assert(nt.notes[0].kind === 'draw');
  for (const bad of [[['<img>', 1]], 'x', [], [[1, 2, { a: 1 }]], [5]]) await fails(() => E.call(B, 'pet_note', { p_pet: v.id, p_kind: 'draw', p_body: bad }), /bad_input|cannot/, 'рисунок ' + JSON.stringify(bad));
  await fails(() => E.call(B, 'pet_note', { p_pet: v.id, p_kind: 'draw', p_body: [Array(20000).fill(123)] }), /bad_input/, 'огромный рисунок'); for (let i = 0; i < 39; i++) await E.call(B, 'pet_note', { p_pet: v.id, p_kind: 'touch', p_body: 2 }); await fails(() => E.call(B, 'pet_note', { p_pet: v.id, p_kind: 'touch', p_body: 2 }), /too_many/, 'поток приветов'); ok('рисунки проверяются, поток ограничен');
  await fails(() => E.call(B, 'pet_set', { p_pet: v.id, p_key: 'xp', p_val: 9999 }), /bad_input/, 'опыт напрямую'); const h = await E.call(B, 'pet_set', { p_pet: v.id, p_key: 'head', p_val: 'crown' }); assert(h.state.wear.head === 'crown'); assert(!(await E.call(A, 'pet_set', { p_pet: v.id, p_key: 'head', p_val: null })).state.wear.head); ok('наряд меняют оба, опыт напрямую нельзя');
  // 6. виджет
  const w = await E.call(null, 'pet_peek', { p_token: v.token }, 'anon'); assert(w.state.name && w.nick && w.touch); assert.equal(await E.call(null, 'pet_peek', { p_token: 'x'.repeat(64) }, 'anon'), null); ok('виджет читает только по своему ключу');
  // 7. переезд
  await E.call(A, 'pet_save', { p_data: { v: 1, coins: 777 } }); const code = await E.call(A, 'pet_code'), D = await U(); assert.equal((await E.call(D, 'pet_restore', { p_code: code })).coins, 777); assert.equal((await E.call(D, 'pet_sync')).length, 1); assert.equal((await E.call(A, 'pet_sync')).length, 0); assert.equal(await E.call(C, 'pet_restore', { p_code: code }), null); ok('переезд на новый телефон, код одноразовый');
  // 8. выход и жалоба: слот освободился, ссылка сменилась
  await E.call(D, 'pet_leave', { p_pet: v.id, p_report: true }); const left = (await E.call(B, 'pet_sync'))[0]; assert(left.me === 0 && !left.state.duo && left.code !== v.code && left.members.length === 1); assert.equal((await E.call(D, 'pet_join', { p_code: v.code, p_nick: 'x' })).err, 'not_found'); assert.equal(+(await E.pool.query('select count(*) from pet_reports where reporter=$1', [D])).rows[0].count, 1); ok('выход, жалоба, старая ссылка не работает');
  // 9. перебор кодов и удаление
  await fails(async () => { for (let i = 0; i < 45; i++) await E.call(C, 'pet_join', { p_code: 'AAAAAAA' + i % 9, p_nick: 'x' }); }, /too_many/, 'перебор'); await E.call(B, 'pet_forget'); assert.equal(+(await E.pool.query('select count(*) from pet_pets where id=$1', [v.id])).rows[0].count, 0); ok('перебор остановлен, данные удаляются');
  await fails(() => E.call(B, 'pet_stats'), /forbidden/, 'статистика'); const jnk = await E.call(C, 'pet_share', { p_state: { kind: "x'; drop", name: '  ', xp: 1e99, food: -5, wear: { head: 'A B', evil: 'x' }, room: 5, tz: 'q' }, p_nick: '' }); assert(jnk.state.kind === 'mint' && jnk.state.name === 'Leafy' && jnk.state.xp === 100000 && jnk.state.food === 0 && !jnk.state.wear.head); ok('мусор вместо питомца приводится в порядок');
  console.log(n + ' проверок прошли'); await E.pool.end();
})().catch(e => { console.error('✗', e.message); process.exit(1); });
