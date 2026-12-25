// Проверка монет, магазина и лиг: node pie/tests/check-meta.js
'use strict';
const M = require('../meta.js'), A = require('assert'), t0 = Date.UTC(2026, 11, 28); // понедельник
A.strictEqual(new Date(M.weekEnd(M.week(t0)) - M.WEEK).getUTCDay(), 1); A.strictEqual(M.week(t0 - 1) + 1, M.week(t0));
const P = M.fresh(); P.id = 7; A.strictEqual(M.roll(P, t0), null); let T = M.table(P, t0 + 3 * 864e5);
A.strictEqual(T.length, 30); A.strictEqual(T.filter(x => x.me).length, 1); A(T.every((x, i) => !i || T[i - 1].cups >= x.cups)); A.strictEqual(new Set(T.map(x => x.name)).size, 30); A.strictEqual(T.filter(x => x.zone === 'up').length, 7); A(!T.some(x => x.zone === 'down'), 'ниже первой лиги некуда');
A.deepStrictEqual(T, M.table(P, t0 + 3 * 864e5)); const e = M.table(P, t0 + 6 * 864e5); for (const x of T) if (x.bot) A(e.find(y => y.name === x.name).cups >= x.cups, 'кубки ботов не убывают');
// риск: удвоение и потеря, лишних кубков не возникает
let r = M.finish(P, 1, t0); A.strictEqual(P.cups, 30); A(r.first && r.coins === 100); A(M.stake(P, r)); A.strictEqual(P.cups, 0); A(!M.stake(P, r));
r = M.finish(P, 2, t0); A.strictEqual(P.cups, 15 + 60); A(r.doubled); A(M.stake(P, r)); r = M.finish(P, 4, t0); A.strictEqual(P.cups, 3); A.strictEqual(r.lost, 75); A(!M.stake(P, r));
// магазин
P.coins = 200; A(!M.buy(P, 'throw', 'cow')); A(M.buy(P, 'throw', 'fish')); A.strictEqual(P.coins, 0); A(!M.buy(P, 'throw', 'fish')); A(!M.buy(P, 'throw', 'nope'));
// недели: чемпион поднимается, без кубков ничего не меняется, внизу вылетает
P.cups = 1e5; let k = M.roll(P, t0 + M.WEEK); A.strictEqual(k.place, 1); A.strictEqual(P.tier, 1); A.strictEqual(k.coins, 400); A.strictEqual(P.cups, 0);
P.cups = 1; k = M.roll(P, t0 + 2 * M.WEEK); A.strictEqual(k.to, 0); A.strictEqual(M.roll(P, t0 + 5 * M.WEEK), null);
// сколько кубков нужно на 7-е место в каждой лиге
const need = M.LEAGUES.map((_, tier) => { let s = 0; for (let i = 0; i < 200; i++) s += M.table(Object.assign(M.fresh(), { id: i, tier, week: M.week(t0) }), M.weekEnd(M.week(t0)))[6].cups; return Math.round(s / 200) });
console.log('кубков на 7-е место по лигам:', need.join(', '), '· в среднем за партию ~14, партий в неделю:', need.map(x => Math.round(x / 14)).join(', ')); console.log('монеты и лиги в порядке');
