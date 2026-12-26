// Petwo: тихая жизнь в комнатах — снег, лепестки, листья, бабочки, чайки, блики на воде, огоньки фонарей.
// Всё двигает CSS (transform и opacity), поэтому кадры считает видеочип, а не скрипт. Координаты — как у картинки комнаты: 400×700.
// Life.html(комната, время, сторона, масштаб): back — за зверем, front — перед ним (совсем немного, для глубины).
(function (root) {
  'use strict';
  const CELL = { petal1: 0, petal2: 1, leaf1: 2, leaf2: 3, wing1: 4, wing2: 5, gull1: 6, gull2: 7, puff: 8, cloud: 9 };
  let s = 1; const r = (a, b) => { s = (s * 16807) % 2147483647; return a + (b - a) * (s / 2147483647) };
  const weak = (navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 4) < 4;
  root.Life = {
    html(room, time, side, k) {
      s = 77 + room.length * 31 + (side === 'front' ? 5 : 0); const n = time === 'night', o = [], few = q => Math.ceil(weak ? q * .6 : q), px = v => (v * k).toFixed(1) + 'px';
      const at = (x, y, w, h, c, st, inner) => o.push(`<i class="lf ${c}" style="left:${px(x - w / 2)};top:${px(y - h / 2)};width:${px(w)};height:${px(h)};${st || ''}">${inner || ''}</i>`);
      const pic = (c, st) => `<b class="lp ${st || ''}" style="background-position:${(CELL[c] * 100 / 9).toFixed(3)}% 0"></b>`;
      const time_ = (d, x) => `animation-duration:${d.toFixed(1)}s;animation-delay:-${(x == null ? r(0, d) : x).toFixed(1)}s`;
      // то, что падает: снег, лепестки, листья
      const fall = (q, c, [z0, z1], [d0, d1], [x0, x1], drift, y0, y1) => { for (let i = 0; i < q; i++) { const z = r(z0, z1), x = r(x0, x1), d = r(d0, d1) * (z0 === z1 ? 1 : 1.25 - .5 * (z - z0) / (z1 - z0)); o.push(`<i class="lf fall" style="left:${px(x)};top:${px(y0)};width:${px(z)};height:${px(z)};--dx:${px(drift * r(.5, 1.2))};--dy:${px(y1 - y0)};--w:${px(r(5, 14))};${time_(d)}">${c === 'flake' ? `<b class="flake" style="opacity:${r(.6, .95).toFixed(2)}"></b>` : pic(Array.isArray(c) ? c[i % c.length] : c, n ? 'spin nite' : 'spin')}</i>`) } };
      const glow = (x, y, z, c, a) => at(x, y, z, z, 'glow', `--c:${c || '255,190,96'};--a:${a || .5};${time_(r(3.4, 5.6))}`);
      // россыпь огоньков одним слоем: точки поделены на три группы, группы мерцают вразнобой
      const dots = (L, z, c, a) => { const x0 = Math.min(...L.map(p => p[0])) - z, y0 = Math.min(...L.map(p => p[1])) - z, w = Math.max(...L.map(p => p[0])) + z - x0, h = Math.max(...L.map(p => p[1])) + z - y0; [0, 1, 2].forEach(g => { const q = L.filter((_, i) => i % 3 === g); if (q.length) o.push(`<i class="lf dots" style="left:${px(x0)};top:${px(y0)};width:${px(w)};height:${px(h)};${time_(r(2.6, 5))};background:${q.map(p => `radial-gradient(circle ${px((p[2] || z) / 2)} at ${px(p[0] - x0)} ${px(p[1] - y0)},rgba(${c},${a}),rgba(${c},${a * .4}) 40%,rgba(${c},0))`).join()}"></i>`) }) };
      const stars = L => dots(L, 5, '236,240,255', 1);
      const gull = (y, z, d, dir, off) => o.push(`<i class="lf cross" style="left:0;top:${px(y)};width:${px(z)};height:${px(z)};--x0:${px(dir > 0 ? -60 : 460)};--x1:${px(dir > 0 ? 460 : -60)};${time_(d, off)}"><b class="bob" style="${time_(r(5, 8))}">${pic('gull1', 'flap' + (n ? ' nite' : ''))}</b></i>`);
      const fly = (x, y, z, w, d) => o.push(`<i class="lf wander${w}" style="left:${px(x)};top:${px(y)};width:${px(z)};height:${px(z)};--u:${px(1)};${time_(d)}"><b class="bfly"><b class="lp wl" style="background-position:${((3 + w) * 100 / 9).toFixed(3)}% 0"></b><b class="lp wr" style="background-position:${((3 + w) * 100 / 9).toFixed(3)}% 0"></b></b></i>`);
      const drift = (x, y, w, h, z, d, a) => o.push(`<i class="lf pane" style="left:${px(x)};top:${px(y)};width:${px(w)};height:${px(h)}">${[0, .55].map((f, i) => `<b class="lf cloud" style="width:${px(z * (1 - i * .25))};height:${px(z * (1 - i * .25))};top:${px(h * (i ? .42 : .02))};--x0:${px(-z)};--x1:${px(w)};--a:${a};${time_(d * (1 + i * .3), d * f)}">${pic('cloud', n ? 'nite' : '')}</b>`).join('')}</i>`);
      const glint = (q, [x0, x1], [y0, y1], c) => { for (let i = 0; i < q; i++) { const y = r(y0, y1), w = 7 + (y - y0) / (y1 - y0) * 15 * r(.6, 1); at(r(x0, x1), y, w, 1.6 + w * .05, 'glint', `--c:${c};${time_(r(2.4, 5.2))}`) } };
      if (side === 'front') {
        if (room === 'winter') fall(few(5), 'flake', [9, 13], [9, 13], [0, 380], -40, -20, 720); else if (room === 'sakura') fall(few(3), ['petal1', 'petal2'], [13, 16], [12, 17], [60, 420], -150, -20, 720);
        else if (room === 'garden' && n) for (let i = 0; i < few(3); i++) o.push(`<i class="lf wander${1 + i % 2}" style="left:${px(r(40, 340))};top:${px(r(430, 560))};width:${px(9)};height:${px(9)};--u:${px(1)};${time_(r(17, 26))}"><b class="spark" style="${time_(r(2.6, 4.4))}"></b></i>`);
        return o.join('');
      }
      if (room === 'garden') {
        if (n) { glow(309, 292, 74); glow(226, 297, 60, null, .34); stars([[24, 28], [62, 52], [105, 24], [150, 60], [176, 20], [92, 84], [18, 72]]); dots(Array.from({ length: 11 }, (_, i) => [16 + i * 37, 371 + (i % 3) * 3]), 11, '255,214,120', .8); for (let i = 0; i < few(6); i++) o.push(`<i class="lf wander${1 + i % 2}" style="left:${px(r(20, 370))};top:${px(r(250, 470))};width:${px(8)};height:${px(8)};--u:${px(1)};${time_(r(18, 30))}"><b class="spark" style="${time_(r(2.6, 4.8))}"></b></i>`) }
        else { drift(0, 26, 150, 70, 44, 95, .8); gull(118, 12, 46, 1, 6); gull(134, 9, 46, 1, 4.5); fly(66, 392, 20, 1, 24); fly(250, 408, 17, 2, 31) }
        fall(few(5), ['leaf1', 'leaf2'], [9, 13], [13, 19], [190, 390], -120, 60, 640);
      } else if (room === 'winter') {
        for (let i = 0; i < 4; i++) at(101, 240, 17, 17, 'smoke', time_(9, i * 2.25), pic('puff', n ? 'nite' : '')); fall(few(26), 'flake', [3, 8], [11, 19], [0, 430], -50, -20, 720);
        const T = [[320, 330], [335, 345], [318, 375], [345, 373], [375, 378], [312, 407], [340, 405], [368, 407], [300, 437], [330, 435], [360, 440], [318, 466], [352, 468], [381, 455]]; dots(T, n ? 13 : 8, '255,216,110', n ? .85 : .5);
        if (n) { glow(56, 402, 92); glow(87, 362, 60, null, .36); glow(172, 360, 56, null, .36); stars([[40, 30], [120, 60], [205, 28], [250, 82], [350, 40], [330, 110], [70, 96], [160, 104]]) }
      } else if (room === 'beach') {
        if (n) { glint(few(20), [212, 292], [292, 432], '226,234,255'); glint(6, [20, 190], [300, 420], '150,176,235'); glow(309, 421, 80); stars([[30, 40], [80, 22], [150, 50], [190, 24], [330, 40], [376, 72], [60, 66]]) }
        else { drift(180, 4, 220, 56, 46, 120, .75); glint(few(20), [60, 400], [292, 418], '255,255,250'); gull(96, 16, 58, 1, 9); gull(112, 12, 58, 1, 7); gull(196, 10, 74, -1, 30) }
      } else if (room === 'sakura') {
        fall(few(16), ['petal1', 'petal2', 'petal1'], [7, 12], [12, 20], [40, 520], -170, 20, 690);
        if (n) { [[208, 178, 46], [253, 166, 58], [283, 150, 46], [358, 164, 58], [151, 262, 46]].forEach(q => glow(q[0], q[1], q[2], '255,168,92', .55)); glow(334, 418, 66); glow(297, 300, 44, null, .4); glint(5, [285, 312], [372, 392], '226,220,255') } else { glint(few(8), [80, 210], [348, 386], '255,255,255'); gull(222, 9, 62, -1, 24); gull(231, 7, 62, -1, 22.5) }
      } else if (n) { glow(30, 322, 120, '255,190,110', .3); stars([[66, 30], [84, 62], [98, 24], [74, 92], [104, 80], [92, 104]]) } else drift(57, 0, 57, 106, 46, 64, .95);
      return o.join('');
    }
  };
})(window);
