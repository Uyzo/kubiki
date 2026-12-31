// Bamo: кошелёк, столы, колесо, лиги, магазин. Чистая логика без экрана (tests/check-meta.js, tests/economy.js).
// Правила честности, их нельзя ослаблять без решения владельца:
//  • за партию нельзя потерять больше половины кошелька (capFor);
//  • в режиме Rookie играют всегда, даже с нулём монет;
//  • попытки колеса не продаются, шансы колеса и паков карт показаны игроку; выигрыш не выводится.
(function (root) {
  'use strict';
  const E = root.HOT || (typeof require !== 'undefined' && require('./engine.js')), rng = E.rng;
  // stake — ставка, mult — множитель режима: первое место получает stake × mult, последнее столько же отдаёт. Жар в партии удваивает множитель, не больше трёх раз (cap).
  // need — сколько монет пускает в режим: вдвое больше самого крупного проигрыша. ad — монет за ролик, free — награда бесплатного режима
  const TABLES = [
    { id: 'warm', name: 'Rookie', stake: 0, mult: 1, need: 0, cap: 8, ad: 150, free: 20, level: 1 },
    { id: 'spark', name: 'Classic', stake: 10, mult: 2, need: 320, cap: 8, ad: 150, level: 1 },
    { id: 'flame', name: 'Pro', stake: 25, mult: 4, need: 1600, cap: 8, ad: 400, level: 2 },
    { id: 'blaze', name: 'Master', stake: 50, mult: 10, need: 8000, cap: 8, ad: 1500, level: 2 },
    { id: 'inferno', name: 'Legend', stake: 100, mult: 20, need: 32000, cap: 8, ad: 5000, level: 3 },
    { id: 'titan', name: 'Titan', stake: 200, mult: 100, need: 320000, cap: 8, ad: 20000, level: 3 }
  ];
  const START = { coins: 1000, gems: 30 }, GIFT = 150, GIFT_MS = 4 * 36e5, FIRST_WIN = 200, ADS = 5;
  const SPINS = 6; // попыток колеса за ролик в день, сверх одной бесплатной
  const WHEEL = [{ coins: 100, p: 28 }, { coins: 300, p: 20 }, { gems: 5, p: 6 }, { coins: 200, p: 24 }, { box: 2, p: 4 }, { coins: 500, p: 12 }, { coins: 1000, p: 4 }, { coins: 3000, p: 2 }]; // box — серебряный бонус с картами
  const table = id => TABLES.find(t => t.id === id);
  const unit = t => t.stake * t.mult; // выигрыш первого места без жара
  // деньги за место: доля движка × ставка × множитель: сколько двое выиграли, столько двое других проиграли. В бесплатном режиме платит игра и никто не теряет
  const pay = (t, share, x) => t.stake ? Math.sign(share) * Math.round(unit(t) * Math.abs(share) * x) : share > 0 ? Math.round(t.free * share * x) : 0;
  // предел множителя для партии: худшее место не дороже половины самого тонкого кошелька среди живых игроков
  function capFor(t, wallets) { let c = t.cap; if (t.stake) { const w = Math.min(...wallets); while (c > 1 && unit(t) * c > w / 2) c /= 2 } return c }
  const can = (P, t) => P.coins >= t.need;
  const topTable = P => TABLES.filter(t => can(P, t)).pop();

  const LEAGUES = ['Ember league', 'Candle league', 'Campfire league', 'Torch league', 'Lava league', 'Comet league', 'Sun league'], WEEK = 7 * 864e5, MON = 4 * 864e5;
  const CUPS = [30, 15, 6, 2], CUPS2 = [24, 4]; // кубки за место; в паре — за победу и поражение
  const week = now => Math.floor((now - MON) / WEEK), weekEnd = w => MON + (w + 1) * WEEK;
  const dayKey = now => { const d = new Date(now); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() };
  const seedOf = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };

  // облик: герои, уборы, наборы карт, рубашки, столы, рамки, реакции. Цена в алмазах, 0 — есть сразу. Чего здесь нет, то дают за коллекции
  const LOOKS = {
    hero: { fox: 0, panda: 0, owl: 0, cat: 60, frog: 60, chick: 60, bear: 80, dog: 80, rabbit: 80, koala: 100, penguin: 100, tiger: 120, monkey: 120, robot: 150, wolf: 150, raccoon: 150, hedgehog: 150, elephant: 180, giraffe: 180, deer: 200, lion: 250 },
    hat: { none: 0, cap: 40, band: 40, beanie: 50, straw: 60, flower: 60, glasses: 80, party: 80, beret: 80, chef: 100, shades: 120, phones: 120, tophat: 150, pirate: 180, wizard: 200, crown: 400 },
    card: { classic: 0, white: 80, candy: 100, night: 150, gold: 400 },
    back: { flame: 0, wave: 60, leaf: 60, moon: 80, gold: 200 },
    felt: { dusk: 0, forest: 60, ocean: 80, ruby: 120, space: 180 },
    react: { happy: 0, wow: 0, sad: 0, sly: 0, like: 0, bamo: 0, heart: 40, zzz: 40, angry: 60, snow: 60, fire: 80, tomato: 80, clown: 100, bomb: 120, cash: 150, king: 200 },
    frame: { none: 0 }
  };
  // предметы, которые кидают в игроков. Роза и какашка есть всегда, остальные пачками по PACK: за монеты, за алмазы, из бонусов и пропуска. P.items — сколько осталось
  const TOSS = { rose: {}, coffee: { coins: 600 }, kiss: { coins: 1200 }, cake: { gems: 12 }, star: { gems: 16 }, rocket: { gems: 25 }, poop: {}, tomato: { coins: 600 }, egg: { coins: 1200 }, pie: { gems: 12 }, slipper: { gems: 16 }, water: { gems: 25 } }, PACK = 10, FREEB = ['rose', 'poop'];
  const items = P => P.items = P.items || {}, tossN = (P, id) => !TOSS[id] ? 0 : FREEB.includes(id) ? Infinity : items(P)[id] || 0;
  function tossUse(P, id) { if (!(tossN(P, id) > 0)) return false; if (!FREEB.includes(id)) items(P)[id]--; return true }
  const tossAdd = (P, id, n) => { items(P)[id] = Math.min(999, (items(P)[id] || 0) + n) };
  function tossBuy(P, id) { const x = TOSS[id]; if (!x || !(x.coins || x.gems) || P.coins < (x.coins || 0) || P.gems < (x.gems || 0)) return false; P.coins -= x.coins || 0; P.gems -= x.gems || 0; tossAdd(P, id, PACK); return true }
  // облик одной строкой: его видят остальные за столом. Рисует ART.hero, проверяет сервер
  const code = P => { const w = P.hat && P.hat !== 'none' ? P.hat : '', f = P.frame && P.frame !== 'none' ? P.frame : ''; return P.hero + (w || f ? '.' + w : '') + (f ? '.' + f : '') };
  const fresh = now => ({ v: 1, id: Math.floor(Math.random() * 1e9), coins: START.coins, gems: START.gems, hero: 'fox', hat: 'none', card: 'classic', frame: 'none', back: 'flame', felt: 'dusk', own: [], mail: [], box: [3], picks: 0, likes: 0, games: 0, wins: 0, best: 0, bestx: 1, table: 'spark', gift: 0, day: '', spun: '', spinads: 0, ads: 0, adday: '', firstday: '', tier: 0, week: -1, cups: 0, toss: 1, items: { tomato: 5, coffee: 5 }, snd: 1, mus: 1, vib: 1, pairs: 0, noads: 0, starter: 0, buys: [] });
  function daily(P, now) { const d = dayKey(now); if (P.adday !== d) { P.adday = d; P.ads = 0; P.spinads = 0 } return d }

  // деньги за партию: R — result движка, i — моё место за столом, n — сколько игроков. Меняет кошелёк, возвращает разбор
  function settle(P, t, R, i, now) {
    const d = daily(P, now), place = R.place[i], up = R.share[i] > 0, won = place === 0 && up, was = P.coins; let first = 0; const gain = Math.max(-P.coins, pay(t, R.share[i], R.x));
    if (won && P.firstday !== d) { P.firstday = d; first = FIRST_WIN }
    P.coins += gain + first; P.games++; if (won) P.wins++; if (gain > P.best) P.best = gain; const x = R.x * t.mult; if (won && x > P.bestx) P.bestx = x;
    const cups = (R.pairs ? CUPS2 : CUPS)[place] || 0; P.cups += cups;
    return { won, up, place, x, gain, first, cups, was, now: P.coins, fell: t.stake > 0 && P.coins < t.need };
  }
  const giftLeft = (P, now) => Math.max(0, P.gift + GIFT_MS - now);
  function gift(P, now) { if (giftLeft(P, now)) return 0; P.gift = now; P.coins += GIFT; return GIFT }
  // ролик за монеты: сумма зависит от стола, с которого игрок пришёл; не больше ADS в день
  const adsLeft = (P, now) => (daily(P, now), Math.max(0, ADS - P.ads));
  function adCoins(P, t, now) { if (!adsLeft(P, now)) return 0; P.ads++; P.coins += t.ad; return t.ad }
  const spins = (P, now) => { const d = daily(P, now); return { free: P.spun !== d, ad: P.spun === d && (P.spinads || 0) < SPINS, left: SPINS - (P.spinads || 0) } };
  function roll1(P, r) { let x = (r || Math.random)() * 100, i = 0; while (i < WHEEL.length - 1 && (x -= WHEEL[i].p) >= 0) i++; P.coins += WHEEL[i].coins || 0; P.gems += WHEEL[i].gems || 0; if (WHEEL[i].box) (P.box = P.box || []).push(WHEEL[i].box); return Object.assign({ i }, WHEEL[i]) }
  function spin(P, now, r) {
    const s = spins(P, now), d = dayKey(now); if (!s.free && !s.ad) return null; if (s.free) P.spun = d; else P.spinads = (P.spinads || 0) + 1;
    return roll1(P, r);
  }

  // лига недели: места занимают только живые игроки, таблицу и переходы считает сервер (net.js, supabase/bamo.sql)
  // пятница: дорогой облик (от DEAR алмазов) на OFF процентов дешевле, в остальные дни цена обычная
  const OFF = 30, DEAR = 150, friday = now => new Date(now).getDay() === 5, full = (kind, id) => LOOKS[kind] && LOOKS[kind][id], price = (kind, id, now) => { const c = full(kind, id); return c >= DEAR && now && friday(now) ? Math.round(c * (100 - OFF) / 500) * 5 : c };
  const owns = (P, kind, id) => full(kind, id) === 0 || P.own.includes(kind + ':' + id);
  function buy(P, kind, id, now) { const c = price(kind, id, now); if (c == null || owns(P, kind, id) || P.gems < c) return false; P.gems -= c; P.own.push(kind + ':' + id); return true }

  const M = { TABLES, WHEEL, SPINS, START, GIFT, GIFT_MS, FIRST_WIN, ADS, LEAGUES, CUPS, CUPS2, LOOKS, unit, pay, table, capFor, can, topTable, week, weekEnd, dayKey, fresh, daily, settle, giftLeft, gift, adsLeft, adCoins, spins, spin, roll1, TOSS, PACK, FREEB, tossN, tossUse, tossAdd, tossBuy, OFF, DEAR, friday, full, price, owns, buy, code, seedOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.META = M;
})(typeof window !== 'undefined' ? window : globalThis);
