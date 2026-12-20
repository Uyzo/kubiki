// Проверка уровней «Выхода»: node vyhod/tests/check-levels.js [файл уровней]
// Для каждого уровня: поле корректно, решатель находит решение за par ходов,
// и каждый ход лучшего решения делается одним движением пальца по прямой (логика dragStep из игры).
'use strict';
const path = require('path'), fs = require('fs');
const dir = path.join(__dirname, '..');
const VG = require(path.join(dir, 'gen.js'));

function reachFull(L, pos, i) { // как reachFull в игре
  const o = VG.occ(L, pos, i), b = L.blocks[i], out = [pos[i]], exits = [], seen = new Set([pos[i].join()]), st = [pos[i]];
  while (st.length) { const [y, x] = st.pop();
    for (const [dy, dx] of [[1,0],[-1,0],[0,1],[0,-1]]) { const n = [y + dy, x + dx], k = n.join(); if (seen.has(k)) continue; seen.add(k);
      if (!VG.fits(L, o, b.cells, n[0], n[1])) continue;
      if (VG.exitAt(L, b, n[0], n[1])) { exits.push(n); continue; }
      out.push(n); st.push(n); } }
  return { out, exits };
}
function structure(L) {
  const e = [], o = new Array(L.w * L.h).fill(-1);
  (L.walls || []).forEach(k => { if (k < 0 || k >= L.w * L.h) e.push('стена вне поля'); o[k] = 99; });
  L.blocks.forEach((b, i) => { for (const [y, x] of b.cells) { const yy = b.y + y, xx = b.x + x;
    if (yy < 0 || xx < 0 || yy >= L.h || xx >= L.w) { e.push('блок ' + i + ' вне поля'); continue; }
    if (o[yy * L.w + xx] !== -1) e.push('блок ' + i + ' наложен на ' + o[yy * L.w + xx]); o[yy * L.w + xx] = i; } });
  for (const c of new Set(L.blocks.map(b => b.c))) if (!L.gates.some(g => g.c === c)) e.push('нет ворот цвета ' + c);
  L.gates.forEach((g, i) => { const span = g.side === 'T' || g.side === 'B' ? L.w : L.h;
    if (g.a < 0 || g.b >= span || g.a > g.b) e.push('ворота ' + i + ' вне края');
    L.gates.forEach((h, j) => { if (j > i && h.side === g.side && !(h.b < g.a || h.a > g.b)) e.push('ворота ' + i + ' и ' + j + ' пересекаются'); }); });
  L.blocks.forEach((b, i) => { if (VG.exitAt(L, b, b.y, b.x)) e.push('блок ' + i + ' уже стоит в воротах'); });
  return e;
}
// лучшее решение ходами игры: перетаскивание на клетку или в ворота; уйти в ворота всегда выгодно, поэтому делаем это сразу
function bestPath(L, limit) {
  const n = L.blocks.length, key = p => p.map(q => q ? q.join(':') : 'x').join(',');
  const exitAll = (p, ms) => { let a = true; while (a) { a = false; for (let i = 0; i < n; i++) { if (!p[i]) continue; const r = reachFull(L, p, i);
    if (r.exits.length) { ms.push({ p: p.slice(), i, t: r.exits[0], exit: true }); p[i] = null; a = true; } } } };
  const start = L.blocks.map(b => [b.y, b.x]), m0 = []; exitAll(start, m0); if (start.every(v => !v)) return m0;
  const seen = new Set([key(start)]); let fr = [[start, m0]];
  while (fr.length) { const nx = [];
    for (const [p, ms] of fr) for (let i = 0; i < n; i++) { if (!p[i]) continue;
      for (const t of reachFull(L, p, i).out.slice(1)) { const q = p.slice(); q[i] = t; const k = key(q); if (seen.has(k)) continue; seen.add(k);
        const m = ms.concat([{ p: p.slice(), i, t, exit: false }]); exitAll(q, m); if (q.every(v => !v)) return m; nx.push([q, m]);
        if (seen.size > limit) return null; } }
    fr = nx; }
  return null;
}
function draggable(L, mv) { // палец идёт по прямой от блока к цели
  const R = reachFull(L, mv.p, mv.i), ok = new Set(R.out.concat(R.exits).map(q => q.join())), ex = new Set(R.exits.map(q => q.join()));
  const from = mv.p[mv.i]; let c = from.slice();
  for (let s = 1; s <= 30; s++) { const ty = from[0] + (mv.t[0] - from[0]) * s / 30, tx = from[1] + (mv.t[1] - from[1]) * s / 30;
    c = VG.dragStep(c, ok, ex, p => (p[0] - ty) ** 2 + (p[1] - tx) ** 2); }
  return mv.exit ? ex.has(c.join()) : c.join() === mv.t.join();
}
function checkLevel(L) {
  const e = structure(L); if (e.length) return e;
  const par = VG.solve(L, 400000);
  if (par <= 0) return ['не проходится (решатель: ' + par + ')'];
  if (par !== L.par) e.push('в уровне par ' + L.par + ', а решатель находит ' + par);
  const m = bestPath(L, 400000);
  if (!m) e.push('не найден путь для проверки пальцем');
  else { if (m.length !== par) e.push('путь ' + m.length + ' ходов, а par ' + par);
    const bad = m.filter(mv => !draggable(L, mv)).length; if (bad) e.push(bad + ' из ' + m.length + ' ходов не делаются одним движением пальца'); }
  return e;
}
module.exports = { checkLevel, reachFull, bestPath, draggable };
if (require.main === module) {
  const files = process.argv.slice(2).length ? process.argv.slice(2) : [path.join(dir, 'levels.js')];
  const packs = new Function(files.map(f => fs.readFileSync(f, 'utf8')).join(';\n') + ';return {LEVELS:typeof LEVELS!=="undefined"?LEVELS:[],DAILY:typeof DAILY!=="undefined"?DAILY:[]}')();
  let bad = 0, n = 0;
  // SHARD=k/m — проверить только каждый m-й уровень со сдвигом k (для параллельного запуска)
  const [sk, sm] = (process.env.SHARD || '0/1').split('/').map(Number); let idx = 0;
  for (const [nm, list] of [['L', packs.LEVELS], ['D', packs.DAILY]]) list.forEach((L, k) => { if (idx++ % sm !== sk) return; n++; const e = checkLevel(L); if (e.length) { bad++; console.log(nm + (k + 1) + ': ' + e.join('; ')); } });
  console.log('Проверено уровней: ' + n + ', с ошибками: ' + bad);
  process.exit(bad ? 1 : 0);
}
