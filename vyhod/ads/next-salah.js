// «Выход»: своя реклама Next Salah — короткая анимированная сцена на весь экран, нарисованная кодом (canvas).
// Ночное небо, арка из значка Next Salah с полумесяцем, дуга солнца с пятью временами намаза и колокольчиком,
// компас киблы, в конце — название и кнопка «Открыть». Около 7 с, затем сцена замирает (анимация останавливается).
// Метка «Реклама» и ✕ видны всё время, ✕ закрывает сразу. При «уменьшить движение» — сразу последний кадр.
// Звук: тихая музыка (h.music) и, если есть файл для языка игрока, голос (h.voices[язык]) — только при включённом звуке игры
// (window.soundOn), всё замолкает при закрытии. С голосом подписи идут по его длине.
// Вызов: NSAd.show({ name, url, icon, pitch, video, music, voices }) → Promise, который выполняется при закрытии.
(function (root) {
  'use strict';
  const d = root.document;
  if (!d) return;
  const FONT = 'Rubik,system-ui,sans-serif';
  const GOLD = '#f2c66d', TEAL = '#58c7b8', INK = '#f4f1ea';
  const DUR = 7.2;
  const TIMES = ['05:42', '12:44', '15:08', '17:47', '19:12'];
  const cl = (x, a, b) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => cl((t - a) / (b - a), 0, 1);
  const eo = x => 1 - Math.pow(1 - x, 3);
  const eb = x => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

  function css() {
    if (d.getElementById('nsCss')) return;
    const st = d.createElement('style'); st.id = 'nsCss';
    st.textContent =
      '.nsad{position:fixed;inset:0;z-index:96;background:#0f1b3d;color:' + INK + ';font-family:' + FONT + ';overflow:hidden;touch-action:none}' +
      '.nsad canvas,.nsad video{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}' +
      '.nsad .scrim{position:absolute;left:0;right:0;bottom:0;height:48%;background:linear-gradient(rgba(5,8,20,0),rgba(5,8,20,.78));pointer-events:none}' +
      '.nsad .tag{position:absolute;top:calc(14px + env(safe-area-inset-top));left:14px;font-size:12px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:8px;background:#ffc23d;color:#2b2420}' +
      '.nsad .hx{position:absolute;top:calc(4px + env(safe-area-inset-top));right:4px;width:48px;min-height:48px;padding:0;border:0;background:rgba(0,0,0,.25);border-radius:50%;color:' + INK + ';font-size:22px;cursor:pointer}' +
      '.nsad .cap{position:absolute;left:24px;right:24px;top:66%;text-align:center;font-size:21px;font-weight:700;line-height:1.25;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .35s;text-wrap:balance}' +
      '.nsad .cap.on{opacity:1;transform:none}' +
      '.nsad .end{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 24px;text-align:center}' +
      '.nsad .end b{font-size:30px;font-weight:800;letter-spacing:.01em}' +
      '.nsad .end p{margin:0 0 10px;color:#cfd8dc;font-size:15px;opacity:0;transition:opacity .5s}' +
      '.nsad .end.fin p{opacity:1}' +
      '.nsad .go{width:min(100%,320px);min-height:52px;border:0;border-radius:16px;background:' + TEAL + ';color:#062b27;font:800 18px ' + FONT + ';cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.35)}' +
      '.nsad .end.fin .go{animation:nsPulse 1.6s ease-in-out 2}' +
      '@keyframes nsPulse{50%{transform:scale(1.04)}}';
    d.head.appendChild(st);
  }

  function show(h) {
    const T = root.T || (s => s);
    const reduce = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    css();
    return new Promise(res => {
      const w = d.createElement('div'); w.className = 'nsad'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', T('Реклама') + ': ' + h.name);
      const cv = d.createElement('canvas');
      const tag = d.createElement('span'); tag.className = 'tag'; tag.textContent = T('Реклама');
      const x = d.createElement('button'); x.className = 'hx'; x.textContent = '✕'; x.setAttribute('aria-label', T('Закрыть'));
      const cap = d.createElement('div'); cap.className = 'cap'; cap.setAttribute('aria-live', 'polite');
      const end = d.createElement('div'); end.className = 'end';
      const nm = d.createElement('b'); nm.textContent = h.name;
      const p = d.createElement('p'); p.textContent = T(h.pitch);
      const go = d.createElement('button'); go.className = 'go'; go.textContent = T('Открыть');
      end.append(nm, p, go);
      const scrim = d.createElement('div'); scrim.className = 'scrim';
      w.append(cv, scrim, cap, end, tag, x); d.body.appendChild(w);
      const g = cv.getContext && cv.getContext('2d');
      const caps = [T('Время намаза для твоего города'), T('Напоминание перед каждым намазом'), T('Кибла, Рамадан и календарь')];
      let W = 0, H = 0, dpr = 1, raf = 0, t0 = 0, capI = -1, done = false;
      const stars = Array.from({ length: 46 }, (_, i) => ({ x: (i * 97.3 % 100) / 100, y: (i * 53.7 % 62) / 100, r: 0.6 + (i * 7 % 10) / 9, ph: i * 1.7 }));
      function size() { dpr = Math.min(2, root.devicePixelRatio || 1); W = root.innerWidth || 360; H = root.innerHeight || 640; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (t0 === -1) frame(DUR); }
      size(); root.addEventListener('resize', size);
      let vid = null, mus = null, voc = null;
      const sound = !root.soundOn || root.soundOn();
      const lang = (root.I18N && root.I18N.lang) || 'ru';
      const mkA = (src, vol) => { try { const a = new root.Audio(src); a.volume = vol; a.preload = 'auto'; return a; } catch (_) { return null; } };
      if (sound && h.music) mus = mkA(h.music, h.voices && h.voices[lang] ? 0.22 : 0.45);
      if (sound && h.voices && h.voices[lang]) voc = mkA(h.voices[lang], 1);
      let audioOn = false;
      const startAudio = () => { if (audioOn) return; audioOn = true; for (const a of [mus, voc]) if (a) { const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); } };
      // доля прослушанного голоса → подпись: три подписи поровну по длине файла, после конца — финал
      const voiceCap = () => { if (!voc || !(voc.duration > 0)) return null; if (voc.ended) return 3; return Math.min(2, Math.floor(voc.currentTime / voc.duration * 3)); };
      const close = () => { if (done) return; done = true; cancelAnimationFrame(raf); root.removeEventListener('resize', size);
        for (const a of [vid, mus, voc]) if (a) { try { a.pause(); a.removeAttribute('src'); a.load && a.load(); } catch (_) {} }
        w.remove(); res(); };
      x.onclick = close;
      go.onclick = () => { try { root.open(h.url, '_blank'); } catch (_) {} close(); };

      function arch(cx, top, aw, ah) { // арка-окно как на значке: прямые бока и острый верх
        const l = cx - aw / 2, r = cx + aw / 2, sh = top + ah * 0.42, bot = top + ah;
        g.beginPath(); g.moveTo(l, bot); g.lineTo(l, sh);
        g.quadraticCurveTo(l, top + ah * 0.12, cx, top); g.quadraticCurveTo(r, top + ah * 0.12, r, sh);
        g.lineTo(r, bot); g.closePath();
      }
      function frame(t) {
        if (!g) return;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        // небо: ночь, к концу светлеет у горизонта
        const dawn = seg(t, 1.8, 5.5);
        const bg = g.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0f1b3d'); bg.addColorStop(0.55, '#1b2b57'); bg.addColorStop(1, dawn > 0 ? 'rgba(11,107,97,' + (0.55 + 0.45 * dawn) + ')' : '#123a46');
        g.fillStyle = '#0f1b3d'; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(0, 0, W, H);
        for (const s of stars) { const a = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + s.ph))) * (1 - 0.5 * dawn) * seg(t, 0, 0.6); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x * W, s.y * H, s.r, 0, 7); g.fill(); }
        g.globalAlpha = 1;
        // арка со значка
        const m = Math.min(W, H);
        const aw = Math.min(W * 0.4, 170), ah = aw * 1.32, cx = W / 2, top = H * 0.1;
        const pIn = eo(seg(t, 0.1, 1.3));
        g.save(); arch(cx, top, aw, ah); g.clip();
        const ig = g.createLinearGradient(0, top, 0, top + ah);
        ig.addColorStop(0, '#1d2350'); ig.addColorStop(0.62, '#5a4a7a'); ig.addColorStop(0.85, '#f0a76a'); ig.addColorStop(1, '#0b4f48');
        g.globalAlpha = pIn; g.fillStyle = ig; g.fillRect(cx - aw, top, aw * 2, ah);
        // солнце у низа арки и полумесяц, который поднимается
        const sunG = g.createRadialGradient(cx, top + ah * 0.86, 2, cx, top + ah * 0.86, aw * 0.4);
        sunG.addColorStop(0, 'rgba(255,214,150,.95)'); sunG.addColorStop(1, 'rgba(255,170,110,0)');
        g.fillStyle = sunG; g.fillRect(cx - aw, top, aw * 2, ah);
        const my = top + ah * (0.95 - 0.55 * eo(seg(t, 0.5, 1.9))), mr = aw * 0.17;
        g.globalAlpha = seg(t, 0.5, 1.1); g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(cx - mr * 0.2, my, mr, 0, 7); g.fill();
        g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(cx + mr * 0.35, my - mr * 0.25, mr * 0.9, 0, 7); g.fill();
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = 1; g.fillStyle = '#0b4f48'; g.fillRect(cx - aw, top + ah * 0.9, aw * 2, ah);
        g.restore();
        // рамка арки рисуется линией
        g.save(); arch(cx, top, aw, ah); g.strokeStyle = GOLD; g.lineWidth = Math.max(4, aw * 0.07); g.lineJoin = 'round';
        const len = ah * 2.6 + aw * 1.2; g.setLineDash([len, len]); g.lineDashOffset = len * (1 - eo(seg(t, 0, 1.2)));
        g.shadowColor = 'rgba(242,198,109,.6)'; g.shadowBlur = 14; g.stroke(); g.restore();
        // звёздочка-вспышка у полумесяца
        const sp = seg(t, 1.6, 2.2);
        if (sp > 0 && sp < 1) { g.save(); g.globalAlpha = Math.sin(sp * Math.PI); g.fillStyle = '#fff'; g.translate(cx + aw * 0.18, top + ah * 0.32); g.rotate(sp); const k = aw * 0.08 * (0.5 + sp); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? k * 0.25 : k; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill(); g.restore(); }

        // дуга солнца с пятью временами (1,8–4,8 с), затем компас (4,6–6,6 с)
        const cy = H * 0.52, x0 = W * 0.1, x1 = W * 0.9, amp = Math.min(H * 0.09, 70);
        const yAt = u => cy - Math.sin(u * Math.PI) * amp;
        const arcA = seg(t, 1.8, 2.2) * (1 - seg(t, 4.6, 5.0));
        if (arcA > 0) {
          g.save(); g.globalAlpha = arcA;
          g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 - 10, cy); g.lineTo(x1 + 10, cy); g.stroke();
          const drawU = eo(seg(t, 1.8, 3.0));
          g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; g.setLineDash([6, 6]); g.beginPath();
          for (let i = 0; i <= 60 * drawU; i++) { const u = i / 60; g.lineTo(x0 + (x1 - x0) * u, yAt(u)); } g.stroke(); g.setLineDash([]);
          const sunU = 0.04 + 0.92 * eo(seg(t, 2.2, 4.4));
          TIMES.forEach((tm, i) => {
            const u = 0.08 + i * 0.21, px = x0 + (x1 - x0) * u, py = yAt(u);
            const hit = sunU >= u, ring = hit ? seg(t, 2.2 + (u - 0.04) / 0.92 * 2.2, 2.2 + (u - 0.04) / 0.92 * 2.2 + 0.6) : 0;
            g.fillStyle = hit ? GOLD : 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(px, py, hit ? 6 : 4.5, 0, 7); g.fill();
            if (ring > 0 && ring < 1) { g.strokeStyle = 'rgba(242,198,109,' + (1 - ring) + ')'; g.lineWidth = 2; g.beginPath(); g.arc(px, py, 6 + ring * 22, 0, 7); g.stroke(); }
            g.fillStyle = hit ? '#fff' : 'rgba(255,255,255,.6)'; g.font = '700 ' + Math.round(cl(m * 0.036, 11, 15)) + 'px ' + FONT; g.textAlign = 'center';
            g.fillText(tm, px, py + (i % 2 ? 28 : -16));
          });
          const sx = x0 + (x1 - x0) * sunU, sy = yAt(sunU);
          const sg = g.createRadialGradient(sx, sy, 2, sx, sy, 34); sg.addColorStop(0, 'rgba(255,220,140,1)'); sg.addColorStop(0.35, 'rgba(255,194,61,.85)'); sg.addColorStop(1, 'rgba(255,194,61,0)');
          g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, 34, 0, 7); g.fill();
          // колокольчик качается, когда солнце доходит до времени
          const bell = seg(t, 3.2, 4.6);
          if (bell > 0) { g.save(); g.translate(W / 2, cy + amp * 0.2 + 34); g.rotate(Math.sin(bell * Math.PI * 6) * 0.35 * (1 - bell)); g.globalAlpha = arcA * Math.min(1, bell * 4); g.font = Math.round(cl(m * 0.08, 24, 36)) + 'px ' + FONT; g.textAlign = 'center'; g.fillText('🔔', 0, 0); g.restore(); }
          g.restore();
        }
        const cA = seg(t, 4.8, 5.2) * (1 - seg(t, 6.3, 6.8));
        if (cA > 0) {
          const R = Math.min(W * 0.2, 80), ccy = cy;
          g.save(); g.globalAlpha = cA; g.translate(W / 2, ccy); g.scale(0.85 + 0.15 * eb(seg(t, 4.8, 5.3)), 0.85 + 0.15 * eb(seg(t, 4.8, 5.3)));
          g.strokeStyle = TEAL; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
          g.strokeStyle = 'rgba(88,199,184,.5)'; g.lineWidth = 2;
          for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r1 = R - (i % 6 ? 6 : 12); g.beginPath(); g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); g.lineTo(Math.cos(a) * (R - 2), Math.sin(a) * (R - 2)); g.stroke(); }
          const q = seg(t, 5.0, 6.2), ang = -2.2 + 2.9 * eo(q) + Math.sin(q * 14) * 0.25 * (1 - q);
          g.rotate(ang); g.fillStyle = TEAL; g.beginPath(); g.moveTo(0, -R * 0.78); g.lineTo(R * 0.13, 0); g.lineTo(-R * 0.13, 0); g.closePath(); g.fill();
          g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.moveTo(0, R * 0.55); g.lineTo(R * 0.1, 0); g.lineTo(-R * 0.1, 0); g.closePath(); g.fill();
          g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill();
          g.restore();
        }
        // в конце: тёплое свечение под аркой вместо дуги
        const fin = seg(t, 6.5, 7.2);
        if (fin > 0) { const fg = g.createRadialGradient(W / 2, H * 0.52, 4, W / 2, H * 0.52, m * 0.45); fg.addColorStop(0, 'rgba(88,199,184,' + 0.28 * fin + ')'); fg.addColorStop(1, 'rgba(88,199,184,0)'); g.fillStyle = fg; g.fillRect(0, 0, W, H); }
        const vc = voiceCap(); setCap(vc !== null ? vc : t < 1.9 ? -1 : t < 3.3 ? 0 : t < 4.8 ? 1 : t < 6.5 ? 2 : 3);
      }
      function setCap(ci) {
        if (ci !== capI) {
          capI = ci;
          if (ci >= 0 && ci < 3) { cap.classList.remove('on'); const c = caps[ci]; setTimeout(() => { cap.textContent = c; cap.classList.add('on'); }, 120); }
          else cap.classList.remove('on');
          if (ci === 3) end.classList.add('fin');
        }
      }
      function canvasScene() {
        if (reduce || !g) { t0 = -1; frame(DUR); end.classList.add('fin'); return; }
        startAudio(); raf = requestAnimationFrame(loop);
      }
      // объёмная версия — готовое видео из приложения (без интернета); если не играет, рисуем сцену кодом
      if (h.video && !reduce && typeof d.createElement('video').play === 'function') {
        vid = d.createElement('video'); vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.preload = 'auto';
        vid.src = h.video; cv.replaceWith(vid);
        let started = false;
        const fallback = () => { if (started || done) return; started = true; vid.replaceWith(cv); vid = null; canvasScene(); };
        const tick = () => { if (done || !vid) return; const t = vid.currentTime, vc = voiceCap(); setCap(vc !== null ? vc : t < 0.4 ? -1 : t < 2.0 ? 0 : t < 3.6 ? 1 : t < 5.4 ? 2 : 3); if (!vid.ended || (voc && !voc.ended)) raf = requestAnimationFrame(tick); };
        vid.addEventListener('playing', () => { if (!started) { started = true; startAudio(); raf = requestAnimationFrame(tick); } });
        vid.addEventListener('ended', () => { if (!voc || voc.ended) setCap(3); });
        if (voc) voc.addEventListener('ended', () => setCap(3));
        vid.addEventListener('error', fallback);
        setTimeout(fallback, 2500);
        const pr = vid.play(); if (pr && pr.catch) pr.catch(fallback);
        return;
      }
      canvasScene();
      function loop(now) {
        if (done) return;
        if (!t0) t0 = now;
        const t = (now - t0) / 1000;
        frame(Math.min(t, DUR));
        if (t < DUR) raf = requestAnimationFrame(loop); else t0 = -1;
      }
    });
  }
  root.NSAd = { show, DUR };
})(this);
