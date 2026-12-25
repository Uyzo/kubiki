// Twoleaf: правила жизни питомца. Чистые функции без экрана и сети: то же самое считает сервер (pet-app/supabase/pet.sql).
// Питомец никогда не умирает и не убегает: без ухода он грустит, листья опускаются, и всё.
(function (root) {
  'use strict';
  const H = 3600e3;
  // убывание в час; во сне всё, кроме отдыха, убывает втрое медленнее
  const RATE = { food: 5, joy: 4, clean: 2.5, rest: 4.5 }, SLEEP_K = 1 / 3, REST_UP = 25;
  const STATS = ['food', 'joy', 'clean', 'rest'];
  const XP = [0, 60, 300, 800, 1800];           // малыш, ребёнок, подросток, взрослый, «готов в сад»
  const BLOOM_XP = 40, BLOOM_COINS = 30;
  const clamp = v => Math.max(0, Math.min(100, v));

  const dayOf = (now, tz) => new Date(now - (tz || 0) * 60e3).toISOString().slice(0, 10); // tz — как getTimezoneOffset()
  function create(kind, name, now, tz) {
    return { v: 1, kind, name, born: now, xp: 0, flowers: 0, food: 40, joy: 50, clean: 55, rest: 70, t: now, sleep: false, day: dayOf(now, tz), a: [], b: [], tz: tz || 0, wear: {}, room: 'cozy', best: {}, duo: false };
  }
  // пересчитать показатели на момент now и сменить день, если наступил новый
  function settle(p, now) {
    const h = Math.max(0, (now - p.t) / H), k = p.sleep ? SLEEP_K : 1, q = Object.assign({}, p);
    q.food = clamp(p.food - RATE.food * k * h); q.joy = clamp(p.joy - RATE.joy * k * h); q.clean = clamp(p.clean - RATE.clean * k * h);
    q.rest = clamp(p.sleep ? p.rest + REST_UP * h : p.rest - RATE.rest * h);
    q.t = Math.max(now, p.t);
    const d = dayOf(now, p.tz); if (d > p.day) { q.day = d; q.a = []; q.b = [] }
    return q;
  }
  // горят ли листья: вдвоём — каждый хозяин зажигает свой первым же уходом; один — первый уход и три разных ухода
  function leaves(p) { return p.duo ? [p.a.length > 0, p.b.length > 0] : [p.a.length > 0, new Set(p.a).size >= 3] }
  const stage = p => { let i = 0; while (i < 3 && p.xp >= XP[i + 1]) i++; return i };
  const progress = p => { const i = stage(p), lo = XP[i], hi = XP[i + 1]; return Math.min(1, (p.xp - lo) / (hi - lo)) };
  const ready = p => p.xp >= XP[4];

  // уход. kind: feed (add: {food, joy}), wash, play (score 0–100), pat, sleep, wake; who: 0 | 1
  function act(p0, kind, who, now, arg) {
    const p = settle(p0, now), before = leaves(p), sum = STATS.reduce((s, k) => s + p[k], 0);
    arg = arg || {};
    if (kind === 'feed') { p.food = clamp(p.food + Math.min(60, arg.food || 0)); p.joy = clamp(p.joy + Math.min(30, arg.joy || 0)); p.sleep = false }
    else if (kind === 'wash') { p.clean = 100; p.sleep = false }
    else if (kind === 'play') { p.joy = clamp(p.joy + 15 + Math.min(35, arg.score || 0)); p.sleep = false }
    else if (kind === 'pat') { p.joy = clamp(p.joy + 4) }
    else if (kind === 'sleep') p.sleep = true;
    else if (kind === 'wake') p.sleep = false;
    else return { p, gain: 0, bloom: false };
    const gain = Math.max(0, Math.round((STATS.reduce((s, k) => s + p[k], 0) - sum) * .15));
    if (kind !== 'wake') { const list = who ? 'b' : 'a'; if (!p[list].includes(kind)) p[list] = p[list].concat(kind) }
    p.xp += gain;
    const after = leaves(p), bloom = after[0] && after[1] && !(before[0] && before[1]);
    if (bloom) { p.flowers++; p.xp += BLOOM_XP }
    return { p, gain: gain + (bloom ? BLOOM_XP : 0), bloom };
  }
  function mood(p) {
    if (p.sleep) return 'sleep';
    const lo = Math.min(p.food, p.joy, p.clean, p.rest);
    if (p.food < 25) return 'hungry';
    if (lo < 15) return 'sad';
    return lo < 45 ? 'ok' : 'happy';
  }
  // чего хочет больше всего (для подсказки и уведомлений)
  function need(p) {
    const o = [['food', p.food], ['clean', p.clean], ['rest', p.rest], ['joy', p.joy]].sort((x, y) => x[1] - y[1])[0];
    return o[1] < 50 ? o[0] : null;
  }
  const api = { RATE, XP, STATS, BLOOM_XP, BLOOM_COINS, create, settle, leaves, stage, progress, ready, act, mood, need, dayOf };
  root.Core = api; if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
