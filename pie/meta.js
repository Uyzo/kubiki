// Pie or Lie: монеты, магазин, лиги. Чистая логика без экрана (проверяется в tests/check-meta.js).
// Правило магазина: продаём только вид. Всё из каталога можно взять и за монеты из игры. Кубки лиги не продаются никогда.
(function (root) {
  'use strict';
  const rng = (root.PIE || (typeof require !== 'undefined' && require('./engine.js'))).rng;
  const COINS = [0, 40, 25, 15, 8], CUPS = [0, 30, 15, 8, 3], FIRST_WIN = 60;
  const HERO = { crumb: 0, dill: 0, yolko: 0, onny: 300, bao: 300, moka: 400, samsa: 500, chedda: 500, sprinks: 700, avo: 700, king: 1500 };
  const THROW = { pie: 0, melon: 200, fish: 200, slime: 400, cherry: 400, jelly: 700, disco: 900, cow: 1100, piano: 1400 };
  // лиги: 7 ступеней, неделя с понедельника (UTC), в группе 30 мест, 7 вверх, 7 вниз
  const LEAGUES = ['Crumb league', 'Cookie league', 'Muffin league', 'Donut league', 'Pie league', 'Cake league', 'Royal league'], SIZE = 30, MOVE = 7, WEEK = 7 * 864e5, MON = 4 * 864e5; // 5 января 1970 — понедельник
  const TOP = [0, 300, 200, 120];
  const week = now => Math.floor((now - MON) / WEEK), weekEnd = w => MON + (w + 1) * WEEK;
  const fresh = () => ({ hero: 'crumb', thr: 'pie', level: 1, games: 0, wins: 0, snd: 1, coins: 100, heroes: ['crumb', 'dill', 'yolko'], thrs: ['pie'], tier: 0, week: -1, cups: 0, id: Math.floor(Math.random() * 1e9), risk: 0, day: '', gift: '', noads: 0, best: 0, badges: {} });
  const dayKey = now => { const d = new Date(now); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() };
  const seedOf = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };

  const NAMES = 'Biscotti Waffles Nacho Pretzel Mochi Churro Taco Pancake Noodle Peanut Pepper Olive Ginger Toffee Truffle Brioche Cannoli Falafel Kimchi Lychee Mango Nori Pesto Quiche Ravioli Sesame Tofu Udon Wasabi Yam Bagel Caramel Cocoa Dumpling Fudge Gelato Honey Jam Kebab Lasagna Maple Nougat Papaya Radish Saffron Tamale Vanilla Walnut Zucchini Basil'.split(' ');
  // таблица группы: 29 ботов, их кубки растут в течение недели; у одного игрока на одной неделе таблица всегда одинаковая
  function table(P, now) {
    const w = P.week, r = rng(seedOf(P.id + ':' + w + ':' + P.tier)), part = Math.max(0, Math.min(1, (now - (weekEnd(w) - WEEK)) / WEEK)), nm = NAMES.slice(), heroes = Object.keys(HERO), rows = [];
    for (let i = 0; i < SIZE - 1; i++) {
      const goal = Math.round((12 + 330 * Math.pow(r(), 1.7)) * Math.pow(1.28, P.tier)), pace = .7 + r() * .6, name = nm.splice(Math.floor(r() * nm.length), 1)[0], hero = heroes[Math.floor(r() * heroes.length)];
      rows.push({ name, hero, bot: true, cups: Math.floor(goal * Math.pow(part, pace)) });
    }
    rows.push({ me: true, hero: P.hero, cups: P.cups });
    rows.sort((a, b) => b.cups - a.cups || (b.me ? 1 : 0) - (a.me ? 1 : 0)); rows.forEach((x, i) => { x.place = i + 1; x.zone = i < MOVE && P.tier < LEAGUES.length - 1 ? 'up' : i >= SIZE - MOVE && P.tier > 0 ? 'down' : '' });
    return rows;
  }
  // открыть неделю; если прошлая закончилась — подвести итог. Возвращает итог или null
  function roll(P, now) {
    const w = week(now); if (P.week === w) return null; let res = null;
    if (P.week >= 0 && P.week < w && P.cups > 0) {
      const me = table(P, weekEnd(P.week)).find(x => x.me), from = P.tier;
      if (me.zone === 'up') P.tier++; else if (me.zone === 'down') P.tier--;
      const coins = (TOP[me.place] || 0) + (me.zone === 'up' ? 100 : 0); P.coins += coins; if (me.place <= 3) P.badges[from] = Math.min(P.badges[from] || 9, me.place);
      res = { place: me.place, from, to: P.tier, coins };
    }
    P.week = w; P.cups = 0; P.risk = 0; P.best = Math.max(P.best || 0, P.tier); return res;
  }
  // итог партии. risk — кубки прошлой победы, поставленные на эту партию: 1–2 место удваивает, иначе сгорают
  function finish(P, place, now) {
    const old = P.risk || 0, won = place <= 2, cups = CUPS[place], day = dayKey(now), first = place === 1 && P.day !== day;
    let gain = cups; if (old) gain += won ? old * 2 : 0; P.risk = 0; P.cups += gain; P.games++; if (place === 1) P.wins++;
    let coins = COINS[place]; if (first) { P.day = day; coins += FIRST_WIN } P.coins += coins;
    return { place, cups, gain, coins, first, old, doubled: !!old && won, lost: old && !won ? old : 0, can: won ? gain : 0 };
  }
  // поставить только что выигранные кубки на следующую партию
  function stake(P, r) { if (!r.can || P.risk || P.cups < r.can) return false; P.cups -= r.can; P.risk = r.can; return true }
  const price = (kind, id) => (kind === 'hero' ? HERO : THROW)[id], owns = (P, kind, id) => (kind === 'hero' ? P.heroes : P.thrs).includes(id);
  function give(P, kind, id) { if (!owns(P, kind, id)) (kind === 'hero' ? P.heroes : P.thrs).push(id) }
  function buy(P, kind, id) { const c = price(kind, id); if (c == null || owns(P, kind, id) || P.coins < c) return false; P.coins -= c; give(P, kind, id); return true }
  // бросок дня: один платный на одну партию бесплатно
  function trial(P, now) { const d = dayKey(now), l = Object.keys(THROW).filter(t => !P.thrs.includes(t)); return l.length ? { id: l[seedOf(d + P.id) % l.length], used: P.gift === d } : null }
  const M = { COINS, CUPS, HERO, THROW, LEAGUES, SIZE, MOVE, WEEK, week, weekEnd, fresh, dayKey, table, roll, finish, stake, price, owns, give, buy, trial };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.META = M;
})(typeof window !== 'undefined' ? window : globalThis);
