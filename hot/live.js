// Hot Four: альбом месяца, событие недели, сюрприз, товары. Чистая логика (tests/check-live.js).
// Случайного за деньги нет: предметы альбома падают только за игру, колесо и ролики; недостающий можно взять за дубликаты или алмазы, выбрав самому.
(function (root) {
  'use strict';
  const node = typeof require !== 'undefined' && typeof module !== 'undefined', M = root.META || (node && require('./meta.js')), K = root.PACKS || (node && require('./packs.js')), DAY = 864e5, HOUR = 36e5;

  // ---- альбом. 60 месяцев вперёд: порядок тем, первые три нарисованы, остальные приходят с сервера
  const FROM = [2027, 2]; // месяц первого альбома (год, месяц с нуля), поправить перед выпуском; до него по кругу идут три готовых
  const THEMES = 'space ocean food jungle music magic robots winter sweets dinos sport garden pirates city egypt birds camp cinema farm desert arctic races knights bakery school circus japan insects beach autumn castle train toys volcano mexico jazz lab wildwest fruits samurai lanterns clouds harbor chess greece balloon market vikings coffee puppies safari dance mushrooms painters picnic rain detective kites gems fireworks'.split(' ');
  const RARE = [0, 0, 1, 0, 0, 1, 0, 1, 2], CH = [.80, .18, .02], DUST = [10, 20, 35], GEMS = [15, 30, 70]; // редкость клеток, шансы, цена недостающего
  const ROWS = [{ coins: 500 }, { gems: 10 }, { coins: 1500 }], FULL = { gems: 40 }, PWIN = .3, PLAY = .08;
  const month = now => { const d = new Date(now); return (d.getFullYear() - FROM[0]) * 12 + d.getMonth() - FROM[1] }, monthEnd = now => { const d = new Date(now); return +new Date(d.getFullYear(), d.getMonth() + 1, 1) };
  const themeId = now => { const m = month(now); return THEMES[m < 0 ? ((m % 3) + 3) % 3 : m % 60] };
  const got = (P, id) => (P.alb = P.alb || {})[id] || (P.alb[id] = [0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const count = (P, id) => got(P, id).filter(Boolean).length;
  function sticker(P, now, r) { // один предмет в альбом этого месяца; null — альбом ещё не загружен
    const id = themeId(now), k = K.get(id); if (!k) return null; r = r || Math.random; let x = r(), q = 0; while (q < 2 && (x -= CH[q]) >= 0) q++;
    const s = RARE.map((v, i) => v === q ? i : -1).filter(i => i >= 0), i = s[Math.floor(r() * s.length)], a = got(P, id), isNew = !a[i]; a[i]++; if (!isNew) P.dust = (P.dust || 0) + 1; return { id, i, isNew, rare: q };
  }
  function pick(P, id, i, by) { // взять недостающий: за дубликаты или алмазы
    const a = got(P, id); if (a[i] || !K.get(id)) return false; const c = (by === 'gems' ? GEMS : DUST)[RARE[i]]; if (((by === 'gems' ? P.gems : P.dust) || 0) < c) return false; if (by === 'gems') P.gems -= c; else P.dust -= c; a[i] = 1; return true;
  }
  const claimed = (P, id, n) => ((P.albr = P.albr || {})[id] || 0) >> n & 1, full = (P, id, n) => n < 3 ? [0, 1, 2].every(j => got(P, id)[n * 3 + j]) : count(P, id) === 9;
  function claim(P, id, n) { // награда за ряд 0–2 или за весь альбом (3)
    if (!full(P, id, n) || claimed(P, id, n)) return null; P.albr[id] = (P.albr[id] || 0) | 1 << n; const w = n < 3 ? ROWS[n] : FULL; P.coins += w.coins || 0; P.gems += w.gems || 0; if (n === 3) P.own.push('back:a_' + id); return Object.assign({ back: n === 3 ? 'a_' + id : '' }, w);
  }
  const claims = (P, id) => [0, 1, 2, 3].filter(n => full(P, id, n) && !claimed(P, id, n)).length;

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
  ], PRIZE = [{ coins: 300 }, { gems: 10, sticker: 1 }, { coins: 1500, gems: 25, sticker: 1 }];
  const event = now => EVENTS[((M.week(now) % 8) + 8) % 8], evEnd = now => M.weekEnd(M.week(now));
  function ev(P, now) { const w = M.week(now); if (!P.ev || P.ev.w !== w) P.ev = { w, n: 0, got: 0 }; return P.ev }
  function evClaim(P, now, k, r) { const e = ev(P, now), E = event(now); if (e.n < E.goal[k] || e.got >> k & 1) return null; e.got |= 1 << k; const w = PRIZE[k]; P.coins += w.coins || 0; P.gems += w.gems || 0; return { coins: w.coins, gems: w.gems, item: w.sticker ? sticker(P, now, r) : null } }
  const evReady = (P, now) => { const e = ev(P, now), E = event(now); return E.goal.filter((g, k) => e.n >= g && !(e.got >> k & 1)).length };
  // что я сделал своим ходом: st копится за партию
  const tally = () => ({ combo: 0, heat: 0, plus: 0, ice: 0, turn: 0 });
  function note(st, evs, DECK) { for (const e of evs || []) { if (e.t === 'drop') { if (e.ids.length > 1) st.combo++; st.plus += e.ids.filter(i => DECK[i].k === 'p2' || DECK[i].k === 'p3').length } else if (e.t === 'heat' && e.up) st.heat++; else if (e.t === 'ice') st.ice++; else if (e.t === 'dir') st.turn++ } }

  // ---- сюрприз: открывается сам при случайном заходе на 2–4 часа. Время настоящее, между сюрпризами не меньше трёх суток
  const SUP = [
    { id: 'bonus', name: 'Hot hours', text: 'Three wins pay half as much again', left: 3 },
    { id: 'spin', name: 'Wheel party', text: 'Three extra free spins', left: 3 },
    { id: 'item', name: 'Sticker rain', text: 'Every finished match gives an album item, up to five', left: 5 },
    { id: 'cups', name: 'Double cups', text: 'Five matches bring twice as many cups', left: 5 }
  ], GAP = 72 * HOUR, CHANCE = .2, VISIT = 30 * 6e4;
  const sup = (P, now) => P.sup && now < P.sup.end && P.sup.left > 0 ? Object.assign({}, SUP.find(s => s.id === P.sup.id), { end: P.sup.end, left: P.sup.left }) : null;
  function visit(P, now, r) { // каждый новый заход (перерыв от получаса); true — сюрприз только что открылся
    const fresh = now - (P.seen || 0) > VISIT; P.seen = now; if (!fresh || P.games < 5 || now - (P.sup ? P.sup.end : 0) < GAP) return false; r = r || Math.random; if (r() > CHANCE) return false;
    const s = SUP[Math.floor(r() * SUP.length)]; P.sup = { id: s.id, end: now + (2 + Math.floor(r() * 3)) * HOUR, left: s.left }; return true;
  }
  const use = (P, id, now) => { const s = sup(P, now); if (!s || s.id !== id) return false; P.sup.left--; return true };
  function supSpin(P, now, r) { return use(P, 'spin', now) ? M.roll1(P, r) : null }

  // всё, что добавляется после партии: событие, сюрприз, предмет. R — разбор M.settle, st — tally()
  function after(P, R, st, now, r) {
    r = r || Math.random; const e = ev(P, now), id = event(now).id, was = e.n, out = { item: null, bonus: 0, cups: 0, ev: 0 }; e.n += id === 'win' ? +R.won : id === 'games' ? 1 : id === 'two' ? +(R.place < 2) : st[id] || 0; out.ev = e.n - was;
    if (R.won && R.gain > 0 && use(P, 'bonus', now)) { out.bonus = Math.round(R.gain / 2); P.coins += out.bonus } if (R.cups && use(P, 'cups', now)) { out.cups = R.cups; P.cups += R.cups }
    if (use(P, 'item', now) || r() < (R.won ? PWIN : PLAY)) out.item = sticker(P, now, r); return out;
  }

  // ---- магазин. Состав товара виден целиком, случайного нет. id совпадает с Google Play Console
  const PRODUCTS = [
    { id: 'hot_starter', kind: 'starter', coins: 10000, gems: 100, back: 'crown', once: true, usd: '$1.99' },
    { id: 'hot_gems_100', kind: 'gems', gems: 100, usd: '$1.99' }, { id: 'hot_gems_300', kind: 'gems', gems: 300, usd: '$4.99' }, { id: 'hot_gems_700', kind: 'gems', gems: 700, usd: '$9.99' },
    { id: 'hot_coins_5k', kind: 'coins', coins: 5000, usd: '$0.99' }, { id: 'hot_coins_15k', kind: 'coins', coins: 15000, usd: '$1.99' }, { id: 'hot_coins_50k', kind: 'coins', coins: 50000, usd: '$4.99' }, { id: 'hot_coins_150k', kind: 'coins', coins: 150000, usd: '$9.99' },
    { id: 'hot_noads', kind: 'noads', once: true, usd: '$2.99' }
  ], SWAP = [{ gems: 20, coins: 1500 }, { gems: 60, coins: 5000 }];
  function grant(P, id) { const p = PRODUCTS.find(x => x.id === id); if (!p) return null; if (p.once) { const k = 'buy:' + id; if (P.own.includes(k)) return null; P.own.push(k) } P.coins += p.coins || 0; P.gems += p.gems || 0; if (p.kind === 'noads') P.noads = 1; if (p.back && !P.own.includes('back:' + p.back)) P.own.push('back:' + p.back); return p }
  const bought = (P, id) => P.own.includes('buy:' + id);
  function swap(P, i) { const s = SWAP[i]; if (!s || P.gems < s.gems) return false; P.gems -= s.gems; P.coins += s.coins; return true }

  const L = { THEMES, RARE, CH, DUST, GEMS, ROWS, FULL, month, monthEnd, themeId, got, count, sticker, pick, claim, claimed, claims, full, EVENTS, PRIZE, event, evEnd, ev, evClaim, evReady, tally, note, SUP, sup, visit, supSpin, after, PRODUCTS, SWAP, grant, bought, swap };
  if (typeof module !== 'undefined' && module.exports) module.exports = L; else root.LIVE = L;
})(typeof window !== 'undefined' ? window : globalThis);
