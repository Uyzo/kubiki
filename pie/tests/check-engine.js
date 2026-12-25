// Проверка правил и ботов: node pie/tests/check-engine.js [партий]
'use strict';
const E = require('../engine.js'), assert = require('assert'), N = +process.argv[2] || 20000;
function play(seed, levels, human) {
  const g = E.create({ seed, players: levels.map((l, i) => ({ name: 'P' + i, bot: true, level: l })) });
  const s = { moves: 0, rounds: 0, calls: 0, lies: 0, press: 0, serves: 0, clean: 0, sp: 0, fake: 0 }; let sec = 0;
  while (!g.over) {
    const a = E.actor(g), v = E.view(g, a);
    assert(!JSON.stringify(v).includes('"pie"'), 'бот видит кнопку с пирогом');
    const m = human && human[a] ? human[a](v, g.br) : E.think(v, g.br), ev = E.act(g, m);
    assert(ev, 'недопустимый ход ' + JSON.stringify(m) + JSON.stringify(v)); assert(++s.moves < 2000, 'партия не кончается');
    for (const e of ev) { if (e.t === 'call') { s.calls++; s.lies += e.lie; sec += 4 } else if (e.t === 'serve') { s.serves++; sec += 1.6 } else if (e.t === 'safe' || e.t === 'splat') { s.press++; sec += 2.2 } else if (e.t === 'clean') { s.clean++; sec += 2 } else if (e.t === 'deal') { s.rounds++; sec += 1.2 } else sec += 1.2, s.sp++ }
    const cards = g.players.reduce((n, p) => n + p.hand.length, 0); assert(cards <= 20);
    for (const p of g.players) if (!p.out) assert(!p.pressed[p.pie], 'живой, а пирог уже нажат');
  }
  assert.strictEqual(new Set(g.outs).size, levels.length); s.sec = sec; s.winner = g.outs[g.outs.length - 1]; return s;
}
function series(name, levels, human) {
  const t = {}, w = levels.map(() => 0), secs = [];
  for (let i = 0; i < N; i++) { const s = play(i * 7919 + 1, levels, human); w[s.winner]++; secs.push(s.sec); for (const k in s) t[k] = (t[k] || 0) + s[k] }
  secs.sort((a, b) => a - b);
  console.log(name, '| побед %', w.map(x => (100 * x / N).toFixed(1)).join(' / '), '| раундов', (t.rounds / N).toFixed(1), '| обвинений', (t.calls / N).toFixed(1), 'верных', (100 * t.lies / t.calls).toFixed(0) + '%', '| чистых тарелок', (t.clean / N).toFixed(2), '| особых', (t.sp / N).toFixed(1), '| сек: медиана', secs[N >> 1].toFixed(0), '90%', secs[Math.floor(N * .9)].toFixed(0));
  return w.map(x => x / N);
}
series('равные 2   ', [2, 2, 2, 2]);
const mix = series('1,2,3,2    ', [1, 2, 3, 2]); assert(mix[0] < mix[2], 'сильный бот должен побеждать чаще слабого');
const one = series('3 против 1 ', [3, 1, 1, 1]), hard = series('1 против 3 ', [1, 3, 3, 3]); assert(one[0] > .27 && hard[0] < .24);
// крайние стили не должны ломать игру: всегда обвиняет, никогда не обвиняет, всегда честен
const always = v => v.free.length ? { a: 'press', b: v.free[0] } : v.legal.call ? { a: 'call' } : { a: 'serve', idx: [0] };
const never = (v, r) => { if (v.legal.believe) return { a: 'believe' }; const x = E.think(Object.assign({}, v, { legal: Object.assign({}, v.legal, { call: false }) }), r); return x };
const greedy = (v, r) => v.free.length || (v.legal.call && !v.legal.serve) ? E.think(v, r) : { a: 'serve', idx: v.hand.map((_, i) => i).slice(0, 3) };
for (const [n, f] of [['всегда «Lie!»', always], ['всегда верит ', never], ['врёт тройками', greedy]]) { const w = series(n, [2, 2, 2, 2], { 0: f }); assert(w[0] < .30, n + ' не должен быть выигрышным стилем') }
// одно зерно — одна и та же партия (ссылка-вызов)
assert.deepStrictEqual(play(42, [2, 2, 2, 2]), play(42, [2, 2, 2, 2]));
console.log('правила в порядке');
