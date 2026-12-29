// node bamo/tests/check-engine.js [партий] — правила на случайных партиях ботов + цифры для экономики
'use strict';
const E = require('../engine.js'), N = +process.argv[2] || 3000, ok = (c, m) => { if (!c) { console.error('ОШИБКА', m); process.exit(1) } };
function play(seed, lv, cap, mess) {
  const g = E.create({ seed, cap, players: lv.map((l, i) => ({ name: 'p' + i, bot: true, level: l })) }), r = E.rng(seed + 7); let n = 0, caught = 0;
  while (!g.over) {
    ok(++n < 2000, 'партия не кончается ' + seed);
    const ids = [].concat(g.deck, g.pile, ...g.players.map(p => p.hand)); ok(ids.length === E.DECK.length && new Set(ids).size === ids.length, 'карты потерялись ' + seed);
    if (mess && r() < .3) { const m = { a: ['drop', 'keep', 'shout', 'snitch', 'draw2'][Math.floor(r() * 5)], ids: [Math.floor(r() * 120) - 5, 3], who: Math.floor(r() * 6) - 1, on: Math.floor(r() * 6) - 1 }; const b = JSON.stringify([g.pile, g.turn]); if (!E.act(g, m)) ok(b === JSON.stringify([g.pile, g.turn]), 'отказ изменил стол') ; if (g.over) break }
    const me = g.turn, m = E.think(E.view(g, me), g.br); ok(E.act(g, m), 'бот сделал запрещённый ход ' + JSON.stringify(m)); if (g.over) break;
    const p = g.players[me]; if (p.open) { if (E.says(p, g.br)) E.shout(g, me); else { const q = g.players.find(q => q.i !== me && E.sees(q, g.br)); if (q) { E.snitch(g, q.i, me); caught++ } } }
  }
  const R = g.result; ok(Math.abs(R.share.reduce((a, b) => a + b, 0) - 3) < 1e-9, 'доли'); ok(R.share[R.winner] === 0 && !g.players[R.winner].hand.length, 'победитель'); ok(R.x >= 1 && R.x <= cap, 'предел');
  return { g, n, R, caught };
}
const same = () => { const a = play(42, [1, 2, 3, 2], 64), b = play(42, [1, 2, 3, 2], 64); ok(JSON.stringify(a.R) === JSON.stringify(b.R) && a.n === b.n, 'одно зерно, разные партии') }; same();
for (let i = 0; i < N / 4; i++) play(i, [1, 2, 3, 2], 16, true);
for (const [nm, lv] of [['равные', [2, 2, 2, 2]], ['сильный против обычных', [3, 2, 2, 2]], ['слабый против обычных', [1, 2, 2, 2]]]) {
  const X = {}, w = [0, 0, 0, 0]; let t = 0, c = 0; const len = [];
  for (let i = 0; i < N; i++) { const q = play(1e6 + i, lv, 64); X[q.R.x] = (X[q.R.x] || 0) + 1; w[q.R.winner]++; t += q.n; c += q.caught; len.push(q.n) } len.sort((a, b) => a - b);
  console.log(nm, '| ходов в среднем', (t / N).toFixed(1), 'от', len[N * .1 | 0], 'до', len[N * .9 | 0], '| побед первого', (w[0] / N * 100).toFixed(0) + '%', '| множители', Object.entries(X).map(([k, v]) => 'x' + k + ' ' + (v / N * 100).toFixed(1) + '%').join(', '), '| поймали', (c / N).toFixed(2));
}
console.log('правила в порядке');
