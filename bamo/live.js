// Bamo: коллекции сезона, бонусы с картами, почта, турнир, событие недели, сюрприз, товары. Чистая логика (tests/check-live.js).
// Случайные наборы карт за деньги и алмазы есть, поэтому: шансы показаны до покупки (правило Google Play), и для стран, где
// такие наборы запрещены, они выключаются с сервера (conf.packs). Карту на выбор можно взять всегда, там случая нет.
(function (root) {
  'use strict';
  const node = typeof require !== 'undefined' && typeof module !== 'undefined', M = root.META || (node && require('./meta.js')), K = root.DECKS || (node && require('./decks.js')), DAY = 864e5, HOUR = 36e5;

  // ---- коллекции. Сезон 60 дней = одна тема и три коллекции подряд: 10, 12 и 14 колод (K.SIZE). Номер коллекции k = сезон × 3 + уровень.
  // P.col[k] — счётчики карт (колода × 8 + карта), P.colr[k] — какие награды взяты, P.lv[сезон] — открытый уровень
  const RARE = [0, 0, 0, 0, 1, 1, 2, 3], CH = [[.72, .19, .06, .03], [.75, .18, .05, .02], [.78, .17, .036, .014]], LIKE = [5, 10, 20, 40], PRICE = [20, 35, 60, 100], LIKES = 500, LUCK = .4; // редкость по номиналу, шансы по уровню коллекции, лайки за повтор, цена карты на выбор
  const HARD = .65; // последняя колода коллекции выпадает реже первой на столько
  const weight = (k, d) => 1 - HARD * d / (size(k) - 1), deckOdds = k => { const w = Array.from({ length: size(k) }, (_, d) => weight(k, d)), s = w.reduce((a, b) => a + b); return w.map(x => x / s) };
  // награды за колоды растут с каждой, уровень коллекции их умножает; за всю коллекцию большой бонус и вещь, которой нет в магазине
  const BC = [300, 400, 600, 800, 1100, 1500, 2000, 2800, 4000, 5500, 7000, 9000, 11000, 14000], BG = [0, 3, 5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50], UP = [1, 1.6, 2.5], FULL = [{ coins: 15000, gems: 100 }, { coins: 50000, gems: 250 }, { coins: 150000, gems: 600 }], TWICE = 40; // TWICE — алмазы вместо вещи, которая уже есть
  // шесть бонусов: сколько карт и сколько из них точно новые
  const BOX = [{ id: 'common', name: 'Common bonus', n: 1, sure: 0 }, { id: 'bronze', name: 'Bronze bonus', n: 2, sure: 0 }, { id: 'silver', name: 'Silver bonus', n: 3, sure: 0 }, { id: 'gold', name: 'Gold bonus', n: 4, sure: 1 }, { id: 'ruby', name: 'Ruby bonus', n: 6, sure: 1 }, { id: 'platinum', name: 'Platinum bonus', n: 8, sure: 2 }];
  // шанс бонуса за партию и какой он будет: чем выше множитель режима, тем чаще и богаче. Победа повышает шанс на треть
  const DROP = { warm: [.15, [82, 14, 3, 1, 0, 0]], spark: [.22, [68, 22, 7, 2, 1, 0]], flame: [.28, [56, 27, 11, 4, 1.5, .5]], blaze: [.35, [44, 30, 15, 7, 3, 1]], inferno: [.45, [30, 30, 20, 11, 6, 3]], titan: [.55, [20, 28, 22, 15, 10, 5]] }, WINUP = 4 / 3;
  const dayNo = now => { const d = new Date(now); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY) }, DAY0 = Math.floor(Date.UTC(K.START[0], K.START[1], K.START[2]) / DAY);
  const season = now => Math.floor((dayNo(now) - DAY0) / K.LONG), seasonEnd = n => +new Date(K.START[0], K.START[1], K.START[2] + (n + 1) * K.LONG), sOf = k => Math.floor(k / 3), lOf = k => k - sOf(k) * 3;
  const about = n => K.SEASONS[n < 0 ? 5 : n % K.SEASONS.length], theme = k => about(sOf(k)).th[lOf(k)], size = k => K.SIZE[lOf(k)], cells = k => size(k) * 8; // до первого сезона идёт новогодний
  const cur = (P, now) => { const n = season(now); return n * 3 + Math.min(2, (P.lv = P.lv || {})[n] || 0) };
  const got = (P, k) => (P.col = P.col || {})[k] || (P.col[k] = Array(cells(k)).fill(0));
  const count = (P, k) => got(P, k).filter(Boolean).length, deckN = (P, k, d) => got(P, k).slice(d * 8, d * 8 + 8).filter(Boolean).length;
  // одна карта. fresh — из тех, которых ещё нет (если такие остались)
  function deal(P, k, r, fresh) {
    const a = got(P, k); let x = r(), q = 0; while (q < 3 && (x -= CH[lOf(k)][q]) >= 0) q++;
    const all = a.map((n, i) => i), miss = fresh ? all.filter(i => !a[i]) : []; let s = (miss.length ? miss : all).filter(i => RARE[i % 8] === q); if (!s.length) s = miss;
    let y = r() * s.reduce((t, i) => t + weight(k, i >> 3), 0), c = s[s.length - 1]; for (const i of s) if ((y -= weight(k, i >> 3)) < 0) { c = i; break }
    const isNew = !a[c], like = isNew ? 0 : LIKE[RARE[c % 8]]; a[c]++; P.likes = (P.likes || 0) + like; return { id: theme(k), d: c >> 3, i: c % 8, isNew, like };
  }
  const deals = (P, now, n, sure, r) => { r = r || Math.random; const k = cur(P, now); return Array.from({ length: n }, (_, i) => deal(P, k, r, i < sure)) };
  // бонусы копятся в P.box, пока игрок их не откроет
  function box(P, t) { P.box = P.box || []; if (P.box.length < 60) P.box.push(t); return t }
  function open(P, now, r, k) { const b = P.box || []; if (!b.length) return null; const t = b.splice(k == null ? b.length - 1 : k, 1)[0], x = BOX[t]; return { t, cards: deals(P, now, x.n, x.sure, r) } }
  const tier = (tbl, r) => { const w = (DROP[tbl] || DROP.warm)[1]; let x = r() * 100, t = 0; while (t < 5 && (x -= w[t]) >= 0) t++; return t }, chance = (tbl, won) => Math.min(1, (DROP[tbl] || DROP.warm)[0] * (won ? WINUP : 1));
  // 500 лайков → 5 карт, каждая с шансом 40% из тех, которых не хватает
  function trade(P, now, r) { r = r || Math.random; if ((P.likes || 0) < LIKES) return null; P.likes -= LIKES; const k = cur(P, now); return Array.from({ length: 5 }, () => deal(P, k, r, r() < LUCK)) }
  // взять недостающую карту самому: за право выбора (P.picks) или за алмазы
  function pick(P, k, i, by) { const a = got(P, k), c = PRICE[RARE[i % 8]]; if (a[i]) return false; if (by === 'gems') { if (P.gems < c) return false; P.gems -= c } else { if (!(P.picks > 0)) return false; P.picks-- } a[i] = 1; return true }
  const mask = (P, k) => (P.colr = P.colr || {})[k] || 0, claimed = (P, k, d) => mask(P, k) >> d & 1, claimedN = (P, k) => { let n = 0; for (let d = 0; d < size(k); d++) n += claimed(P, k, d); return n };
  const full = (P, k, d) => d === size(k) ? count(P, k) === cells(k) : deckN(P, k, d) === 8;
  // что дают за колоду d (0…) или за всю коллекцию (d = число колод). item — вещь из облика
  function bon(k, d) {
    const l = lOf(k), t = K.get(theme(k)), n = size(k); if (d === n) return Object.assign({ item: ['card:s_', 'felt:s_', 'frame:'][l] + t.id }, FULL[l]);
    const w = { coins: Math.round(BC[d] * UP[l] / 50) * 50, gems: Math.round(BG[d] * UP[l]) }; if (d === 2) w.box = 2 + l; else if (d === 5) w.item = 'hat:' + t.wear; else if (d === 8 && l) w.box = 5; else if (d === n - 1) w.item = 'back:a_' + t.id; return w;
  }
  // положить награду игроку. Возвращает то, что он получил на самом деле
  function give(P, w) { const o = Object.assign({}, w); if (o.item && P.own.includes(o.item)) { delete o.item; o.gems = (o.gems || 0) + TWICE } if (o.item) P.own.push(o.item); P.coins += o.coins || 0; P.gems += o.gems || 0; P.picks = (P.picks || 0) + (o.picks || 0); for (const k in o.toss || {}) M.tossAdd(P, k, o.toss[k]); if (o.box != null) box(P, o.box); return o }
  function claim(P, k, d) {
    if (!full(P, k, d) || claimed(P, k, d)) return null; P.colr[k] = mask(P, k) | 1 << d; if (d === size(k) && lOf(k) < 2) (P.lv = P.lv || {})[sOf(k)] = Math.max(P.lv[sOf(k)] || 0, lOf(k) + 1); return give(P, bon(k, d));
  }
  const sumUp = (S, b) => { S.coins = (S.coins || 0) + (b.coins || 0); S.gems = (S.gems || 0) + (b.gems || 0); if (b.picks) S.picks = (S.picks || 0) + b.picks; for (const k in b.toss || {}) (S.toss = S.toss || {})[k] = (S.toss[k] || 0) + b.toss[k]; return S };
  const claims = (P, k) => Array.from({ length: size(k) + 1 }, (_, d) => d).filter(d => full(P, k, d) && !claimed(P, k, d));

  // ---- почта от игры: письма с подарками и новостями. Текст письма собирает экран по виду k и данным v; g — подарок
  const MAX = 40;
  function mail(P, k, v, g, now, id) { P.mail = P.mail || []; if (id && P.mail.some(m => m.id === id)) return false; P.mail.unshift({ k, v: v || {}, g: g || null, t: now, id: id || '', r: 0 }); if (P.mail.length > MAX) { const i = P.mail.map(m => !m.g).lastIndexOf(true); P.mail.splice(i < 0 ? MAX : i, 1) } return true }
  const unread = P => (P.mail || []).filter(m => !m.r || m.g).length;
  function mailTake(P, m) { m.r = 1; if (!m.g) return null; const g = m.g; m.g = null; m.was = 1; return give(P, g) }
  // раз за заход: приветствие, новый сезон с наградами, забытыми в прошлом, новое событие недели, подарок после долгого перерыва
  function letters(P, now) {
    const n = season(now), w = M.week(now), was = P.seen || 0; let c = 0; const put = (...a) => { if (mail(P, ...a)) c++ };
    if (!P.hello) { P.hello = 1; P.sea = n; P.evw = w; P.psn = passNo(now); put('hello', {}, { coins: 500, box: 1 }, now, 'hello'); return c }
    if (was && now - was > 3 * DAY) put('back', {}, { coins: 300, box: 0 }, now, 'back' + dayNo(now));
    if (P.sea !== n) { const o = P.sea; P.sea = n; const sum = { coins: 0, gems: 0 }; let k0 = 0;
      for (const k of Object.keys(P.col || {}).map(Number).filter(k => sOf(k) < n)) for (const d of claims(P, k)) { P.colr[k] = mask(P, k) | 1 << d; const b = bon(k, d); k0++; sum.coins += b.coins; sum.gems += b.gems; if (b.box != null) box(P, b.box); if (b.item) { if (P.own.includes(b.item)) sum.gems += TWICE; else P.own.push(b.item) } }
      if (k0 && o != null) put('late', { s: about(o).name, n: k0 }, sum, now, 'late' + o); put('season', { s: about(n).name }, { box: 2 }, now, 'season' + n) }
    const pp = passLate(P, now); if (pp) put('plate', { s: pp.name, n: pp.n }, pp.g, now, 'plate' + pp.m); if (P.psn !== passNo(now)) { P.psn = passNo(now); put('pass', { s: passTh(P.psn).name }, null, now, 'pass' + P.psn) }
    if (P.evw !== w) { P.evw = w; put('event', { e: event(now).name }, null, now, 'ev' + w) } return c;
  }

  // ---- событие недели: восемь по кругу, новая неделя в понедельник, запускать руками не нужно
  const EVENTS = [
    { id: 'combo', name: 'Combo week', text: 'Drop two or more equal numbers in one move', goal: [9, 27, 55] },
    { id: 'heat', name: 'Heat week', text: 'Turn up the heat: Heat cards, combos of three, long pluses', goal: [3, 9, 18] },
    { id: 'win', name: 'Champion week', text: 'Win matches at any table', goal: [2, 6, 12] },
    { id: 'plus', name: 'Plus week', text: 'Send plus cards to the next player', goal: [9, 28, 55] },
    { id: 'games', name: 'Marathon week', text: 'Finish matches at any table', goal: [8, 22, 45] },
    { id: 'ice', name: 'Ice week', text: 'Freeze other players', goal: [6, 17, 34] },
    { id: 'two', name: 'Top two week', text: 'Finish first or second', goal: [4, 12, 23] },
    { id: 'turn', name: 'Reverse week', text: 'Turn the table around with Reverse', goal: [5, 15, 30] }
  ], PRIZE = [{ coins: 300 }, { gems: 10, box: 2, picks: 1 }, { coins: 1500, gems: 25, box: 3 }];
  const event = now => EVENTS[((M.week(now) % 8) + 8) % 8], evEnd = now => M.weekEnd(M.week(now));
  function ev(P, now) { const w = M.week(now); if (!P.ev || P.ev.w !== w) P.ev = { w, n: 0, got: 0 }; return P.ev }
  function evClaim(P, now, k, r) { const e = ev(P, now), E = event(now); if (e.n < E.goal[k] || e.got >> k & 1) return null; e.got |= 1 << k; const w = PRIZE[k]; return give(P, w) }
  const evReady = (P, now) => { const e = ev(P, now), E = event(now); return E.goal.filter((g, k) => e.n >= g && !(e.got >> k & 1)).length };
  // что я сделал своим ходом: st копится за партию
  const tally = () => ({ toss: 0, combo: 0, heat: 0, plus: 0, ice: 0, turn: 0 });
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

  function evAdd(P, R, st, now) { const e = ev(P, now), id = event(now).id, was = e.n; e.n += id === 'win' ? +R.won : id === 'games' ? 1 : id === 'two' ? +!!R.up : st[id] || 0; return e.n - was }
  const TDROP = .16; // партия без бонуса с картами может дать три предмета
  // всё, что добавляется после партии: событие, сюрприз, бонус с картами. tbl — режим, R — разбор M.settle, st — tally()
  function after(P, R, st, now, r, tbl) {
    r = r || Math.random; const out = { box: -1, bonus: 0, cups: 0, ev: evAdd(P, R, st, now) };
    if (R.won && R.gain > 0 && use(P, 'bonus', now)) { out.bonus = Math.round(R.gain / 2); P.coins += out.bonus } if (R.cups && use(P, 'cups', now)) { out.cups = R.cups; P.cups += R.cups }
    if (use(P, 'item', now) || r() < chance(tbl, R.won)) out.box = box(P, tier(tbl, r)); else if (r() < TDROP) { const a = Object.keys(M.TOSS).filter(x => !M.FREEB.includes(x)); out.toss = { [a[Math.floor(r() * a.length)]]: 3 }; give(P, { toss: out.toss }) }
    out.ps = passAdd(P, R, st, now, Math.max(0, M.TABLES.findIndex(t => t.id === tbl))); return out;
  }

  // ---- сезонный пропуск: каждый календарный месяц новый, 30 уровней. Звёзды дают партии и три задания дня, уровней за день можно пройти сколько угодно.
  // P.ps: m — номер месяца, s — звёзды, f и p — взятые награды обычного и особого ряда (биты), pay — особый куплен, x — взято сундуков после 30-го уровня, tk — задания дня
  const LV = 30, STARS = [30, 22, 14, 10], STARS2 = [30, 12], need = l => 80 + 8 * l, upTo = Array.from({ length: LV + 1 }, (_, l) => Array.from({ length: l }, (_, i) => need(i)).reduce((a, b) => a + b, 0)), EXTRA = 300, LVUP = 45;
  const passNo = now => { const d = new Date(now); return (d.getFullYear() - 2027) * 12 + d.getMonth() }, passStart = m => +new Date(2027, m, 1), passEnd = m => +new Date(2027, m + 1, 1), passTh = m => K.PASS[(m % 12 + 12) % 12];
  // обычный ряд и особый: i — вещь сезона, b — бонус с картами, c — монеты, g — алмазы, k — карты на выбор, иначе предметы для бросков
  const ROW = (s => s.split(' ').map(x => x.split('+').map(y => { const [, a, n] = /^([a-z]+)(\d*)$/.exec(y); return [a, +n] })));
  const FREE1 = ROW('c200 tomato5 c300 b0 g5 coffee5 c500 b1 egg5 g10 c700 kiss5 b1 c900 k1 cake5 c1200 b2 pie5 g15 c1500 slipper5 b2 c2000 k1 star5 c2500 b3 g20 ib+c5000'), PAID = ROW('ih+g50 c1500 water10 b2 g40 c2500 k1 pie10 b3 ic+g20 c4000 g50 rocket10 b3 k2 c6000 g60 slipper15 b4 if c9000 g70 k3 water15 b5 c14000 g80 rocket20 b5 ir+g200+c30000');
  // nobox: в странах, где случайные карты за деньги запрещены, вместо бонуса в особом ряду карты на выбор
  function passBon(m, l, paid, nobox) { const w = {}, t = passTh(m); for (const [a, n] of (paid ? PAID : FREE1)[l]) { if (a === 'c') w.coins = n; else if (a === 'g') w.gems = n; else if (a === 'k') w.picks = n; else if (a === 'b') { if (paid && nobox) w.picks = Math.max(1, n - 2); else w.box = n } else if (a[0] === 'i') w.item = { ib: 'back:a_' + t.id, ih: 'hat:' + t.wear, ic: 'card:s_' + t.id, if: 'felt:s_' + t.id, ir: 'frame:' + t.id }[a]; else w.toss = { [a]: n } } return w }
  const psNew = m => ({ m, s: 0, f: 0, p: 0, pay: 0, x: 0, tk: null });
  function pass(P, now) { const m = passNo(now); if (!P.ps) P.ps = psNew(m); if (P.ps.m !== m) { if (passLeft(P.ps).length) P.pso = P.ps; P.ps = psNew(m) } return P.ps }
  const lvOf = s => { let l = 0; while (l < LV && s >= upTo[l + 1]) l++; return l }, passLv = P => lvOf(P.ps.s), passBar = P => { const l = passLv(P), s = P.ps.s; return l < LV ? { l, a: s - upTo[l], b: need(l) } : { l, a: (s - upTo[LV]) % EXTRA, b: EXTRA, x: Math.floor((s - upTo[LV]) / EXTRA) - P.ps.x } };
  // что пройдено, но не взято: [уровень, особый ли]
  function passLeft(q) { const a = []; for (let l = 0; l < lvOf(q.s); l++) { if (!(q.f >> l & 1)) a.push([l, 0]); if (q.pay && !(q.p >> l & 1)) a.push([l, 1]) } return a }
  function passClaim(P, l, paid, nobox) { const q = P.ps, k = paid ? 'p' : 'f'; if (l >= passLv(P) || q[k] >> l & 1 || (paid && !q.pay)) return null; q[k] |= 1 << l; return give(P, passBon(q.m, l, paid, nobox)) }
  function passExtra(P) { const b = passBar(P); if (!(b.x > 0)) return null; P.ps.x++; return give(P, { box: 2 }) }
  const passReady = (P, now) => passLeft(pass(P, now)).length + Math.max(0, passBar(P).x || 0);
  // прошлый месяц кончился, а награды остались: монеты, алмазы и предметы уходят письмом, вещи и бонусы сразу в инвентарь
  function passLate(P, now) { pass(P, now); const q = P.pso; if (!q) return null; delete P.pso; const left = passLeft(q), g = {}; for (const [l, paid] of left) { const b = passBon(q.m, l, paid, P.conf && P.conf.packs === false); sumUp(g, b); if (b.box != null) box(P, b.box); if (b.item) { if (P.own.includes(b.item)) g.gems += TWICE; else P.own.push(b.item) } } return { m: q.m, n: left.length, g, name: passTh(q.m).name } }
  // уровень за алмазы: сразу добавляет недостающие звёзды
  function passUp(P, now) { const q = pass(P, now), l = passLv(P); if (l >= LV || P.gems < LVUP) return false; P.gems -= LVUP; q.s = upTo[l + 1]; return true }
  // скидка на особый пропуск: первые три дня месяца и последние пять
  const passOff = now => { const m = passNo(now), a = passStart(m), z = passEnd(m); return now < a + 3 * DAY ? a + 3 * DAY : now >= z - 5 * DAY ? z : 0 };
  // задания дня: три из восьми, по одному каждой трудности, одинаковые у всех
  const TASKS = [[{ id: 'games', n: 3, s: 40, t: 'Finish {n} matches' }, { id: 'combo', n: 4, s: 40, t: 'Drop {n} combos' }, { id: 'toss', n: 3, s: 40, t: 'Throw something at a player: {n}' }], [{ id: 'two', n: 2, s: 50, t: 'Finish first or second: {n}' }, { id: 'plus', n: 5, s: 50, t: 'Send plus cards: {n}' }, { id: 'ice', n: 3, s: 50, t: 'Freeze other players: {n}' }], [{ id: 'win', n: 1, s: 60, t: 'Win matches: {n}' }, { id: 'heat', n: 2, s: 60, t: 'Turn up the heat: {n}' }]];
  function tasks(P, now) { const q = pass(P, now), d = dayNo(now); if (!q.tk || q.tk.d !== d) q.tk = { d, n: [0, 0, 0] }; return TASKS.map((a, i) => { const x = a[d % a.length]; return Object.assign({ i, done: q.tk.n[i] >= x.n, now: Math.min(x.n, q.tk.n[i]) }, x) }) }
  // звёзды за партию: место, режим и задания дня, которые этой партией закрылись. won/up — победа и плюс, k — номер режима
  function passAdd(P, R, st, now, k) {
    const q = pass(P, now), l0 = passLv(P), x0 = passBar(P).x || 0, base = (R.pairs ? STARS2 : STARS)[R.place] || 0, out = { base: base + (base ? 2 * k : 0), done: [] }; let s = out.base;
    for (const t of tasks(P, now)) { if (t.done) continue; const n = q.tk.n[t.i] += t.id === 'games' ? 1 : t.id === 'win' ? +!!R.won : t.id === 'two' ? +!!R.up : (st && st[t.id]) || 0; if (n >= t.n) { s += t.s; out.done.push(t) } }
    q.s += s; out.s = s; out.l = passLv(P); out.up = out.l - l0 + Math.max(0, (passBar(P).x || 0) - x0); return out;
  }

  // ---- турнир: 16 мест, три круга по четыре стола, с каждого стола дальше идут двое. Взнос — монеты, раз в день бронзовый бесплатно
  const TOURS = [{ id: 'bronze', name: 'Bronze cup', fee: 200, level: 1 }, { id: 'silver', name: 'Silver cup', fee: 1000, level: 2 }, { id: 'gold', name: 'Gold cup', fee: 5000, level: 2 }, { id: 'diamond', name: 'Diamond cup', fee: 25000, level: 3 }];
  const PAYT = [7, 3.5, 1.5, 1.5, .5, 0], weekend = now => [0, 6].includes(new Date(now).getDay()); // доля взноса: чемпион, второй, третий, четвёртый, вылет во втором круге, вылет в первом
  const tourNeed = t => TOURS[t].fee * 2, tourFree = (P, t, now) => !t && P.tfree !== M.dayKey(now), canTour = (P, t, now) => !P.tour && (tourFree(P, t, now) || P.coins >= tourNeed(t));
  const tourPrize = (t, f, now) => ({ coins: Math.round(TOURS[t].fee * PAYT[f]), box: f < 4 ? Math.min(5, t + 2 - Math.min(2, f) + (weekend(now) ? 1 : 0)) : undefined, cups: [40, 25, 15, 15, 5, 0][f] });
  function tourJoin(P, t, now, seed) { if (!canTour(P, t, now)) return null; if (tourFree(P, t, now)) P.tfree = M.dayKey(now); else P.coins -= TOURS[t].fee; return P.tour = { t, r: 0, seed: seed >>> 0 } }
  // место в своей партии → что дальше: { next } — следующий круг, { fin, w } — турнир окончен и вот приз
  function tourStep(P, place, now) { const T = P.tour, two = place < 2; if (!T) return null; P.games++; if (T.r < 2 && two) { T.r++; return { next: T.r } } const f = T.r === 2 ? Math.min(3, place) : T.r === 1 ? 4 : 5, w = tourPrize(T.t, f, now); P.tour = null; P.cups += w.cups; if (!f) { P.wins++; (P.troph = P.troph || [0, 0, 0, 0])[T.t]++ } return { fin: f, w: Object.assign(give(P, { coins: w.coins, box: w.box }), { cups: w.cups }) } }

  // ---- магазин. id совпадает с Google Play Console. cards — случайные карты (шансы CH показаны до покупки), picks — карты на выбор
  const PRODUCTS = [
    { id: 'bamo_starter', kind: 'starter', coins: 10000, gems: 100, back: 'crown', once: true, usd: '$1.99' },
    { id: 'bamo_set_1', kind: 'set', coins: 6000, gems: 120, usd: '$2.99' }, { id: 'bamo_set_2', kind: 'set', coins: 20000, gems: 350, picks: 1, usd: '$6.99' }, { id: 'bamo_set_3', kind: 'set', coins: 60000, gems: 900, picks: 3, usd: '$14.99' }, { id: 'bamo_set_4', kind: 'set', coins: 180000, gems: 2600, picks: 8, usd: '$39.99' }, { id: 'bamo_set_5', kind: 'set', coins: 550000, gems: 8000, picks: 25, usd: '$99.99' },
    { id: 'bamo_cards_5', kind: 'cards', cards: 5, usd: '$0.99' }, { id: 'bamo_cards_15', kind: 'cards', cards: 15, picks: 1, usd: '$2.99' }, { id: 'bamo_cards_40', kind: 'cards', cards: 40, picks: 3, usd: '$6.99' }, { id: 'bamo_cards_100', kind: 'cards', cards: 100, picks: 8, usd: '$14.99' },
    { id: 'bamo_pick_1', kind: 'pick', picks: 1, usd: '$0.99' }, { id: 'bamo_pick_4', kind: 'pick', picks: 4, usd: '$2.99' }, { id: 'bamo_pick_15', kind: 'pick', picks: 15, usd: '$8.99' }, { id: 'bamo_pick_40', kind: 'pick', picks: 40, usd: '$19.99' },
    { id: 'bamo_gems_50', kind: 'gems', gems: 50, usd: '$0.99' }, { id: 'bamo_gems_170', kind: 'gems', gems: 170, usd: '$2.99' }, { id: 'bamo_gems_300', kind: 'gems', gems: 300, usd: '$4.99' }, { id: 'bamo_gems_700', kind: 'gems', gems: 700, usd: '$9.99' }, { id: 'bamo_gems_1600', kind: 'gems', gems: 1600, usd: '$19.99' }, { id: 'bamo_gems_4500', kind: 'gems', gems: 4500, usd: '$49.99' }, { id: 'bamo_gems_10000', kind: 'gems', gems: 10000, usd: '$99.99' },
    { id: 'bamo_coins_5k', kind: 'coins', coins: 5000, usd: '$0.99' }, { id: 'bamo_coins_17k', kind: 'coins', coins: 17000, usd: '$2.99' }, { id: 'bamo_coins_32k', kind: 'coins', coins: 32000, usd: '$4.99' }, { id: 'bamo_coins_75k', kind: 'coins', coins: 75000, usd: '$9.99' }, { id: 'bamo_coins_170k', kind: 'coins', coins: 170000, usd: '$19.99' }, { id: 'bamo_coins_500k', kind: 'coins', coins: 500000, usd: '$49.99' }, { id: 'bamo_coins_1200k', kind: 'coins', coins: 1200000, usd: '$99.99' },
    { id: 'bamo_noads', kind: 'noads', once: true, usd: '$2.99' }, { id: 'bamo_pass', kind: 'pass', usd: '$4.99' }, { id: 'bamo_pass_sale', kind: 'sale', of: 'bamo_pass', usd: '$3.49' },
    { id: 'bamo_day_1', kind: 'day', usd: '$0.99' }, { id: 'bamo_day_2', kind: 'day', usd: '$1.99' }, { id: 'bamo_day_3', kind: 'day', usd: '$2.99' }
  ], SWAP = [{ gems: 20, coins: 1500 }, { gems: 60, coins: 5000 }, { gems: 200, coins: 18000 }, { gems: 600, coins: 60000 }], GPACK = [{ gems: 40, cards: 5 }, { gems: 100, cards: 12, picks: 1 }];
  // пятничные цены: у Google скидка по расписанию каждую неделю не повторяется, поэтому у каждого крупного пакета есть двойник дешевле. Состав тот же, в магазине игры он виден только в пятницу
  const CUT = { '$4.99': '$3.49', '$9.99': '$6.99', '$19.99': '$13.99', '$49.99': '$34.99', '$99.99': '$69.99' };
  for (const p of PRODUCTS.filter(p => (p.kind === 'gems' || p.kind === 'coins') && CUT[p.usd])) PRODUCTS.push({ id: p.id + '_sale', kind: 'sale', of: p.id, coins: p.coins, gems: p.gems, usd: CUT[p.usd] });
  // какой товар продаётся вместо id прямо сейчас: двойник со скидкой или он сам
  const twin = (id, now) => { const s = PRODUCTS.find(p => p.of === id); return s && (id === 'bamo_pass' ? passOff(now) : M.friday(now)) ? s : null };
  // покупка дня: семь предложений по кругу, одно в день, случайного в них нет
  const DEALS = [{ sku: 1, coins: 9000 }, { sku: 1, gems: 80 }, { sku: 2, coins: 12000, gems: 120 }, { sku: 1, picks: 2 }, { sku: 2, gems: 180 }, { sku: 3, coins: 20000, gems: 200, picks: 2 }, { sku: 2, picks: 5 }];
  function dealOf(P, now, conf) { conf = conf || {}; const d = new Date(now), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); for (let k = 0; k < 7; k++) { const x = DEALS[(n + k) % 7]; if ((x.coins && conf.coins === false) || (x.gems && conf.gems === false)) continue; return Object.assign({ id: 'bamo_day_' + x.sku, done: P.dealday === M.dayKey(now) }, x) } return null }
  const dayEnd = now => { const d = new Date(now); return +new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) };
  const put = (P, x, now, r) => { P.coins += x.coins || 0; P.gems += x.gems || 0; P.picks = (P.picks || 0) + (x.picks || 0); return x.cards ? deals(P, now, x.cards, 0, r) : null };
  // tx — номер оплаты: каждая покупка за деньги записывается в P.buys, чтобы её можно было вернуть (carry)
  function grant(P, id, now, r, conf, tx) {
    let p = PRODUCTS.find(x => x.id === id); if (!p) return null; now = now || Date.now(); if (p.once) { const k = 'buy:' + id; if (P.own.includes(k)) return null; P.own.push(k) }
    if (p.kind === 'day') { p = Object.assign({ kind: 'day' }, dealOf(P, now, conf) || DEALS[1]); P.dealday = M.dayKey(now) }
    const got = put(P, p, now, r), e = { k: p.once ? 'once:' + id : String(tx || 'x' + now + Math.floor((r || Math.random)() * 1e6)), id }; if (p.coins) e.c = p.coins; if (p.gems) e.g = p.gems; if (p.picks) e.p = p.picks; if (p.cards) e.n = p.cards; if (isPass(p)) e.s = passNo(now);
    P.buys = (P.buys || []).concat(e).slice(-600); extra(P, p, now); return Object.assign({}, p, { got });
  }
  const isPass = p => p.kind === 'pass' || p.of === 'bamo_pass', extra = (P, p, now) => { if (p.kind === 'noads') P.noads = 1; if (isPass(p)) pass(P, now).pay = 1; if (p.back && !P.own.includes('back:' + p.back)) P.own.push('back:' + p.back) };
  // вход в аккаунт, где уже есть другой прогресс: остаётся один, но всё купленное за деньги в другом переносится. Каждая оплата один раз
  function carry(P, from, now, r) {
    const have = new Set((P.buys = P.buys || []).map(e => e.k)); let n = 0; if (!from) return 0;
    for (const e of from.buys || []) { if (!e || !e.k || have.has(e.k)) continue; const p = PRODUCTS.find(x => x.id === e.id) || {}, own = 'buy:' + e.id; have.add(e.k); if (/^once:/.test(e.k)) { if (P.own.includes(own)) continue; P.own.push(own) } put(P, { coins: e.c, gems: e.g, picks: e.p, cards: e.n }, now, r); if (!isPass(p) || e.s === passNo(now)) extra(P, p, now); P.buys.push(e); n++ }
    if (from.noads) P.noads = 1; return n;
  }
  const bought = (P, id) => P.own.includes('buy:' + id);
  function swap(P, i) { const s = SWAP[i]; if (!s || P.gems < s.gems) return false; P.gems -= s.gems; P.coins += s.coins; return true }
  const passOn = (P, now) => !!pass(P, now).pay;
  function gpack(P, i, now, r) { const s = GPACK[i]; if (!s || P.gems < s.gems) return null; P.gems -= s.gems; return put(P, { cards: s.cards, picks: s.picks }, now, r) }
  // бесплатно каждый день: 100 монет и ещё 100 за ролик
  const FREE = 100, freeLeft = (P, now, ad) => P[ad ? 'free2' : 'free1'] !== M.dayKey(now);
  function free(P, now, ad) { if (!freeLeft(P, now, ad)) return 0; P[ad ? 'free2' : 'free1'] = M.dayKey(now); P.coins += FREE; return FREE }

  const L = { RARE, CH, LIKE, PRICE, LIKES, LUCK, FULL, BOX, DROP, TWICE, season, seasonEnd, sOf, lOf, about, theme, size, cells, cur, got, count, deckN, deckOdds, deal, deals, box, open, tier, chance, trade, pick, bon, give, claim, claimed, claimedN, claims, full, mail, unread, mailTake, letters, LV, EXTRA, LVUP, TASKS, passNo, passEnd, passTh, passBon, pass, passLv, passBar, passLeft, passClaim, passExtra, passReady, passLate, passUp, passOff, passOn, tasks, passAdd, twin, need,  TOURS, PAYT, weekend, tourNeed, tourFree, canTour, tourPrize, tourJoin, tourStep, EVENTS, PRIZE, event, evEnd, ev, evAdd, evClaim, evReady, tally, note, SUP, sup, visit, supSpin, after, PRODUCTS, SWAP, GPACK, DEALS, dealOf, dayEnd, grant, carry, bought, swap, gpack, FREE, freeLeft, free };
  if (typeof module !== 'undefined' && module.exports) module.exports = L; else root.LIVE = L;
})(typeof window !== 'undefined' ? window : globalThis);
