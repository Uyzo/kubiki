// «Кубики: Выход» — генератор уровней и решатель (одни и те же правила в игре и при генерации).
// Правила: блоки двигаются по клеткам (перетаскиванием), упираясь в стены и другие блоки.
// Блок уходит, когда касается края поля в выходе своего цвета и целиком помещается в ширину выхода.
(function (root) {
  const SHAPES = [
    [[0,0]], [[0,0],[0,1]], [[0,0],[1,0]], [[0,0],[0,1],[0,2]], [[0,0],[1,0],[2,0]],
    [[0,0],[0,1],[1,0],[1,1]], [[0,0],[1,0],[1,1]], [[0,0],[0,1],[1,0]], [[0,1],[1,0],[1,1]], [[0,0],[0,1],[1,1]],
    [[0,0],[1,0],[2,0],[2,1]], [[0,0],[0,1],[0,2],[1,0]], [[0,0],[0,1],[0,2],[1,1]], [[0,0],[0,1],[1,1],[1,2]]
  ];
  const COLORS = 6;

  function mb(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const bbox = cells => { let y0 = 99, y1 = -1, x0 = 99, x1 = -1; for (const [y, x] of cells) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); } return { y0, y1, x0, x1, h: y1 - y0 + 1, w: x1 - x0 + 1 }; };
  const rot = cells => { const b = bbox(cells); return cells.map(([y, x]) => [x - b.x0, b.y1 - y]); };

  // поле: occupancy (индекс блока или -1); wall — непроходимые клетки
  function occ(L, pos, skip) {
    const o = new Int8Array(L.w * L.h).fill(-1);
    (L.walls || []).forEach(k => { o[k] = 99; });
    L.blocks.forEach((b, i) => { if (i === skip || !pos[i]) return; for (const [y, x] of b.cells) o[(pos[i][0] + y) * L.w + pos[i][1] + x] = i; });
    return o;
  }
  function fits(L, o, cells, y, x) {
    for (const [dy, dx] of cells) { const yy = y + dy, xx = x + dx; if (yy < 0 || xx < 0 || yy >= L.h || xx >= L.w || o[yy * L.w + xx] !== -1) return false; }
    return true;
  }
  // уходит ли блок в позиции (y,x): касается края в выходе своего цвета и помещается в его ширину
  function exitAt(L, b, y, x) {
    const bb = bbox(b.cells); const Y0 = y + bb.y0, Y1 = y + bb.y1, X0 = x + bb.x0, X1 = x + bb.x1;
    for (const g of L.gates) {
      if (g.c !== b.c) continue;
      if (g.side === 'T' && Y0 === 0 && X0 >= g.a && X1 <= g.b) return g;
      if (g.side === 'B' && Y1 === L.h - 1 && X0 >= g.a && X1 <= g.b) return g;
      if (g.side === 'L' && X0 === 0 && Y0 >= g.a && Y1 <= g.b) return g;
      if (g.side === 'R' && X1 === L.w - 1 && Y0 >= g.a && Y1 <= g.b) return g;
    }
    return null;
  }
  // все позиции, куда блок i доезжает за одно перетаскивание; exit — можно ли уйти
  function reach(L, pos, i) {
    const o = occ(L, pos, i), b = L.blocks[i], seen = new Set(), out = []; let exit = false;
    const st = [pos[i]]; seen.add((pos[i][0] + 8) * 64 + pos[i][1] + 8);
    while (st.length) {
      const [y, x] = st.pop();
      for (const [dy, dx] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const ny = y + dy, nx = x + dx, key = (ny + 8) * 64 + nx + 8;
        if (seen.has(key)) continue; seen.add(key);
        if (!fits(L, o, b.cells, ny, nx)) continue;
        if (exitAt(L, b, ny, nx)) { exit = true; continue; }
        out.push([ny, nx]); st.push([ny, nx]);
      }
    }
    return { out, exit };
  }
  // поиск в ширину: наименьшее число перетаскиваний, чтобы вывести все блоки.
  // Вывести блок никогда не вредно (только освобождает место), поэтому выход делаем сразу, без ветвления.
  function exitAll(L, p) {
    let d = 0, again = true;
    while (again) { again = false; for (let i = 0; i < p.length; i++) if (p[i] && reach(L, p, i).exit) { p[i] = null; d++; again = true; } }
    return d;
  }
  function solve(L, limit = 150000) {
    const n = L.blocks.length, key = p => p.map(q => q ? q[0] * 16 + q[1] : 'x').join(',');
    const start = L.blocks.map(b => [b.y, b.x]);
    let base = exitAll(L, start); if (start.every(v => !v)) return base;
    const seen = new Set([key(start)]); let frontier = [[start, base]];
    while (frontier.length) {
      const next = [];
      for (const [p, d] of frontier) {
        for (let i = 0; i < n; i++) {
          if (!p[i]) continue;
          for (const t of reach(L, p, i).out) {
            const q = p.slice(); q[i] = t; const k = key(q); if (seen.has(k)) continue; seen.add(k);
            const e = exitAll(L, q); if (q.every(v => !v)) return d + 1 + e;
            next.push([q, d + 1 + e]);
            if (seen.size > limit) return -1;
          }
        }
      }
      frontier = next;
    }
    return 0;
  }

  // одна попытка: случайное поле по зерну и сложности (0..1); возвращает уровень с par или null
  function attempt(seed, diff, limit) {
    const R = mb(seed), ri = n => Math.floor(R() * n);
    const w = 5 + ri(2) + (diff > 0.5 ? 1 : 0), h = 6 + ri(2) + (diff > 0.6 ? 1 : 0);
    const nBlocks = Math.min(9, 3 + Math.round(diff * 5) + ri(2));
    const nColors = Math.min(COLORS, 2 + Math.round(diff * 3));
    const colors = []; while (colors.length < nColors) { const c = ri(COLORS); if (!colors.includes(c)) colors.push(c); }
    const L = { w, h, blocks: [], gates: [], walls: [] };
    const nWalls = diff > 0.35 ? ri(1 + Math.round(diff * 3)) : 0;
    for (let k = 0; k < nWalls; k++) L.walls.push((1 + ri(h - 2)) * w + 1 + ri(w - 2));
    for (let k = 0; k < nBlocks; k++) {
      let cells = SHAPES[ri(diff < 0.25 ? 6 : SHAPES.length)]; for (let r = ri(4); r > 0; r--) cells = rot(cells);
      const c = colors[k % nColors]; let placed = false;
      for (let t = 0; t < 60 && !placed; t++) {
        const bb = bbox(cells), y = ri(h - bb.h + 1), x = ri(w - bb.w + 1);
        if (fits(L, occ(L, L.blocks.map(b => [b.y, b.x]), -1), cells, y, x)) { L.blocks.push({ cells, c, y, x }); placed = true; }
      }
      if (!placed) return null;
    }
    const used = { T: [], B: [], L: [], R: [] };
    for (const c of colors) {
      const bs = L.blocks.filter(b => b.c === c); if (!bs.length) continue;
      let gate = null;
      for (let t = 0; t < 40 && !gate; t++) {
        const side = 'TBLR'[ri(4)], horiz = side === 'T' || side === 'B', span = horiz ? w : h;
        const need = Math.max(...bs.map(b => horiz ? bbox(b.cells).w : bbox(b.cells).h));
        const len = Math.min(span, need + ri(2)); const a = ri(span - len + 1), b = a + len - 1;
        if (used[side].some(([u0, u1]) => !(b < u0 - 1 || a > u1 + 1))) continue;
        used[side].push([a, b]); gate = { side, a, b, c };
      }
      if (!gate) return null;
      L.gates.push(gate);
    }
    if (L.blocks.some(b => exitAt(L, b, b.y, b.x))) return null;
    const par = solve(L, limit || 40000);
    if (par <= 0) return null;
    L.par = par; L.seed = seed; L.extra = par - L.blocks.length;
    return L;
  }
  const wantExtra = diff => Math.round(diff * 6);
  // уровень по зерну: перебираем попытки, берём ту, где «ходов на расчистку» ближе всего к нужному
  function generate(seed, diff, ms) {
    const t0 = Date.now(), want = wantExtra(diff); let best = null, bd = 1e9;
    for (let k = 0; k < 5000 && Date.now() - t0 < (ms || 20000); k++) {
      const L = attempt(seed * 7919 + k, diff); if (!L) continue;
      const d = Math.abs(L.extra - want) + (L.extra < want ? 0.5 : 0);
      if (d < bd) { bd = d; best = L; if (d === 0) break; }
    }
    return best;
  }


  // Шаг перетаскивания: куда встаёт блок, когда палец в точке, расстояние до которой D(p).
  // ok — клетки, куда блок доезжает за одно перетаскивание (вместе с воротами), ex — клетки у ворот.
  // 1) блок идёт за пальцем по соседним клеткам и упирается в препятствия;
  // 2) если упёрся, а палец уже над доступной клеткой, блок идёт туда кратчайшим путём (обход стены);
  // 3) у ворот блок только ждёт отпускания и отходит назад, если палец ушёл.
  const DIRS = [[1,0],[-1,0],[0,1],[0,-1]];
  function dragStep(c, ok, ex, D) {
    for (let k = 0; k < 40; k++) {
      if (ex.has(c.join())) break;
      let nb = null, nd = D(c) - 0.12;
      for (const [sy, sx] of DIRS) { const n = [c[0] + sy, c[1] + sx]; if (!ok.has(n.join())) continue; const q = D(n); if (q < nd) { nd = q; nb = n; } }
      if (!nb) break; c = nb;
    }
    if (!ex.has(c.join())) {
      let best = null, bd = Math.min(0.5, D(c) - 0.5);
      for (const k of ok) { const p = k.split(',').map(Number), q = D(p); if (q < bd) { bd = q; best = p; } }
      if (best) {
        const goal = best.join(), prev = new Map([[c.join(), null]]), qu = [c];
        while (qu.length) { const u = qu.shift(); if (u.join() === goal) break; if (ex.has(u.join())) continue;
          for (const [sy, sx] of DIRS) { const n = [u[0] + sy, u[1] + sx], nk = n.join(); if (!ok.has(nk) || prev.has(nk)) continue; prev.set(nk, u); qu.push(n); } }
        if (prev.has(goal)) { let len = 0, u = best; while (prev.get(u.join())) { u = prev.get(u.join()); len++; } if (len <= 20) c = best; }
      }
    }
    if (ex.has(c.join())) {
      const back = DIRS.map(([sy, sx]) => [c[0] + sy, c[1] + sx]).filter(n => ok.has(n.join()) && !ex.has(n.join()));
      const b = back.find(n => D(n) < D(c) - 0.12); if (b) c = b;
    }
    return c;
  }

  // Сложность уровня n (0..1): после 40 стартовых уровней волны по 60 уровней от 0.55 до 1;
  // каждый 5-й уровень — передышка, каждый 10-й — «босс». Общая для сборки уровней и игры.
  function diffFor(n) {
    if (n <= 40) return Math.min(1, 0.05 + n * 0.0125);
    const base = 0.55 + 0.45 * ((n - 41) % 60) / 59;
    if (n % 10 === 0) return Math.min(1, base + 0.15);
    if (n % 5 === 0) return Math.max(0.35, base - 0.25);
    return base;
  }
  // Уровень по номеру для бесконечной игры: без ограничения по времени, поэтому на всех телефонах
  // получается один и тот же уровень (важно для вызовов друзьям). Решатель проверяет, что он проходим.
  function levelFor(n, tries) {
    const diff = diffFor(n), want = wantExtra(diff); let best = null, bd = 1e9;
    for (let k = 0; k < (tries || 30); k++) {
      const L = attempt(n * 1000 * 7919 + k, diff); if (!L) continue;
      const d = Math.abs(L.extra - want) + (L.extra < want ? 0.5 : 0);
      if (d < bd) { bd = d; best = L; if (d === 0) break; }
    }
    return best && { w: best.w, h: best.h, par: best.par, walls: best.walls, gates: best.gates,
      blocks: best.blocks.map(b => ({ cells: b.cells, c: b.c, y: b.y, x: b.x })) };
  }

  const api = { SHAPES, dragStep, diffFor, levelFor, COLORS, bbox, rot, occ, fits, exitAt, reach, solve, attempt, generate, mb };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.VG = api;
})(this);
