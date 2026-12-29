// Bamo: заставка при запуске — знак Ask Nova Studio (та же сцена, что в Cubes: Exit), потом веер карт и слово BAMO.
// Рисуется на canvas, около 3,4 с; касание, клик или клавиша — пропуск сразу. Один раз за запуск (sessionStorage).
// Игра грузится под заставкой. При «уменьшить движение» — простое появление и исчезновение за 1 с. root.INTRO — обещание «заставка кончилась».
(function (root) {
  'use strict';
  const d = root.document;
  let free; root.INTRO = new Promise(r => free = r);
  if (!d || !d.body) return free(false);
  const KEY = 'bamo.intro';
  try { if (root.sessionStorage.getItem(KEY)) return free(false); root.sessionStorage.setItem(KEY, '1'); } catch (_) {}
  const T = root.T || (s => s);
  const reduce = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const BG = '#1b1033', INK = '#fff6e6', GOLD = '#ffc53d';
  const C = ['#ffb300', '#ff3f7a', '#1fc6a0', '#6f57f0', '#ff6a2b', '#ffc53d']; // цвета мастей и огня
  const SHAPE = root.ART ? root.ART.SHAPE : [];
  const FONT = 'Rubik,system-ui,sans-serif';
  const DUR = reduce ? 1.0 : 3.7, FADE = reduce ? 0.35 : 0.4;

  const ov = d.createElement('div');
  ov.id = 'intro';
  ov.setAttribute('aria-label', 'Ask Nova Studio · Bamo');
  ov.style.cssText = 'position:fixed;inset:0;z-index:200;background:' + BG + ';cursor:pointer;touch-action:none;opacity:1;transition:opacity .18s ease-out';
  const cv = d.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  const tip = d.createElement('div');
  tip.textContent = T('Tap to skip');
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

  // заранее посчитанный разлёт: куда летят искры
  const sparks = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2 + (i % 3) * 0.13, r: 0.8 + (i * 37 % 10) / 10, c: C[i % 6], s: 0.5 + (i * 53 % 10) / 20 }));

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
      text('BAMO', cx, cy + m * 0.12, Math.round(m * 0.16), 900, GOLD, 1, 0, W * 0.86);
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

    /* 2. Веер карт и слово BAMO: 1.5 – 3.45 с */
    if (t > 1.5) {
      const cw = Math.min(m * 0.21, H * 0.13), ch = cw * 1.42, fy = cy - m * 0.12, n = 5;
      glow(cx, fy, m * 0.62, 'rgba(160,70,230,.75)', eOut(seg(t, 1.5, 2)));
      for (let i = 0; i < n; i++) { // карты вылетают снизу и раскрываются веером
        const p = seg(t, 1.55 + i * 0.06, 2.1 + i * 0.06), e = eBack(p); if (p <= 0) continue;
        const an = (i - 2) * 0.3 * e; g.save(); g.globalAlpha = Math.min(1, p * 4); g.translate(cx, fy + ch * 1.05 + (1 - eOut(p)) * H * 0.55); g.rotate(an + (1 - p) * (i % 2 ? 1.4 : -1.4)); g.translate(0, -ch * 1.15); card(i, cw, ch); g.restore();
      }
      const hit = seg(t, 2.3, 2.52), k = hit < 1 ? 3 - 2 * eIn(hit) : 1 + 0.06 * Math.sin(Math.min(1, (t - 2.52) / 0.3) * Math.PI); // слово падает на стол
      if (hit > 0) {
        const ty = cy + m * 0.3, px = Math.min(W * 0.3, 150), boom = eOut(seg(t, 2.52, 3.2));
        if (boom > 0 && boom < 1) for (const s of sparks) { const q = px * (0.7 + boom * 1.9 * s.r); block(cx + Math.cos(s.a) * q * 1.5, ty + Math.sin(s.a) * q * 0.9, px * 0.13 * s.s * (1 - boom * 0.6), s.c, s.a + boom * 5, 1 - boom) }
        g.save(); g.globalAlpha = Math.min(1, hit * 1.6); g.translate(cx, ty); g.rotate(-0.07); g.scale(k, k); g.font = '900 ' + px + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '-3px';
        g.fillStyle = '#5a0f3a'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = px * 0.2; g.fillText('BAMO', 0, px * 0.07); g.shadowColor = 'transparent';
        const gr = g.createLinearGradient(0, -px * 0.4, 0, px * 0.45); gr.addColorStop(0, '#fff3b8'); gr.addColorStop(.45, '#ffc53d'); gr.addColorStop(.8, '#ff6a2b'); gr.addColorStop(1, '#e01e5a'); g.fillStyle = gr; g.fillText('BAMO', 0, 0); g.restore();
        const fl = 1 - seg(t, 2.5, 2.8); if (t > 2.5 && fl > 0) { g.save(); g.globalAlpha = fl * 0.35; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore() }
        text('Ask Nova Studio', cx, ty + px * 0.95, Math.round(Math.min(m * 0.038, 16)), 700, '#c9b8ea', eOut(seg(t, 2.6, 2.9)) * 0.9, 3);
      }
    }
  }
  const paths = SHAPE.map(s => { const out = []; if (!root.Path2D) return out; s.replace(/<path d="([^"]+)"/g, (_, p) => out.push(new root.Path2D(p))); s.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g, (_, x, y, r) => { const q = new root.Path2D(); q.arc(+x, +y, +r, 0, 7); out.push(q) }); return out });
  function card(i, w, h) { // карта масти i; пятая — «жар»
    const c = [['#ffc53d', '#ff8a00'], ['#ff6b9d', '#e01e5a'], ['#5a1020', '#1c0610'], ['#2fe0b0', '#0a9f88'], ['#8f7bff', '#4b34dd']][i], s = [0, 1, -1, 2, 3][i];
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = w * 0.2; g.shadowOffsetY = w * 0.06; rr(-w / 2, -h / 2, w, h, w * 0.15); const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = w * 0.025; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
    if (s < 0) { g.font = '900 ' + w * 0.5 + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd95c'; g.fillText('×2', 0, w * 0.03); return }
    const k = w * 0.66 / 100; g.save(); g.scale(k, k); g.translate(-50, -50); g.fillStyle = '#fff'; for (const p of paths[s] || []) g.fill(p); g.restore();
  }

  function done(fast) {
    if (over) return; over = true; free(true);
    cancelAnimationFrame(raf);
    root.removeEventListener('resize', size);
    ov.style.transition = 'opacity ' + (fast ? '.12s' : FADE + 's') + ' ease-out';
    ov.style.opacity = '0';
    ov.style.pointerEvents = fast ? 'auto' : 'none';
    // после тапа оверлей ещё ловит отпускание пальца, чтобы «клик» не попал в игру под ним
    setTimeout(() => ov.remove(), fast ? 260 : FADE * 1000 + 40);
  }
  let fontReady = false;
  try { if (d.fonts && d.fonts.load) d.fonts.load('900 40px Rubik').then(() => { fontReady = true; }, () => { fontReady = true; }); else fontReady = true; } catch (_) { fontReady = true; }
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
      if (t >= DUR) { over = true; free(true); root.removeEventListener('resize', size); ov.remove(); return; }
    } else if (t >= DUR - FADE + .15) { done(false); return; }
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
