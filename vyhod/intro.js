// «Выход»: заставка при запуске — знак Ask Nova Studio, затем название игры собирается из цветных блоков,
// и один блок уезжает в светящиеся ворота. Рисуется на canvas (чётко на экранах с высокой плотностью),
// около 3,4 с; тап, клик или клавиша — пропуск сразу. Один раз за запуск приложения (sessionStorage).
// Игра грузится под заставкой и её не ждёт. При «уменьшить движение» — простое появление и исчезновение за 1 с.
(function (root) {
  'use strict';
  const d = root.document;
  if (!d || !d.body) return;
  const KEY = 'vyhod.intro';
  try { if (root.sessionStorage.getItem(KEY)) return; root.sessionStorage.setItem(KEY, '1'); } catch (_) {}
  const T = root.T || (s => s);
  const reduce = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const BG = '#2b2420', INK = '#f4ece2', GOLD = '#ffc23d', SLOT = '#3a312b';
  const C = ['#ff5a4e', '#ffc23d', '#3ec46d', '#3aa0ff', '#b06cff', '#ff8f3a']; // палитра «Конфеты»
  const FONT = 'Rubik,system-ui,sans-serif';
  const DUR = reduce ? 1.0 : 3.45, FADE = reduce ? 0.35 : 0.4;

  const ov = d.createElement('div');
  ov.id = 'intro';
  ov.setAttribute('aria-label', 'Nova Studio · ' + T('Кубики: Выход'));
  ov.style.cssText = 'position:fixed;inset:0;z-index:200;background:' + BG + ';cursor:pointer;touch-action:none;opacity:1;transition:opacity .18s ease-out';
  const cv = d.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  const tip = d.createElement('div');
  tip.textContent = T('Нажми, чтобы пропустить');
  tip.style.cssText = 'position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));text-align:center;font:600 13px ' + FONT + ';color:' + INK + ';opacity:0;transition:opacity .6s .4s;pointer-events:none';
  ov.append(cv, tip);
  d.body.appendChild(ov);
  const g = cv.getContext && cv.getContext('2d');

  let W = 0, H = 0, dpr = 1, t0 = 0, raf = 0, over = false;
  function size() {
    dpr = Math.min(3, root.devicePixelRatio || 1);
    W = root.innerWidth || 360; H = root.innerHeight || 640;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  }
  size();
  root.addEventListener('resize', size);

  const cl = (x, a, b) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => cl((t - a) / (b - a), 0, 1); // 0→1 на отрезке [a, b]
  const eOut = x => 1 - Math.pow(1 - x, 3);
  const eInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const eBack = x => { const k = 1.70158; return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2); };
  const eIn = x => x * x * x;

  function rr(x, y, w, h, r) { // скруглённый прямоугольник
    r = Math.min(r, w / 2, h / 2);
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function block(x, y, s, col, rot, a) { // блок в стиле игры: цвет, светлая кромка сверху, тень снизу
    if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot || 0);
    const r = s * 0.2;
    g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = s * 0.25; g.shadowOffsetY = s * 0.08;
    rr(-s / 2, -s / 2, s, s, r); g.fillStyle = col; g.fill();
    g.shadowColor = 'transparent';
    g.save(); rr(-s / 2, -s / 2, s, s, r); g.clip();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-s / 2, -s / 2, s, s * 0.09);
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-s / 2, s / 2 - s * 0.11, s, s * 0.11);
    g.restore(); g.restore();
  }
  function sparkle(x, y, r, rot, a) { // четырёхлучевая звезда — знак Nova
    if (a <= 0 || r <= 0) return;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot);
    const k = r * 0.16; // лучи соединены вогнутыми дугами через точки у центра
    g.beginPath(); g.moveTo(r, 0);
    for (let i = 1; i <= 4; i++) {
      const an = i * Math.PI / 2, mid = an - Math.PI / 4;
      g.quadraticCurveTo(Math.cos(mid) * k, Math.sin(mid) * k, Math.cos(an) * r, Math.sin(an) * r);
    }
    g.closePath();
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#fff3c4'); gr.addColorStop(1, GOLD);
    g.fillStyle = gr; g.shadowColor = GOLD; g.shadowBlur = r * 0.6; g.fill();
    g.restore();
  }
  function glow(x, y, r, col, a) {
    if (a <= 0 || r <= 0) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
  }
  function text(s, x, y, px, weight, col, a, spacing, maxW) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.direction = d.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
    g.font = weight + ' ' + px + 'px ' + FONT;
    if ('letterSpacing' in g) g.letterSpacing = (spacing || 0) + 'px';
    if (maxW) { const m = g.measureText(s).width; if (m > maxW) { px = px * maxW / m; g.font = weight + ' ' + px + 'px ' + FONT; } }
    g.fillText(s, x, y); g.restore();
  }

  // название рисуется в отдельный слой: так блик ложится только на буквы
  const tl = d.createElement('canvas'), tg = tl.getContext && tl.getContext('2d');
  function titleLayer(s, x, y, px, maxW, a, shine) {
    if (a <= 0 || !tg) return;
    const hh = Math.ceil(px * 2.4);
    if (tl.width !== cv.width || tl.height !== Math.round(hh * dpr)) { tl.width = cv.width; tl.height = Math.round(hh * dpr); }
    tg.setTransform(dpr, 0, 0, dpr, 0, 0); tg.clearRect(0, 0, W, hh);
    tg.globalCompositeOperation = 'source-over';
    tg.font = '800 ' + px + 'px ' + FONT; tg.textAlign = 'center'; tg.textBaseline = 'middle';
    tg.direction = d.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
    const mw = tg.measureText(s).width; if (mw > maxW) { px = px * maxW / mw; tg.font = '800 ' + px + 'px ' + FONT; }
    tg.shadowColor = 'rgba(0,0,0,.45)'; tg.shadowOffsetY = Math.max(2, px * 0.07); tg.shadowBlur = 0;
    tg.fillStyle = INK; tg.fillText(s, x, hh / 2);
    tg.shadowColor = 'transparent';
    if (shine > 0 && shine < 1) {
      tg.globalCompositeOperation = 'source-atop';
      const sx = x - maxW * 0.6 + shine * maxW * 1.2, gr = tg.createLinearGradient(sx - px * 1.5, 0, sx + px * 1.5, 0);
      gr.addColorStop(0, 'rgba(255,236,180,0)'); gr.addColorStop(0.5, 'rgba(255,226,150,.95)'); gr.addColorStop(1, 'rgba(255,236,180,0)');
      tg.fillStyle = gr; tg.fillRect(0, 0, W, hh);
    }
    g.save(); g.globalAlpha = a; g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(tl, 0, Math.round((y - hh / 2) * dpr)); g.restore();
  }
  // заранее посчитанный разлёт: откуда прилетают блоки и куда летят искры
  const fly = C.map((_, i) => ({ dx: Math.cos(i * 2.1 + 0.6), dy: Math.sin(i * 2.1 + 0.6), rot: (i % 2 ? 1 : -1) * (1.2 + i * 0.25) }));
  const sparks = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2 + (i % 3) * 0.13, r: 0.8 + (i * 37 % 10) / 10, c: C[i % 6], s: 0.5 + (i * 53 % 10) / 20 }));
  const gateSparks = Array.from({ length: 14 }, (_, i) => ({ a: -Math.PI / 2 + (i / 13 - 0.5) * Math.PI * 1.1, r: 0.6 + (i * 29 % 10) / 12 }));

  function frame(t) {
    const m = Math.min(W, H), cx = W / 2, cy = H / 2;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    // мягкий свет сверху, как лампа над столом
    glow(cx, cy * 0.7, Math.max(W, H) * 0.75, 'rgba(255,214,140,.10)', 1);
    if (reduce) { // статичный кадр: знак и название, плавно проявляются
      g.globalAlpha = seg(t, 0, 0.3);
      sparkle(cx, cy - m * 0.2, m * 0.08, 0, 1);
      text('Ask Nova Studio', cx, cy - m * 0.06, Math.round(m * 0.06), 800, INK, 1, 1);
      text(T('Кубики: Выход'), cx, cy + m * 0.1, Math.round(m * 0.075), 800, INK, 1, 0, W * 0.86);
      g.globalAlpha = 1;
      return;
    }

    /* 1. Ask Nova Studio: 0 – 1.65 с */
    const out1 = eIn(seg(t, 1.3, 1.65)); // уход первой сцены
    if (t < 1.7) {
      const sy = cy - m * 0.08 - out1 * m * 0.06, R = m * 0.12;
      const pop = eBack(seg(t, 0.1, 0.65));
      glow(cx, sy, R * (1 + 2.4 * eOut(seg(t, 0.1, 0.9))), 'rgba(255,194,61,.55)', (1 - seg(t, 0.6, 1.5)) * (1 - out1));
      // ударная волна
      const ring = eOut(seg(t, 0.18, 1.0));
      if (ring > 0 && ring < 1) {
        g.save(); g.globalAlpha = (1 - ring) * 0.8; g.strokeStyle = GOLD; g.lineWidth = Math.max(1, R * 0.12 * (1 - ring));
        g.beginPath(); g.arc(cx, sy, R * (0.4 + ring * 3.2), 0, Math.PI * 2); g.stroke(); g.restore();
      }
      // искры цветов игры
      const sp = eOut(seg(t, 0.2, 1.25));
      if (sp > 0 && sp < 1) for (const s of sparks) {
        const dist = R * (0.6 + sp * 2.6 * s.r);
        block(cx + Math.cos(s.a) * dist, sy + Math.sin(s.a) * dist, R * 0.16 * s.s * (1 - sp * 0.5), s.c, s.a + sp * 3, (1 - sp) * (1 - out1));
      }
      // звезда и две маленькие спутницы
      sparkle(cx, sy, R * pop * (1 + out1 * 0.4), (1 - pop) * -0.8 + t * 0.15, 1 - out1);
      sparkle(cx + R * 1.05, sy - R * 0.75, R * 0.28 * eBack(seg(t, 0.45, 0.85)), 0.4, (1 - out1) * 0.9);
      sparkle(cx - R * 0.95, sy + R * 0.55, R * 0.2 * eBack(seg(t, 0.55, 0.95)), -0.3, (1 - out1) * 0.8);
      // подпись: проявляется, буквы сходятся
      const tx = eOut(seg(t, 0.45, 1.0));
      text('Ask Nova Studio', cx, sy + R * 1.75 + (1 - tx) * m * 0.03, Math.round(m * 0.072), 800, INK, tx * (1 - out1), (1 - tx) * m * 0.03 + 1);
      const ln = eInOut(seg(t, 0.7, 1.15));
      if (ln > 0) { g.save(); g.globalAlpha = 1 - out1; g.fillStyle = GOLD; const lw = m * 0.28 * ln; rr(cx - lw / 2, sy + R * 2.4, lw, Math.max(2, m * 0.006), 2); g.fill(); g.restore(); }
    }

    /* 2. Название из блоков и выход через ворота: 1.5 – 3.45 с */
    if (t > 1.5) {
      const bs = Math.min(W * 0.115, 56), gp = bs * 0.16, n = C.length, rowW = n * bs + (n - 1) * gp;
      const by = cy + m * 0.07, x0 = cx - rowW / 2 + bs / 2;
      const plate = eOut(seg(t, 1.5, 1.9));
      // доска с прорезями
      if (plate > 0) {
        g.save(); g.globalAlpha = plate; const pw = rowW + bs * 0.7, ph = bs * 1.5;
        g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = bs * 0.5; g.shadowOffsetY = bs * 0.15;
        rr(cx - pw / 2, by - ph / 2, pw, ph, bs * 0.32); g.fillStyle = '#231d1a'; g.fill(); g.shadowColor = 'transparent';
        for (let i = 0; i < n; i++) { rr(x0 + i * (bs + gp) - bs / 2, by - bs / 2, bs, bs, bs * 0.2); g.fillStyle = SLOT; g.fill(); }
        g.restore();
      }
      // ворота справа: цвет последнего блока, разгораются перед выходом
      const gx = cx + rowW / 2 + bs * 0.35 + bs * 0.12, gateA = eOut(seg(t, 2.05, 2.35)), pulse = 0.5 + 0.5 * Math.sin(t * 14);
      const gc = C[n - 1], gh = bs * 1.12, gw = Math.max(5, bs * 0.16);
      if (gateA > 0) glow(gx, by, bs * (1.1 + 0.5 * pulse * seg(t, 2.3, 2.6)), 'rgba(255,143,58,.7)', gateA * (0.6 + 0.4 * seg(t, 2.35, 2.65)));
      // блоки прилетают по одному и встают в прорези (с лёгким перелётом); последний уходит в ворота и исчезает за ними
      const exitP = eInOut(seg(t, 2.5, 2.95));
      for (let i = 0; i < n; i++) {
        const p = seg(t, 1.6 + i * 0.07, 2.12 + i * 0.07), e = eBack(p), f = fly[i];
        if (p <= 0) continue;
        let x = x0 + i * (bs + gp) + f.dx * (1 - e) * W * 0.6, y = by + f.dy * (1 - e) * H * 0.6;
        const a = Math.min(1, p * 3), rot = f.rot * (1 - eOut(p));
        if (i === n - 1 && exitP > 0) {
          x += exitP * (gx - x + bs * 0.6);
          g.save(); g.beginPath(); g.rect(0, 0, gx, H); g.clip(); block(x, y, bs, C[i], rot, a); g.restore();
        } else block(x, y, bs, C[i], rot, a);
      }
      if (gateA > 0) {
        g.save(); g.globalAlpha = gateA; g.shadowColor = gc; g.shadowBlur = bs * (0.4 + 0.4 * pulse * seg(t, 2.3, 2.9));
        rr(gx - gw / 2, by - gh / 2, gw, gh, gw / 2); g.fillStyle = gc; g.fill();
        g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.45)'; rr(gx - gw / 2 + 1, by - gh / 2 + 2, gw * 0.35, gh - 4, gw / 4); g.fill();
        g.restore();
      }
      // искры у ворот, когда блок проходит
      const gs = eOut(seg(t, 2.72, 3.25));
      if (gs > 0 && gs < 1) for (const s of gateSparks) {
        const dd = bs * (0.3 + gs * 1.6 * s.r), ang = s.a + Math.PI / 2; // веером вправо
        block(gx + Math.cos(ang) * dd, by + Math.sin(ang) * dd, bs * 0.14 * (1 - gs * 0.6), C[n - 1], ang + gs * 4, 1 - gs);
      }
      // название над доской: проявляется, затем по нему проходит блик
      const tt = eOut(seg(t, 1.95, 2.45)), title = T('Кубики: Выход'), fs = Math.round(Math.min(m * 0.095, 46));
      const ty = by - bs * 1.55 - (1 - tt) * m * 0.025;
      titleLayer(title, cx, ty, fs, W * 0.88, tt, seg(t, 2.45, 3.1));
      // подпись студии внизу
      text('Ask Nova Studio', cx, by + bs * 1.45, Math.round(Math.min(m * 0.038, 16)), 700, '#c9b9a6', eOut(seg(t, 2.2, 2.6)) * 0.85, 3);
    }
  }

  function done(fast) {
    if (over) return; over = true;
    cancelAnimationFrame(raf);
    root.removeEventListener('resize', size);
    ov.style.transition = 'opacity ' + (fast ? '.12s' : FADE + 's') + ' ease-out';
    ov.style.opacity = '0';
    ov.style.pointerEvents = fast ? 'auto' : 'none';
    // после тапа оверлей ещё ловит отпускание пальца, чтобы «клик» не попал в игру под ним
    setTimeout(() => ov.remove(), fast ? 260 : FADE * 1000 + 40);
  }
  let fontReady = false;
  try { if (d.fonts && d.fonts.load) d.fonts.load('800 40px Rubik').then(() => { fontReady = true; }, () => { fontReady = true; }); else fontReady = true; } catch (_) { fontReady = true; }
  let first = 0;
  function loop(now) {
    if (over) return;
    if (!first) first = now;
    // ждём шрифт Rubik не дольше 0,3 с, чтобы буквы не сменились посреди анимации
    if (!t0 && (fontReady || now - first > 300)) t0 = now; // отсчёт с первого кадра: пока грузятся уровни, заставка не «проматывается»
    const t = t0 ? (now - t0) / 1000 : 0;
    if (g) try { frame(t); } catch (_) {}
    if (reduce) { // CSS-переходы при «уменьшить движение» выключены в игре, поэтому затухание — вручную
      if (t >= DUR - FADE) ov.style.opacity = String(1 - seg(t, DUR - FADE, DUR));
      if (t >= DUR) { over = true; root.removeEventListener('resize', size); ov.remove(); return; }
    } else if (t >= DUR - FADE) { done(false); return; }
    raf = requestAnimationFrame(loop);
  }
  const skip = e => { if (e && e.cancelable) e.preventDefault(); done(true); };
  ov.addEventListener('pointerdown', skip);
  ov.addEventListener('click', skip);
  root.addEventListener('keydown', function k() { root.removeEventListener('keydown', k); if (!over) done(true); });
  if (g) try { frame(0); } catch (_) {}
  tip.style.opacity = '.45';
  raf = requestAnimationFrame(loop);
  root.__intro = { done: () => done(true), el: ov };
})(typeof window !== 'undefined' ? window : globalThis);
