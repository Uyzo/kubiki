// node hot/tests/economy.js [игроков] [партий в день] — 30 дней кошелька обычного игрока. Поведение людей здесь допущение.
'use strict';
const E = require('../engine.js'), M = require('../meta.js'), N = +process.argv[2] || 300, G = +process.argv[3] || 12, LV = +process.argv[4] || 2, DAY = 864e5;
const acc = { zero: [], fall: 0, ads: 0, big: 0, n: 0, wal: { 1: [], 7: [], 30: [] }, half: 0, dbl: 0, x: {}, mw: [], ml: [] };
for (let u = 0; u < N; u++) {
  const r = E.rng(u * 31 + 5); let now = Date.UTC(2027, 0, 4, 9) , P = M.fresh(now), zero = 99, mw = 0, ml = 0; P.id = u;
  for (let d = 1; d <= 30; d++, now += DAY) {
    M.spin(P, now, r); M.gift(P, now); P.gift = 0; M.gift(P, now); const s0 = P.coins; if (r() < .4 && M.spins(P, now).ad) { M.spin(P, now, r); acc.ads++ }
    for (let k = 0; k < G; k++) {
      const ok = M.TABLES.filter(t => M.can(P, t)); let t = ok[ok.length - 1]; if (ok.length > 2 && r() < .25) t = ok[ok.length - 2]; if (!t.stake) zero = Math.min(zero, d);
      const cap = M.capFor(t, [P.coins]), g = E.create({ seed: (r() * 4294967296) >>> 0, cap, players: [{ level: LV, bot: true }].concat([0, 0, 0].map((_, i) => ({ bot: true, level: Math.max(1, Math.min(3, t.level + (i === 2 ? 1 : 0))) }))) });
      while (!g.over) { const me = g.turn; E.act(g, E.think(E.view(g, me), g.br)); const p = g.players[me]; if (!g.over && p.open) { if (E.says(p, g.br)) E.shout(g, me); else { const q = g.players.find(q => q.i !== me && E.sees(q, g.br)); if (q) E.snitch(g, q.i, me) } } }
      const b = P.coins, s = M.settle(P, t, g.result, 0, now); if (s.gain < -b / 2 - 1) throw new Error('потерял больше половины'); acc.n++; acc.x[s.x] = (acc.x[s.x] || 0) + 1; mw = Math.max(mw, s.gain); ml = Math.min(ml, s.gain);
      if (s.fell) { acc.fall++; if (r() < .5 && M.adCoins(P, t, now)) acc.ads++ }
    }
    if (P.coins <= s0 / 2) acc.half++; if (P.coins >= s0 * 2) acc.dbl++; if (acc.wal[d]) acc.wal[d].push(P.coins); M.roll(P, now);
  }
  acc.zero.push(zero); acc.mw.push(mw); acc.ml.push(ml);
}
const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * p)], pc = x => (x * 100).toFixed(0) + '%';
console.log(`уровень ${LV}, партий в день ${G}: бесплатный стол понадобился: день ${pc(acc.zero.filter(z => z <= 1).length / N)} неделя ${pc(acc.zero.filter(z => z <= 7).length / N)} месяц ${pc(acc.zero.filter(z => z <= 30).length / N)}; спусков со стола в неделю ${(acc.fall / N / 30 * 7).toFixed(1)}; дней −50% ${pc(acc.half / N / 30)}, ×2 ${pc(acc.dbl / N / 30)}; рекламы в день ${(acc.ads / N / 30).toFixed(2)}`);
console.log('кошелёк 10/50/90%:', Object.entries(acc.wal).map(([d, a]) => `д${d} ${q(a, .1)}/${q(a, .5)}/${q(a, .9)}`).join('  '), '| макс. выигрыш и проигрыш, середина', q(acc.mw, .5), q(acc.ml, .5));
console.log('множители', Object.entries(acc.x).map(([k, v]) => `x${k} ${(v / acc.n * 100).toFixed(1)}%`).join(' '));
