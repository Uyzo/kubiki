// Bamo: правила и боты. Чистая логика без экрана: работает в браузере и в Node (tests/).
// 4 игрока, по 7 карт. Кладёшь карту той же масти или с той же цифрой. Первый без карт победил.
// Своё в этой игре:
//  • комбо: одинаковые цифры можно сбросить за один ход все сразу;
//  • жар: карта Heat, комбо от трёх карт и цепочка от трёх «плюсов» удваивают множитель стола, а от него зависит ставка;
//  • партия идёт до трёх минут: вышло время — места по очкам на руке, у кого меньше, тот выше;
//  • платят по местам (доли PAY): первые двое в плюсе, последние двое в минусе. В парах места считают по очкам пары.
(function (root) {
  'use strict';
  const SUITS = ['diamonds', 'hearts', 'clubs', 'spades'], TOP = 7, HAND = 7, PAY = [1, .5, -.5, -1], TIME = 180, CHAIN = 3, COMBO = 3;
  // вид карты k: n — цифра, ice — пропуск хода, turn — разворот, p2 — плюс два, mix — выбор масти, p3 — выбор масти и плюс три, heat — жар
  const PLUS = { p2: 2, p3: 3 }, WILD = { mix: 1, p3: 1, heat: 1 }, COST = { n: 0, ice: 10, turn: 10, p2: 10, mix: 20, p3: 20, heat: 20 };
  const DECK = [];
  for (let s = 0; s < 4; s++) { for (let n = 1; n <= TOP; n++) for (let q = 0; q < 2; q++) DECK.push({ s, k: 'n', n }); for (const k of ['ice', 'turn', 'p2']) for (let q = 0; q < 2; q++) DECK.push({ s, k, n: 0 }) }
  for (const [k, q] of [['mix', 4], ['p3', 3], ['heat', 2]]) for (let i = 0; i < q; i++) DECK.push({ s: -1, k, n: 0 });
  DECK.forEach((c, i) => { c.id = i; Object.freeze(c) });

  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
  }
  const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };

  function create(o) {
    const g = { seed: o.seed >>> 0, r: rng(o.seed), br: rng((o.seed ^ 0x9E3779B9) >>> 0), cap: o.cap || 8, pairs: !!o.pairs, x: 1, dir: 1, pend: 0, chain: 0, drawn: -1, over: false, moves: 0 };
    g.deck = shuffle(DECK.map(c => c.id), g.r); g.pile = [];
    g.players = o.players.map((p, i) => ({ i, name: p.name, bot: !!p.bot, level: p.level || 2, hand: [], open: false }));
    for (let n = 0; n < HAND; n++) for (const p of g.players) p.hand.push(g.deck.pop());
    const at = g.deck.map((id, i) => DECK[id].k === 'n' ? i : -1).filter(i => i >= 0).pop(); // первая карта всегда цифра
    g.pile.push(g.deck.splice(at, 1)[0]); g.suit = DECK[g.pile[0]].s; g.turn = Math.floor(g.r() * g.players.length); return g;
  }
  const card = id => DECK[id], top = g => DECK[g.pile[g.pile.length - 1]];
  const next = (g, i, n = 1) => { const m = g.players.length; return (((i + g.dir * n) % m) + m) % m };
  function fits(g, id) {
    const c = DECK[id], t = top(g);
    if (g.pend) return !!PLUS[c.k]; // под «плюсами» можно только добавить свой «плюс»
    if (WILD[c.k]) return true;
    return c.s === g.suit || (c.k === t.k && (c.k !== 'n' || c.n === t.n));
  }
  // что можно сейчас: ids карт, взять из колоды, оставить взятую
  function legal(g) {
    if (g.over) return { play: [], draw: false, pass: false }; const p = g.players[g.turn];
    return { play: (g.drawn >= 0 ? [g.drawn] : p.hand).filter(id => fits(g, id)), draw: g.drawn < 0, pass: g.drawn >= 0 };
  }
  // с какими ещё картами можно сбросить эту за один ход
  const mates = (g, id) => { const c = DECK[id]; return c.k !== 'n' || g.pend || g.drawn >= 0 ? [] : g.players[g.turn].hand.filter(x => x !== id && DECK[x].k === 'n' && DECK[x].n === c.n) };
  function take(g, i, n) {
    const got = [];
    while (n-- > 0) {
      if (!g.deck.length) { if (g.pile.length < 2) break; const t = g.pile.pop(); g.deck = shuffle(g.pile, g.r); g.pile = [t] }
      const id = g.deck.pop(); g.players[i].hand.push(id); got.push(id);
    }
    if (g.players[i].hand.length > 1) g.players[i].open = false; return got;
  }
  function heat(g, why, ev) { const was = g.x; if (g.x * 2 <= g.cap) g.x *= 2; ev.push({ t: 'heat', why, x: g.x, up: g.x > was }) }
  function pass(g, n, ev) { for (const q of g.players) if (q.i !== g.turn) q.open = false; g.drawn = -1; g.turn = next(g, g.turn, n); ev.push({ t: 'turn', who: g.turn }) }

  // сбросить карты ids (первая должна подходить, остальные с той же цифрой); suit — выбранная масть для mix и p3
  function drop(g, ids, suit) {
    if (g.over || !Array.isArray(ids) || !ids.length || new Set(ids).size !== ids.length) return null;
    const p = g.players[g.turn], c = DECK[ids[0]]; if (!c || !legal(g).play.includes(ids[0])) return null;
    if (ids.length > 1) { const m = mates(g, ids[0]); if (!ids.slice(1).every(x => m.includes(x))) return null }
    if ((c.k === 'mix' || c.k === 'p3') && !(suit >= 0 && suit < 4)) return null;
    const last = DECK[ids[ids.length - 1]], ev = [], me = g.turn; g.moves++;
    p.hand = p.hand.filter(x => !ids.includes(x)); g.pile.push(...ids);
    if (c.k === 'mix' || c.k === 'p3') g.suit = suit | 0; else if (c.k !== 'heat') g.suit = last.s;
    ev.push({ t: 'drop', who: me, ids: ids.slice(), suit: g.suit, left: p.hand.length });
    if (c.k === 'heat') heat(g, 'card', ev);
    if (ids.length >= COMBO) heat(g, 'combo', ev);
    if (PLUS[c.k]) { g.pend += PLUS[c.k]; g.chain++; if (g.chain === CHAIN) heat(g, 'chain', ev) }
    if (!p.hand.length) return finish(g, me, ev);
    p.open = p.hand.length === 1;
    if (c.k === 'turn') { g.dir = -g.dir; ev.push({ t: 'dir', dir: g.dir }) }
    if (c.k === 'ice') ev.push({ t: 'ice', who: next(g, me) });
    const keep = p.open; pass(g, c.k === 'ice' ? 2 : 1, ev); p.open = keep; return ev;
  }
  function draw(g) {
    if (!legal(g).draw) return null; const me = g.turn, ev = []; g.moves++;
    if (g.pend) { const n = g.pend; g.pend = 0; g.chain = 0; ev.push({ t: 'draw', who: me, ids: take(g, me, n), why: 'plus' }); pass(g, 1, ev); return ev }
    const got = take(g, me, 1); ev.push({ t: 'draw', who: me, ids: got, why: 'turn' });
    if (got.length && fits(g, got[0])) { g.drawn = got[0]; return ev }
    pass(g, 1, ev); return ev;
  }
  function keep(g) { if (!legal(g).pass) return null; const ev = []; pass(g, 1, ev); return ev }
  // осталась одна карта: крикнуть LAST! надо до конца хода следующего, иначе любой может поймать (+2 карты)
  function shout(g, i) { const p = g.players[i]; if (g.over || !p || !p.open) return null; p.open = false; return [{ t: 'shout', who: i }] }
  function snitch(g, by, on) { const p = g.players[on]; if (g.over || by === on || mate(g, by) === on || !p || !p.open) return null; p.open = false; return [{ t: 'caught', who: on, by }, { t: 'draw', who: on, ids: take(g, on, 2), why: 'caught' }] }

  const points = p => p.hand.reduce((s, id) => s + (DECK[id].k === 'n' ? DECK[id].n : COST[DECK[id].k]), 0);
  const mate = (g, i) => g.pairs ? (i + 2) % 4 : -1, side = (g, i) => g.pairs ? i % 2 : i;
  function finish(g, w, ev) {
    if (g.pend) { const v = next(g, w); ev.push({ t: 'draw', who: v, ids: take(g, v, g.pend), why: 'plus' }); g.pend = 0 }
    return rank(g, w, ev);
  }
  // вышло время: места по очкам, при равных — у кого меньше карт
  function stop(g) { return g.over ? null : rank(g, -1, []) }
  function rank(g, w, ev) {
    g.over = true; const n = g.players.length, pts = g.players.map(points), hold = g.players.map(p => p.hand.length), share = Array(n).fill(0), place = Array(n).fill(0); let order;
    if (g.pairs) { // победила пара того, кто сбросил всё, или пара с меньшей суммой
      const A = pts[0] + pts[2], B = pts[1] + pts[3], a = hold[0] + hold[2], b = hold[1] + hold[3], d = w >= 0 ? (w % 2 ? 1 : -1) : A - B || a - b;
      for (let i = 0; i < n; i++) { const up = d === 0 ? 0 : (d < 0) === (i % 2 === 0) ? 1 : -1; share[i] = up; place[i] = up < 0 ? 1 : 0 }
      order = [0, 1, 2, 3].sort((x, y) => place[x] - place[y] || (y === w) - (x === w) || x - y);
    } else {
      const cmp = (x, y) => (y === w) - (x === w) || pts[x] - pts[y] || hold[x] - hold[y]; order = g.players.map(p => p.i).sort((x, y) => cmp(x, y) || x - y);
      for (let i = 0; i < n;) { let j = i, q = 0; while (j < n && !cmp(order[i], order[j])) q += PAY[j++]; for (let k = i; k < j; k++) { share[order[k]] = q / (j - i); place[order[k]] = i } i = j } // равные делят поровну
    }
    g.result = { winner: order[0], out: w, time: w < 0, order, place, share, pts, x: g.x, pairs: g.pairs }; ev.push(Object.assign({ t: 'over' }, g.result)); return ev;
  }
  // кому летит «плюс» из события drop и сколько карт набежало. Последней картой партия кончается сразу: хода нет, есть только взятие
  function plus(g, ev, e) { const a = ev.slice(ev.indexOf(e) + 1), d = a.find(x => x.t === 'draw' && x.why === 'plus'), t = d || a.find(x => x.t === 'turn'); return { who: t ? t.who : null, n: d ? d.ids.length : g.pend || PLUS[DECK[e.ids[0]].k] } }
  function act(g, m) { return m.a === 'drop' ? drop(g, m.ids, m.suit) : m.a === 'draw' ? draw(g) : m.a === 'keep' ? keep(g) : m.a === 'shout' ? shout(g, m.who) : m.a === 'snitch' ? snitch(g, m.who, m.on) : m.a === 'stop' ? stop(g) : null }

  // ---- боты. Видят только то же, что человек на их месте
  function view(g, me) {
    const p = g.players[me], mine = g.turn === me;
    return { me, mate: mate(g, me), level: p.level, hand: p.hand.slice(), suit: g.suit, pend: g.pend, chain: g.chain, x: g.x, cap: g.cap, legal: mine ? legal(g) : { play: [] }, mates: mine ? Object.fromEntries(legal(g).play.map(id => [id, mates(g, id)])) : {},
      cards: g.players.map(q => q.hand.length), next: next(g, me), after: next(g, me, 2) };
  }
  function best(hand) { const n = [0, 0, 0, 0]; for (const id of hand) { const c = DECK[id]; if (c.s >= 0) n[c.s] += 1 + (c.k !== 'n' ? .3 : 0) } return { n, s: n.indexOf(Math.max(...n)) } }
  function think(v, r) {
    const L = v.legal, noise = [0, 6, 2.6, .4][v.level], N = v.cards[v.next], mine = v.hand.length, foe = i => i !== v.me && i !== v.mate, low = Math.min(...v.cards.filter((_, i) => foe(i))), pal = v.next === v.mate; let top = null; // pal — следующим ходит мой напарник
    const put = (m, s) => { s += (r() - .5) * 2 * noise; if (!top || s > top.s) top = { m, s } };
    for (const id of L.play) {
      const c = DECK[id], sets = [[id]], M = v.mates[id] || [];
      if (M.length && !(v.level === 1 && r() < .55)) { for (const z of M) sets.push([id].concat(M.filter(q => q !== z), z)) } // разные последние карты — разные масти на столе
      for (const ids of sets) {
        const rest = v.hand.filter(x => !ids.includes(x)), b = best(rest); let s = ids.length * 3, suit;
        if (!rest.length) s += 100;
        if (c.k === 'mix' || c.k === 'p3') { suit = b.s; s += -2.5 + (rest.length <= 2 ? 3 : 0) } else if (c.k !== 'heat') s += b.n[DECK[ids[ids.length - 1]].s] * .7 - c.n * -.05;
        else s += v.x >= v.cap ? 1 : mine <= low ? 2.5 - (mine - 1) * .4 : -4 - (mine - low); // жар поднимают, когда сами впереди
        if (ids.length >= 3 && v.x < v.cap && mine - ids.length > low + 1) s -= 1.5;
        if (PLUS[c.k]) s += pal ? (v.pend ? 0 : -4) : N <= 2 ? 5 : 1; if (c.k === 'ice') s += pal ? -2 : N <= 2 ? 4 : .8; if (c.k === 'turn') s += N < v.cards[(v.me * 2 - v.next + 8) % 4] ? 2 : .3;
        put({ a: 'drop', ids, suit }, s);
      }
    }
    if (!top) return L.draw ? { a: 'draw' } : { a: 'keep' };
    return top.m;
  }
  // крикнет ли бот вовремя и поймает ли чужое молчание
  const says = (p, r) => r() < [0, .72, .9, .97][p.level], sees = (p, r) => r() < [0, .15, .4, .7][p.level];

  const E = { SUITS, DECK, PLUS, WILD, PAY, TIME, CHAIN, COMBO, HAND, create, card, top, next, fits, legal, mates, act, drop, plus, draw, keep, shout, snitch, stop, mate, side, view, think, says, sees, points, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.HOT = E;
})(typeof window !== 'undefined' ? window : globalThis);
