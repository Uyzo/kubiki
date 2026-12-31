// node bamo/tests/check-engine.js [партий] — правила на случайных партиях ботов + цифры для экономики
'use strict';
const E = require('../engine.js'), N = +process.argv[2] || 3000, ok = (c, m) => { if (!c) { console.error('ОШИБКА', m); process.exit(1) } }, plus = { mid: 0, last: 0, stack: 0 };
function play(seed, lv, cap, mess, pairs, lim) {
  const g = E.create({ seed, cap, pairs, players: lv.map((l, i) => ({ name: 'p' + i, bot: true, level: l })) }), r = E.rng(seed + 7); let n = 0, caught = 0;
  while (!g.over) {
    ok(++n < 2000, 'партия не кончается ' + seed); if (n > (lim || 9999)) { ok(E.act(g, { a: 'stop' }) && !E.act(g, { a: 'stop' }), 'остановка по времени'); break }
    const ids = [].concat(g.deck, g.pile, ...g.players.map(p => p.hand)); ok(ids.length === E.DECK.length && new Set(ids).size === ids.length, 'карты потерялись ' + seed);
    if (mess && r() < .3) { const m = { a: ['drop', 'keep', 'shout', 'snitch', 'draw2'][Math.floor(r() * 5)], ids: [Math.floor(r() * 120) - 5, 3], who: Math.floor(r() * 6) - 1, on: Math.floor(r() * 6) - 1 }; const b = JSON.stringify([g.pile, g.turn]); if (!E.act(g, m)) ok(b === JSON.stringify([g.pile, g.turn]), 'отказ изменил стол') ; if (g.over) break }
    const me = g.turn, m = E.think(E.view(g, me), g.br), was = g.pend, to = E.next(g, me), ev = E.act(g, m); ok(ev, 'бот сделал запрещённый ход ' + JSON.stringify(m));
    const d = ev.find(e => e.t === 'drop'), pl = d && E.PLUS[E.DECK[d.ids[0]].k]; if (pl) { const h = E.plus(g, ev, d); ok(h.who === to && h.n === was + pl, 'плюс: кому и сколько ' + JSON.stringify([h, to, was + pl])); plus[g.over ? 'last' : 'mid']++; if (g.over && was) plus.stack++ }
    if (g.over) break;
    const p = g.players[me]; if (p.open) { if (E.says(p, g.br)) E.shout(g, me); else { const q = g.players.find(q => q.i !== me && E.sees(q, g.br)); if (q) { E.snitch(g, q.i, me); caught++ } } }
  }
  const R = g.result, P = R.pts; ok(Math.abs(R.share.reduce((a, b) => a + b, 0)) < 1e-9, 'сколько выиграли, столько проиграли'); ok(R.x >= 1 && R.x <= cap, 'предел'); ok(R.time ? g.players.every(p => p.hand.length) : !g.players[R.out].hand.length, 'кто вышел');
  if (pairs) { ok(R.share[0] === R.share[2] && R.share[1] === R.share[3] && (!R.time || P[0] + P[2] === P[1] + P[3] || (R.share[0] > 0) === (P[0] + P[2] < P[1] + P[3])), 'счёт пар'); if (!R.time) ok(R.share[R.out] === 1, 'пара вышедшего победила') }
  else { ok(R.time || R.order[0] === R.out, 'первый — кто сбросил всё'); for (let i = R.time ? 1 : 2; i < 4; i++) ok(P[R.order[i - 1]] <= P[R.order[i]] && R.share[R.order[i - 1]] >= R.share[R.order[i]], 'меньше очков, выше место') }
  return { g, n, R, caught };
}
const same = () => { const a = play(42, [1, 2, 3, 2], 8), b = play(42, [1, 2, 3, 2], 8); ok(JSON.stringify(a.R) === JSON.stringify(b.R) && a.n === b.n, 'одно зерно, разные партии') }; same();
for (let i = 0; i < N / 4; i++) { play(i, [1, 2, 3, 2], 8, true); play(i, [2, 2, 2, 2], 8, true, true); play(i, [1, 2, 3, 2], 8, false, false, 20 + i % 15); play(i, [2, 1, 2, 3], 8, false, true, 20 + i % 15) }
for (const [nm, lv] of [['равные', [2, 2, 2, 2]], ['сильный против обычных', [3, 2, 2, 2]], ['слабый против обычных', [1, 2, 2, 2]]]) {
  const X = {}, w = [0, 0, 0, 0]; let t = 0, c = 0; const len = [];
  for (let i = 0; i < N; i++) { const q = play(1e6 + i, lv, 8); X[q.R.x] = (X[q.R.x] || 0) + 1; w[q.R.winner]++; t += q.n; c += q.caught; len.push(q.n) } len.sort((a, b) => a - b);
  console.log(nm, '| ходов в среднем', (t / N).toFixed(1), 'от', len[N * .1 | 0], 'до', len[N * .9 | 0], '| побед первого', (w[0] / N * 100).toFixed(0) + '%', '| множители', Object.entries(X).map(([k, v]) => 'x' + k + ' ' + (v / N * 100).toFixed(1) + '%').join(', '), '| поймали', (c / N).toFixed(2));
}
ok(plus.last && plus.stack, 'плюс последней картой не встретился'); console.log('плюсов по ходу', plus.mid, '| последней картой', plus.last, '| из них поверх других', plus.stack); console.log('правила в порядке');
