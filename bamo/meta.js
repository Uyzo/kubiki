// Bamo: кошелёк, столы, колесо, лиги, магазин. Чистая логика без экрана (tests/check-meta.js, tests/economy.js).
// Правила честности, их нельзя ослаблять без решения владельца:
//  • за партию нельзя потерять больше половины кошелька (capFor);
//  • в режиме Rookie играют всегда, даже с нулём монет;
//  • попытки колеса не продаются, шансы колеса и паков карт показаны игроку; выигрыш не выводится.
(function (root) {
  'use strict';
  const E = root.HOT || (typeof require !== 'undefined' && require('./engine.js')), rng = E.rng;
  // stake — ставка, need — сколько монет пускает за стол, cap — предел множителя, ad — монет за ролик, k — «во сколько раз горячее» первого стола
  const TABLES = [
    { id: 'warm', name: 'Rookie', stake: 0, need: 0, cap: 8, ad: 150, k: 0, free: 5, level: 1 },
    { id: 'spark', name: 'Classic', stake: 10, need: 200, cap: 16, ad: 150, k: 1, level: 1 },
    { id: 'flame', name: 'Pro', stake: 50, need: 1500, cap: 16, ad: 600, k: 5, level: 2 },
    { id: 'blaze', name: 'Master', stake: 250, need: 9000, cap: 32, ad: 2500, k: 25, level: 2 },
    { id: 'inferno', name: 'Legend', stake: 1000, need: 45000, cap: 64, ad: 5000, k: 100, level: 3 }
  ];
  const FEE = .05, START = { coins: 1000, gems: 30 }, GIFT = 150, GIFT_MS = 4 * 36e5, FIRST_WIN = 200, ADS = 5, WORST = E.SHARE[3];
  const SPINS = 6; // попыток колеса за ролик в день, сверх одной бесплатной
  const WHEEL = [{ coins: 100, p: 28 }, { coins: 300, p: 20 }, { gems: 5, p: 6 }, { coins: 200, p: 24 }, { box: 2, p: 4 }, { coins: 500, p: 12 }, { coins: 1000, p: 4 }, { coins: 3000, p: 2 }]; // box — серебряный бонус с картами
  const table = id => TABLES.find(t => t.id === id);
  // предел множителя для партии: худшее место не дороже половины самого тонкого кошелька среди живых игроков
  function capFor(t, wallets) { let c = t.cap; if (t.stake) { const w = Math.min(...wallets); while (c > 1 && WORST * t.stake * c > w / 2) c /= 2 } return c }
  const can = (P, t) => P.coins >= t.need;
  const topTable = P => TABLES.filter(t => can(P, t)).pop();

  const LEAGUES = ['Ember league', 'Candle league', 'Campfire league', 'Torch league', 'Lava league', 'Comet league', 'Sun league'], WEEK = 7 * 864e5, MON = 4 * 864e5;
  const CUPS = [30, 15, 6, 2]; // кубки за место
  const week = now => Math.floor((now - MON) / WEEK), weekEnd = w => MON + (w + 1) * WEEK;
  const dayKey = now => { const d = new Date(now); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() };
  const seedOf = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };

  // вид: рубашки, столы, герои. Цена в алмазах, 0 — есть сразу
  const LOOKS = {
    hero: { fox: 0, panda: 0, owl: 0, cat: 60, frog: 60, bear: 80, tiger: 120, robot: 150 },
    back: { flame: 0, wave: 60, leaf: 60, moon: 80, gold: 200 },
    felt: { dusk: 0, forest: 60, ocean: 80, ruby: 120, space: 180 }
  };
  const fresh = now => ({ v: 1, id: Math.floor(Math.random() * 1e9), coins: START.coins, gems: START.gems, hero: 'fox', back: 'flame', felt: 'dusk', own: [], box: [3], picks: 0, likes: 0, games: 0, wins: 0, best: 0, bestx: 1, table: 'spark', gift: 0, day: '', spun: '', spinads: 0, ads: 0, adday: '', firstday: '', tier: 0, week: -1, cups: 0, snd: 1, noads: 0, starter: 0 });
  function daily(P, now) { const d = dayKey(now); if (P.adday !== d) { P.adday = d; P.ads = 0; P.spinads = 0 } return d }

  // деньги за партию: R — result движка, i — моё место за столом, n — сколько игроков. Меняет кошелёк, возвращает разбор
  function settle(P, t, R, i, now) {
    const d = daily(P, now), won = R.winner === i, place = R.order.indexOf(i), was = P.coins; let gain = 0, fee = 0, first = 0;
    if (t.stake) {
      if (won) { const pot = 3 * t.stake * R.x; fee = Math.floor(pot * FEE); gain = pot - fee } // доли всегда в сумме дают 3
      else gain = -Math.min(P.coins, Math.round(R.share[i] * t.stake * R.x));
    } else if (won) gain = 3 * t.free * R.x; // за бесплатным столом платит игра
    if (won && P.firstday !== d) { P.firstday = d; first = FIRST_WIN }
    P.coins += gain + first; P.games++; if (won) P.wins++; if (gain > P.best) P.best = gain; if (won && R.x > P.bestx) P.bestx = R.x;
    const cups = CUPS[place] || 0; P.cups += cups;
    return { won, place, x: R.x, gain, fee, first, cups, was, now: P.coins, fell: t.stake > 0 && P.coins < t.need };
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

  // лига недели: места занимают только живые игроки, таблицу и переходы считает сервер (net.js, supabase/007_bamo.sql)
  const price = (kind, id) => LOOKS[kind] && LOOKS[kind][id], owns = (P, kind, id) => price(kind, id) === 0 || P.own.includes(kind + ':' + id);
  function buy(P, kind, id) { const c = price(kind, id); if (c == null || owns(P, kind, id) || P.gems < c) return false; P.gems -= c; P.own.push(kind + ':' + id); return true }

  const M = { TABLES, WHEEL, SPINS, FEE, START, GIFT, GIFT_MS, FIRST_WIN, ADS, LEAGUES, CUPS, LOOKS, table, capFor, can, topTable, week, weekEnd, dayKey, fresh, daily, settle, giftLeft, gift, adsLeft, adCoins, spins, spin, roll1, price, owns, buy, seedOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.META = M;
})(typeof window !== 'undefined' ? window : globalThis);
