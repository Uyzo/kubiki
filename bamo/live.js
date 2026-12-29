// Bamo: коллекция месяца, бонусы с картами, событие недели, сюрприз, товары. Чистая логика (tests/check-live.js).
// Случайные наборы карт за деньги и алмазы есть, поэтому: шансы показаны до покупки (правило Google Play), и для стран, где
// такие наборы запрещены, они выключаются с сервера (conf.packs). Карту на выбор можно взять всегда, там случая нет.
(function (root) {
  'use strict';
  const node = typeof require !== 'undefined' && typeof module !== 'undefined', M = root.META || (node && require('./meta.js')), K = root.DECKS || (node && require('./decks.js')), DAY = 864e5, HOUR = 36e5;

  // ---- коллекция: 60 тем по кругу, в каждой 10 колод по 8 карт. P.col[тема] — 80 счётчиков, клетка = колода × 8 + карта
  const FROM = [2027, 2]; // месяц первой коллекции (год, месяц с нуля), поправить перед выпуском; до него по кругу идут первые три
  const RARE = [0, 0, 0, 0, 1, 1, 2, 3], CH = [.72, .19, .06, .03], LIKE = [5, 10, 20, 40], PRICE = [20, 35, 60, 100], LIKES = 500, LUCK = .4; // редкость по номиналу, шансы, лайки за повтор, цена карты на выбор
  // награда за собранную колоду: с каждой следующей выше
  const BON = [{ coins: 300 }, { coins: 600 }, { coins: 1000, gems: 5 }, { coins: 1500, gems: 10 }, { coins: 2000, gems: 15 }, { coins: 3000, gems: 20 }, { coins: 4500, gems: 25 }, { coins: 6500, gems: 35 }, { coins: 9000, gems: 50 }, { coins: 15000, gems: 80 }], FULL = { gems: 100 };
  // шесть бонусов: сколько карт и сколько из них точно новые
  const BOX = [{ id: 'common', name: 'Common bonus', n: 1, sure: 0 }, { id: 'bronze', name: 'Bronze bonus', n: 2, sure: 0 }, { id: 'silver', name: 'Silver bonus', n: 3, sure: 0 }, { id: 'gold', name: 'Gold bonus', n: 4, sure: 1 }, { id: 'ruby', name: 'Ruby bonus', n: 6, sure: 1 }, { id: 'platinum', name: 'Platinum bonus', n: 8, sure: 2 }];
  // шанс бонуса за партию и какой он будет: чем выше множитель режима, тем чаще и богаче. Победа повышает шанс на треть
  const DROP = { warm: [.15, [82, 14, 3, 1, 0, 0]], spark: [.22, [68, 22, 7, 2, 1, 0]], flame: [.28, [56, 27, 11, 4, 1.5, .5]], blaze: [.35, [44, 30, 15, 7, 3, 1]], inferno: [.45, [30, 30, 20, 11, 6, 3]], titan: [.55, [20, 28, 22, 15, 10, 5]] }, WINUP = 4 / 3;
  const month = now => { const d = new Date(now); return (d.getFullYear() - FROM[0]) * 12 + d.getMonth() - FROM[1] }, monthEnd = now => { const d = new Date(now); return +new Date(d.getFullYear(), d.getMonth() + 1, 1) };
  const themeId = now => { const m = month(now); return K.TH[m < 0 ? ((m % 3) + 3) % 3 : m % 60].id };
  const got = (P, id) => (P.col = P.col || {})[id] || (P.col[id] = Array(80).fill(0));
  const count = (P, id) => got(P, id).filter(Boolean).length, deckN = (P, id, d) => got(P, id).slice(d * 8, d * 8 + 8).filter(Boolean).length;
  // одна карта. fresh — из тех, которых ещё нет (если такие остались)
  function deal(P, id, r, fresh) {
    const a = got(P, id); let x = r(), q = 0; while (q < 3 && (x -= CH[q]) >= 0) q++;
    const all = a.map((n, k) => k), miss = fresh ? all.filter(k => !a[k]) : []; let s = (miss.length ? miss : all).filter(k => RARE[k % 8] === q); if (!s.length) s = miss;
    const k = s[Math.floor(r() * s.length)], isNew = !a[k], like = isNew ? 0 : LIKE[RARE[k % 8]]; a[k]++; P.likes = (P.likes || 0) + like; return { id, d: k >> 3, i: k % 8, isNew, like };
  }
  const deals = (P, now, n, sure, r) => { r = r || Math.random; const id = themeId(now); return Array.from({ length: n }, (_, k) => deal(P, id, r, k < sure)) };
  // бонусы копятся в P.box, пока игрок их не откроет
  function box(P, t) { P.box = P.box || []; if (P.box.length < 60) P.box.push(t); return t }
  function open(P, now, r, k) { const b = P.box || []; if (!b.length) return null; const t = b.splice(k == null ? b.length - 1 : k, 1)[0], x = BOX[t]; return { t, cards: deals(P, now, x.n, x.sure, r) } }
  const tier = (tbl, r) => { const w = (DROP[tbl] || DROP.warm)[1]; let x = r() * 100, t = 0; while (t < 5 && (x -= w[t]) >= 0) t++; return t }, chance = (tbl, won) => Math.min(1, (DROP[tbl] || DROP.warm)[0] * (won ? WINUP : 1));
  // 500 лайков → 5 карт, каждая с шансом 40% из тех, которых не хватает
  function trade(P, now, r) { r = r || Math.random; if ((P.likes || 0) < LIKES) return null; P.likes -= LIKES; const id = themeId(now); return Array.from({ length: 5 }, () => deal(P, id, r, r() < LUCK)) }
  // взять недостающую карту самому: за право выбора (P.picks) или за алмазы
  function pick(P, id, k, by) { const a = got(P, id), c = PRICE[RARE[k % 8]]; if (a[k]) return false; if (by === 'gems') { if (P.gems < c) return false; P.gems -= c } else { if (!(P.picks > 0)) return false; P.picks-- } a[k] = 1; return true }
  const mask = (P, id) => (P.colr = P.colr || {})[id] || 0, claimed = (P, id, d) => mask(P, id) >> d & 1, claimedN = (P, id) => { let n = 0; for (let d = 0; d < 10; d++) n += claimed(P, id, d); return n };
  const full = (P, id, d) => d === 10 ? count(P, id) === 80 : deckN(P, id, d) === 8, nextBon = (P, id) => BON[Math.min(9, claimedN(P, id))];
  function claim(P, id, d) { // награда за колоду 0–9 или за всю коллекцию (10)
    if (!full(P, id, d) || claimed(P, id, d)) return null; const w = d === 10 ? FULL : nextBon(P, id); P.colr[id] = mask(P, id) | 1 << d; P.coins += w.coins || 0; P.gems += w.gems || 0; if (d === 10 && !P.own.includes('back:a_' + id)) P.own.push('back:a_' + id); return Object.assign({ back: d === 10 ? 'a_' + id : '' }, w);
  }
  const claims = (P, id) => Array.from({ length: 11 }, (_, d) => d).filter(d => full(P, id, d) && !claimed(P, id, d)).length;

  // ---- событие недели: восемь по кругу, новая неделя в понедельник, запускать руками не нужно
  const EVENTS = [
    { id: 'combo', name: 'Combo week', text: 'Drop two or more equal numbers in one move', goal: [9, 27, 55] },
    { id: 'heat', name: 'Heat week', text: 'Turn up the heat: Heat cards, combos of three, long pluses', goal: [4, 13, 27] },
    { id: 'win', name: 'Champion week', text: 'Win matches at any table', goal: [2, 6, 12] },
    { id: 'plus', name: 'Plus week', text: 'Send plus cards to the next player', goal: [9, 28, 55] },
    { id: 'games', name: 'Marathon week', text: 'Finish matches at any table', goal: [8, 22, 45] },
    { id: 'ice', name: 'Ice week', text: 'Freeze other players', goal: [6, 17, 34] },
    { id: 'two', name: 'Top two week', text: 'Finish first or second', goal: [4, 12, 23] },
    { id: 'turn', name: 'Reverse week', text: 'Turn the table around with Reverse', goal: [5, 15, 30] }
  ], PRIZE = [{ coins: 300 }, { gems: 10, box: 2, picks: 1 }, { coins: 1500, gems: 25, box: 3 }];
  const event = now => EVENTS[((M.week(now) % 8) + 8) % 8], evEnd = now => M.weekEnd(M.week(now));
  function ev(P, now) { const w = M.week(now); if (!P.ev || P.ev.w !== w) P.ev = { w, n: 0, got: 0 }; return P.ev }
  function evClaim(P, now, k, r) { const e = ev(P, now), E = event(now); if (e.n < E.goal[k] || e.got >> k & 1) return null; e.got |= 1 << k; const w = PRIZE[k]; P.coins += w.coins || 0; P.gems += w.gems || 0; if (w.box) box(P, w.box); P.picks = (P.picks || 0) + (w.picks || 0); return { coins: w.coins, gems: w.gems, box: w.box, picks: w.picks } }
  const evReady = (P, now) => { const e = ev(P, now), E = event(now); return E.goal.filter((g, k) => e.n >= g && !(e.got >> k & 1)).length };
  // что я сделал своим ходом: st копится за партию
  const tally = () => ({ combo: 0, heat: 0, plus: 0, ice: 0, turn: 0 });
  function note(st, evs, DECK) { for (const e of evs || []) { if (e.t === 'drop') { if (e.ids.length > 1) st.combo++; st.plus += e.ids.filter(i => DECK[i].k === 'p2' || DECK[i].k === 'p3').length } else if (e.t === 'heat' && e.up) st.heat++; else if (e.t === 'ice') st.ice++; else if (e.t === 'dir') st.turn++ } }

  // ---- сюрприз: открывается сам при случайном заходе на 2–4 часа. Время настоящее, между сюрпризами не меньше трёх суток
  const SUP = [
    { id: 'bonus', name: 'Hot hours', text: 'Three wins pay half as much again', left: 3 },
    { id: 'spin', name: 'Wheel party', text: 'Three extra free spins', left: 3 },
    { id: 'item', name: 'Card rain', text: 'Every finished match gives a card bonus, up to five', left: 5 },
    { id: 'cups', name: 'Double cups', text: 'Five matches bring twice as many cups', left: 5 }
  ], GAP = 72 * HOUR, CHANCE = .2, VISIT = 30 * 6e4;
  const sup = (P, now) => P.sup && now < P.sup.end && P.sup.left > 0 ? Object.assign({}, SUP.find(s => s.id === P.sup.id), { end: P.sup.end, left: P.sup.left }) : null;
  function visit(P, now, r) { // каждый новый заход (перерыв от получаса); true — сюрприз только что открылся
    const fresh = now - (P.seen || 0) > VISIT; P.seen = now; if (!fresh || P.games < 5 || now - (P.sup ? P.sup.end : 0) < GAP) return false; r = r || Math.random; if (r() > CHANCE) return false;
    const s = SUP[Math.floor(r() * SUP.length)]; P.sup = { id: s.id, end: now + (2 + Math.floor(r() * 3)) * HOUR, left: s.left }; return true;
  }
  const use = (P, id, now) => { const s = sup(P, now); if (!s || s.id !== id) return false; P.sup.left--; return true };
  function supSpin(P, now, r) { return use(P, 'spin', now) ? M.roll1(P, r) : null }

  // всё, что добавляется после партии: событие, сюрприз, бонус с картами. tbl — режим, R — разбор M.settle, st — tally()
  function after(P, R, st, now, r, tbl) {
    r = r || Math.random; const e = ev(P, now), id = event(now).id, was = e.n, out = { box: -1, bonus: 0, cups: 0, ev: 0 }; e.n += id === 'win' ? +R.won : id === 'games' ? 1 : id === 'two' ? +!!R.up : st[id] || 0; out.ev = e.n - was;
    if (R.won && R.gain > 0 && use(P, 'bonus', now)) { out.bonus = Math.round(R.gain / 2); P.coins += out.bonus } if (R.cups && use(P, 'cups', now)) { out.cups = R.cups; P.cups += R.cups }
    if (use(P, 'item', now) || r() < chance(tbl, R.won)) out.box = box(P, tier(tbl, r)); return out;
  }

  // ---- магазин. id совпадает с Google Play Console. cards — случайные карты (шансы CH показаны до покупки), picks — карты на выбор
  const PRODUCTS = [
    { id: 'bamo_starter', kind: 'starter', coins: 10000, gems: 100, back: 'crown', once: true, usd: '$1.99' },
    { id: 'bamo_set_1', kind: 'set', coins: 6000, gems: 120, usd: '$2.99' }, { id: 'bamo_set_2', kind: 'set', coins: 20000, gems: 350, usd: '$5.99' }, { id: 'bamo_set_3', kind: 'set', coins: 60000, gems: 900, usd: '$13.99' },
    { id: 'bamo_cards_5', kind: 'cards', cards: 5, usd: '$0.99' }, { id: 'bamo_cards_15', kind: 'cards', cards: 15, picks: 1, usd: '$2.99' }, { id: 'bamo_cards_40', kind: 'cards', cards: 40, picks: 3, usd: '$6.99' },
    { id: 'bamo_pick_3', kind: 'pick', picks: 3, usd: '$1.99' },
    { id: 'bamo_gems_100', kind: 'gems', gems: 100, usd: '$1.99' }, { id: 'bamo_gems_300', kind: 'gems', gems: 300, usd: '$4.99' }, { id: 'bamo_gems_700', kind: 'gems', gems: 700, usd: '$9.99' },
    { id: 'bamo_coins_5k', kind: 'coins', coins: 5000, usd: '$0.99' }, { id: 'bamo_coins_15k', kind: 'coins', coins: 15000, usd: '$1.99' }, { id: 'bamo_coins_50k', kind: 'coins', coins: 50000, usd: '$4.99' }, { id: 'bamo_coins_150k', kind: 'coins', coins: 150000, usd: '$9.99' },
    { id: 'bamo_noads', kind: 'noads', once: true, usd: '$2.99' },
    { id: 'bamo_day_1', kind: 'day', usd: '$0.99' }, { id: 'bamo_day_2', kind: 'day', usd: '$1.99' }, { id: 'bamo_day_3', kind: 'day', usd: '$2.99' }
  ], SWAP = [{ gems: 20, coins: 1500 }, { gems: 60, coins: 5000 }], GPACK = [{ gems: 40, cards: 5 }, { gems: 100, cards: 12, picks: 1 }];
  // покупка дня: семь предложений по кругу, одно в день, случайного в них нет
  const DEALS = [{ sku: 1, coins: 9000 }, { sku: 1, gems: 80 }, { sku: 2, coins: 12000, gems: 120 }, { sku: 1, picks: 2 }, { sku: 2, gems: 180 }, { sku: 3, coins: 20000, gems: 200, picks: 2 }, { sku: 2, picks: 5 }];
  function dealOf(P, now, conf) { conf = conf || {}; const d = new Date(now), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); for (let k = 0; k < 7; k++) { const x = DEALS[(n + k) % 7]; if ((x.coins && conf.coins === false) || (x.gems && conf.gems === false)) continue; return Object.assign({ id: 'bamo_day_' + x.sku, done: P.dealday === M.dayKey(now) }, x) } return null }
  const dayEnd = now => { const d = new Date(now); return +new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) };
  const put = (P, x, now, r) => { P.coins += x.coins || 0; P.gems += x.gems || 0; P.picks = (P.picks || 0) + (x.picks || 0); return x.cards ? deals(P, now, x.cards, 0, r) : null };
  function grant(P, id, now, r, conf) {
    let p = PRODUCTS.find(x => x.id === id); if (!p) return null; now = now || Date.now(); if (p.once) { const k = 'buy:' + id; if (P.own.includes(k)) return null; P.own.push(k) }
    if (p.kind === 'day') { p = Object.assign({ kind: 'day' }, dealOf(P, now, conf) || DEALS[1]); P.dealday = M.dayKey(now) }
    const got = put(P, p, now, r); if (p.kind === 'noads') P.noads = 1; if (p.back && !P.own.includes('back:' + p.back)) P.own.push('back:' + p.back); return Object.assign({}, p, { got });
  }
  const bought = (P, id) => P.own.includes('buy:' + id);
  function swap(P, i) { const s = SWAP[i]; if (!s || P.gems < s.gems) return false; P.gems -= s.gems; P.coins += s.coins; return true }
  function gpack(P, i, now, r) { const s = GPACK[i]; if (!s || P.gems < s.gems) return null; P.gems -= s.gems; return put(P, { cards: s.cards, picks: s.picks }, now, r) }
  // бесплатно каждый день: 100 монет и ещё 100 за ролик
  const FREE = 100, freeLeft = (P, now, ad) => P[ad ? 'free2' : 'free1'] !== M.dayKey(now);
  function free(P, now, ad) { if (!freeLeft(P, now, ad)) return 0; P[ad ? 'free2' : 'free1'] = M.dayKey(now); P.coins += FREE; return FREE }

  const L = { RARE, CH, LIKE, PRICE, LIKES, LUCK, BON, FULL, BOX, DROP, month, monthEnd, themeId, got, count, deckN, deal, deals, box, open, tier, chance, trade, pick, claim, claimed, claimedN, claims, full, nextBon, EVENTS, PRIZE, event, evEnd, ev, evClaim, evReady, tally, note, SUP, sup, visit, supSpin, after, PRODUCTS, SWAP, GPACK, DEALS, dealOf, dayEnd, grant, bought, swap, gpack, FREE, freeLeft, free };
  if (typeof module !== 'undefined' && module.exports) module.exports = L; else root.LIVE = L;
})(typeof window !== 'undefined' ? window : globalThis);
