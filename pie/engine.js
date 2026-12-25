// Pie or Lie: правила и боты. Чистая логика без экрана: работает в браузере и в Node (tests/).
// Партия: 4 игрока. На раунд объявлена начинка («заказ»). По очереди подают 1–3 карты рубашкой вверх
// и говорят, что все они нужной начинки. Следующий верит и подаёт сам или кричит «Lie!».
// Поймали: жмёшь столько кнопок пирогомёта, сколько подложил чужих карт. Зря обвинил: жмёшь одну.
// У каждого свои шесть кнопок, под одной пирог. Кому прилетело, тот вышел. Последний чистый победил.
// С 4-го раунда печь горячая: любое наказание на одну кнопку больше.
// Свой поворот: кто сбросил все карты и ему поверили, получает «чистую тарелку» — одна нажатая кнопка снова безопасна и закрыта.
(function (root) {
  'use strict';
  const FILL = ['cherry', 'lemon', 'berry'];
  // колода 29 карт: 3 начинки по 7, 3 золотых (подходят под любой заказ), 2 «Разворота», 2 «Подгляда», 1 «Новый заказ»
  const DECK = [].concat(...FILL.map(f => Array(7).fill(f)), Array(3).fill('gold'), Array(2).fill('flip'), Array(2).fill('peek'), ['swap']);
  const SPECIAL = { flip: 1, peek: 1, swap: 1 }, HAND = 5, BUTTONS = 6, HOT = 4; // с 4-го раунда печь горячая: каждое наказание на одну кнопку больше

  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
  }
  const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const good = (c, order) => c === order || c === 'gold';

  function create(opts) {
    // раздача и кнопки идут от одного зерна, решения ботов — от другого: по ссылке-вызову у друга те же карты
    const g = { seed: opts.seed >>> 0, r: rng(opts.seed), br: rng((opts.seed ^ 0x9E3779B9) >>> 0), dir: 1, round: 0, over: false, outs: [], phase: 'turn', last: null, stats: {} };
    g.players = opts.players.map((p, i) => ({ i, name: p.name, bot: !!p.bot, level: p.level || 1, hand: [], pressed: Array(BUTTONS).fill(false), pie: Math.floor(g.r() * BUTTONS), out: false, seenLies: 0, seenCalls: 0 }));
    g.turn = Math.floor(g.r() * g.players.length);
    deal(g); return g;
  }
  const alive = g => g.players.filter(p => !p.out);
  function step(g, from) { let i = from; const n = g.players.length; do { i = (i + g.dir + n) % n } while (g.players[i].out); return i }
  function deal(g) {
    const d = shuffle(DECK.slice(), g.r); g.round++; g.last = null; g.phase = 'turn'; g.hot = g.round >= HOT;
    g.order = FILL[Math.floor(g.r() * 3)];
    for (const p of g.players) p.hand = p.out ? [] : d.splice(0, HAND);
    if (g.players[g.turn].out) g.turn = step(g, g.turn);
    return { t: 'deal', order: g.order, turn: g.turn, round: g.round, hot: g.hot };
  }

  // что сейчас можно: serve, call, believe, special
  function legal(g) {
    const L = { serve: false, call: false, believe: false, special: [] };
    if (g.over || g.phase === 'press') return L;
    const p = g.players[g.turn], own = g.last && g.last.by === g.turn;
    L.call = !!g.last && !own;
    if (g.phase === 'decide') L.believe = true; else L.serve = p.hand.length > 0;
    p.hand.forEach((c, i) => {
      // особую нельзя сыграть последней картой: иначе рука кончится без подачи
      if (c === 'peek' && g.last && !own && !g.last.peeked && (p.hand.length > 1 || g.phase === 'decide')) L.special.push(i);
      if (g.phase === 'turn' && p.hand.length > 1 && (c === 'swap' || (c === 'flip' && g.last))) L.special.push(i);
    });
    return L;
  }
  function serve(g, idx) {
    const L = legal(g), p = g.players[g.turn];
    idx = [...new Set(idx)].filter(i => i >= 0 && i < p.hand.length);
    if (!L.serve || idx.length < 1 || idx.length > 3) return null;
    const cards = idx.map(i => p.hand[i]); p.hand = p.hand.filter((_, i) => !idx.includes(i));
    g.last = { by: p.i, cards, order: g.order, n: cards.length, had: p.hand.length + cards.length, peeked: false };
    const e = { t: 'serve', who: p.i, n: cards.length, order: g.order, left: p.hand.length };
    g.phase = p.hand.length ? 'turn' : 'decide'; g.turn = step(g, p.i); return [e];
  }
  function special(g, i, arg) {
    const L = legal(g), p = g.players[g.turn], c = p.hand[i];
    if (!L.special.includes(i)) return null;
    p.hand.splice(i, 1);
    if (c === 'peek') { g.last.peeked = true; p.knows = { r: g.round, by: g.last.by, cards: g.last.cards.slice(), order: g.last.order }; return [{ t: 'peek', who: p.i, by: g.last.by, cards: g.last.cards.slice() }] }
    if (c === 'swap') { const o = FILL.includes(arg) && arg !== g.order ? arg : FILL.filter(f => f !== g.order)[Math.floor(g.r() * 2)]; g.order = o; return [{ t: 'swap', who: p.i, order: o }] }
    g.dir = -g.dir; g.turn = step(g, p.i); return [{ t: 'flip', who: p.i, turn: g.turn }];
  }
  function call(g) {
    if (!legal(g).call) return null;
    const by = g.turn, l = g.last, fakes = l.cards.filter(c => !good(c, l.order)).length, lie = fakes > 0;
    g.players[l.by].seenCalls++; if (lie) g.players[l.by].seenLies++;
    g.phase = 'press'; const n = (lie ? fakes : 1) + (g.hot ? 1 : 0), who = lie ? l.by : by;
    g.press = { who, left: Math.min(n, g.players[who].pressed.filter(x => !x).length), from: lie ? by : l.by, lie };
    return [{ t: 'call', who: by, on: l.by, cards: l.cards.slice(), order: l.order, lie, fakes, press: g.press.who, n: g.press.left }];
  }
  function believe(g) {
    if (!legal(g).believe) return null;
    const p = g.players[g.last.by], shut = p.pressed.map((x, i) => x ? i : -1).filter(i => i >= 0);
    let fixed = -1; if (shut.length) { fixed = shut[Math.floor(g.r() * shut.length)]; p.pressed[fixed] = false }
    const ev = [{ t: 'clean', who: p.i, by: g.turn, fixed, truth: g.last.cards.every(c => good(c, g.last.order)) }];
    g.turn = p.i; ev.push(deal(g)); return ev;
  }
  // нажать кнопку пирогомёта: под одной из шести пирог
  function press(g, b) {
    if (g.phase !== 'press') return null;
    const p = g.players[g.press.who]; if (p.pressed[b]) return null;
    const from = g.press.from;
    if (b === p.pie) {
      p.out = true; p.hand = []; g.outs.push(p.i); const ev = [{ t: 'splat', who: p.i, b, from }];
      if (alive(g).length === 1) { const w = alive(g)[0]; g.outs.push(w.i); g.over = true; g.phase = 'over'; ev.push({ t: 'over', winner: w.i, places: g.outs.slice().reverse() }) }
      else { g.turn = step(g, p.i); ev.push(deal(g)) }
      return ev;
    }
    p.pressed[b] = true; g.press.left--;
    const ev = [{ t: 'safe', who: p.i, b, left: g.press.left }];
    if (g.press.left <= 0) { g.turn = p.i; ev.push(deal(g)) }
    return ev;
  }
  const risk = p => 1 / p.pressed.filter(x => !x).length;

  // ---- боты. Бот видит только то же, что человек на его месте: view() не отдаёт чужие карты и кнопку с пирогом.
  function view(g, me) {
    const p = g.players[me];
    return { me, hand: p.hand.slice(), order: g.order, phase: g.phase, legal: legal(g), level: p.level, myRisk: risk(p),
      last: g.last && { by: g.last.by, n: g.last.n, order: g.last.order, had: g.last.had },
      knows: p.knows && p.knows.r === g.round && g.last && p.knows.by === g.last.by && g.last.peeked ? p.knows.cards : null,
      others: g.players.map(q => ({ i: q.i, out: q.out, cards: q.hand.length, risk: q.out ? 0 : risk(q), lies: q.seenLies, calls: q.seenCalls })),
      free: g.phase === 'press' && g.press.who === me ? p.pressed.map((x, i) => x ? -1 : i).filter(i => i >= 0) : [] };
  }
  const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r };
  // вероятность, что в руке из h карт хотя бы n подходящих, если в невидимых мне U картах их K
  function atLeast(U, K, h, n) { let s = 0; for (let k = n; k <= Math.min(h, K); k++) s += C(K, k) * C(U - K, h - k); return s / C(U, h) }
  function lieChance(v) {
    const l = v.last; if (v.knows) return v.knows.some(c => !good(c, l.order)) ? 1 : 0;
    const mine = v.hand.filter(c => good(c, l.order)).length, U = DECK.length - v.hand.length, K = 10 - mine;
    const has = atLeast(U, K, l.had, l.n), bluff = [0, .75, .28, .12][l.n]; // как часто врут именно столькими картами
    let p = 1 - has * .8 / (has * .8 + (1 - has) * bluff + has * .12);
    if (v.level >= 3) { const q = v.others[l.by]; p += ((q.lies + 1) / (q.calls + 2) - .5) * .25 } // сильный бот запоминает, кто часто врёт
    return Math.max(.02, Math.min(.98, p));
  }
  function think(v, r) {
    if (v.free.length) return { a: 'press', b: v.free[Math.floor(r() * v.free.length)] };
    const L = v.legal, noise = [0, .24, .13, .05][v.level], G = [], B = [], S = {};
    v.hand.forEach((c, i) => { if (good(c, v.order)) G.push(i); else B.push(i); if (L.special.includes(i)) S[c] = i });
    // золотые бережём: сначала отдаём обычные
    G.sort((a, b) => (v.hand[a] === 'gold') - (v.hand[b] === 'gold')); B.sort((a, b) => !!SPECIAL[v.hand[a]] - !!SPECIAL[v.hand[b]]);
    if (L.call) {
      let p = lieChance(v); const his = v.others[v.last.by].risk;
      if (S.peek != null && !v.knows && p > .3 && p < .75 && v.level > 1) return { a: 'special', i: S.peek };
      p += (r() - .5) * 2 * noise;
      // чем опаснее моя кнопка и чем больше у меня честных карт, тем уверенней надо быть
      let need = .45 + (v.myRisk - his) * .35 + (G.length ? .06 : -.07); if (L.believe) need -= .06;
      if (v.level === 1) need += .04;
      if (p > need) return { a: 'call' };
      if (L.believe) return { a: 'believe' };
    }
    if (!G.length && v.level > 1) {
      if (S.swap != null) { const cnt = {}; v.hand.forEach(c => cnt[c] = (cnt[c] || 0) + 1); const best = FILL.filter(f => f !== v.order).sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0))[0]; if (cnt[best]) return { a: 'special', i: S.swap, arg: best } }
      if (S.flip != null && r() < .8) return { a: 'special', i: S.flip };
    }
    if (G.length) {
      let k = 1 + (G.length > 1 && r() < .5 ? 1 : 0) + (G.length > 2 && r() < .3 ? 1 : 0); const pick = G.slice(0, k);
      const cheeky = [0, .3, .2, .16][v.level]; // подмешать чужую карту к честным
      if (pick.length < 3 && B.length && r() < cheeky * (1 - v.myRisk)) pick.push(B[0]);
      return { a: 'serve', idx: pick };
    }
    const two = B.length > 1 && r() < (v.level === 1 ? .25 : .18) * (1 - v.myRisk);
    return { a: 'serve', idx: B.slice(0, two ? 2 : 1) };
  }
  function act(g, m) { return m.a === 'serve' ? serve(g, m.idx) : m.a === 'call' ? call(g) : m.a === 'believe' ? believe(g) : m.a === 'special' ? special(g, m.i, m.arg) : press(g, m.b) }
  const actor = g => g.over ? -1 : g.phase === 'press' ? g.press.who : g.turn;

  const E = { HOT, FILL, DECK, SPECIAL, BUTTONS, create, legal, serve, special, call, believe, press, act, actor, view, think, lieChance, risk, good, rng, alive };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.PIE = E;
})(typeof window !== 'undefined' ? window : globalThis);
