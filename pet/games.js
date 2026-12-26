// Petwo: три мини-игры. Games.run(id, {pet: svg-строка, foods, onEnd(score)}) рисует игру поверх экрана.
// catch — лови ягоды, hop — прыжки по облакам, pairs — найди пары. Очки: чем больше, тем лучше.
(function (root) {
  'use strict';
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild };
  const img = src => new Promise(r => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 320; c.getContext('2d').drawImage(i, 0, 0, 320, 320); r(c) }; i.onerror = () => r(null); i.src = src });

  // клетка нарисованного листа (props/*.webp) отдельной картинкой
  const sheets = {}, cell = (f, n, i) => (sheets[f] = sheets[f] || new Promise(r => { const m = new Image(); m.onload = () => r(m); m.onerror = () => { sheets[f] = null; r(null) }; m.src = 'props/' + f + '.webp' })).then(m => { if (!m) return null; const s = m.naturalHeight, c = document.createElement('canvas'); c.width = c.height = s; c.getContext('2d').drawImage(m, i * s, 0, s, s, 0, 0, s, s); return c });
  const FOODS = ['berry', 'soup', 'pear', 'melon', 'donut', 'cake', 'ice', 'sushi'], night = () => { const h = new Date().getHours(); return h < 6 || h >= 21 };
  const plus = (x, t, X, Y, a) => { x.globalAlpha = a; x.font = '900 24px Nunito,sans-serif'; x.textAlign = 'center'; x.lineWidth = 5; x.lineJoin = 'round'; x.strokeStyle = '#fff8ea'; x.strokeText(t, X, Y); x.fillStyle = '#c9485c'; x.fillText(t, X, Y); x.globalAlpha = 1 };

  function shell(host, onQuit, right) {
    const g = el(`<div class="game"><canvas></canvas><div class="hud"><button class="rnd" aria-label="✕">${Art.icon('x')}</button><div class="grow"></div>${right || ''}<div class="pill sc">${Art.icon('coin')}<b>0</b></div></div></div>`);
    g.querySelector('.rnd').onclick = onQuit; host.append(g); return g;
  }
  function canvas(g) {
    const c = g.querySelector('canvas'), x = c.getContext('2d'), fit = () => { const r = g.getBoundingClientRect(), k = Math.min(2.5, root.devicePixelRatio || 1); c.width = r.width * k; c.height = r.height * k; x.setTransform(k, 0, 0, k, 0, 0); c.W = r.width; c.H = r.height };
    fit(); addEventListener('resize', fit); return { c, x, off: () => removeEventListener('resize', fit) };
  }

  // живой зверь в мини-играх: те же кадры, что в комнате; пока их нет (или телефон не успел), остаётся портрет
  const film = (o, H, fn) => { const p = o.pack; if (!p || !p.ix) return Promise.resolve(null); const s = H / p.ix.tall, k = Math.min(2, root.devicePixelRatio || 1); return Promise.race([fn((c, l) => p.film(c, l, s, k), p.ix, s).catch(() => null), new Promise(r => setTimeout(r, 4000, null))]) };
  const put = (x, f) => x.drawImage(f.i, f.x, f.y, f.w, f.h);

  async function catchGame(host, o) {
    let done = false, score = 0, left = 40, lives = 3; const finish = () => { if (done) return; done = true; cv.off(); g.remove(); o.onEnd(score) };
    const g = shell(host, finish, `<div class="pill lv">${Art.icon('heart').repeat(3)}</div><div class="pill tm">40</div>`), cv = canvas(g), { c, x } = cv, sc = g.querySelector('.sc b'), lv = g.querySelectorAll('.lv .ic'), tm = g.querySelector('.tm');
    g.style.background = `url(${Art.roomSrc('garden', night() ? 'night' : 'day')}) 50% 100%/cover`; const tall = Math.min(170, c.W * .42) * (o.pack && o.pack.ix && o.pack.ix.tall > 600 ? 1.3 : 1.05);
    const [F, bad, pet, ...good] = await Promise.all([film(o, tall, async (get, ix, s) => ({ still: { '-1': (await get('go', [0]))[0], 1: (await get('gor', [0]))[0] }, walk: { '-1': await get('walk2'), 1: await get('walk2r') }, turn: { '-1': await get('turnr'), 1: await get('turn') }, v: ix.clips.walk2.step * s * 15 })), cell('game', 4, 0), img(o.pet), ...['berry', 'pear', 'donut', 'ice', 'melon', 'cake'].map(f => cell('food', 8, FOODS.indexOf(f)))]);
    const bg = new Image(); bg.src = Art.roomSrc('garden', night() ? 'night' : 'day'); let px = c.W / 2, tx = px, items = [], last = performance.now(), sp = 0, tilt = 0, pop = [], dir = -1, to = 0, tt = 0, ph = 0, go = false, up = 0; const top = F ? tall * .9 : 0;
    g.addEventListener('pointermove', e => { tx = e.clientX - g.getBoundingClientRect().left }); g.addEventListener('pointerdown', e => { tx = e.clientX - g.getBoundingClientRect().left });
    (function loop(now) {
      if (done) return; const dt = Math.min(.05, (now - last) / 1000); last = now; left -= dt; if (left <= 0) return finish(); tm.textContent = Math.ceil(left);
      const W = c.W, H = c.H, t = 40 - left, S = Math.min(170, W * .42), gy = H - 96; sp -= dt;
      if (sp <= 0) { sp = Math.max(.34, .85 - t * .014); const b = Math.random() < .16 + t * .004; items.push({ x: 30 + Math.random() * (W - 60), y: -40, v: 170 + t * 6 + Math.random() * 60, b, i: b ? bad : good[Math.random() * good.length | 0], r: Math.random() * 6, a: 0 }) }
      const mg = F ? S * .42 + 24 : 0, dx = Math.max(mg, Math.min(W - mg, tx)) - px, ox = px; px += F ? Math.max(-560 * dt, Math.min(560 * dt, dx * Math.min(1, dt * 11))) : dx * Math.min(1, dt * 14); const v = dt ? (px - ox) / dt : 0; up = Math.max(0, up - dt * 3.4); tilt += (Math.max(-.3, Math.min(.3, dx * .006)) - tilt) * .2;
      if (bg.naturalWidth) { const k = Math.max(W / bg.naturalWidth, H / bg.naturalHeight), w = bg.naturalWidth * k, h = bg.naturalHeight * k; x.drawImage(bg, (W - w) / 2, H - h, w, h) } else { x.fillStyle = '#bfe3c8'; x.fillRect(0, 0, W, H) }
      { x.save(); x.translate(px, gy + S * .035); x.scale(1, .22); const q = x.createRadialGradient(0, 0, 2, 0, 0, S * .52); q.addColorStop(0, 'rgba(48,40,84,.55)'); q.addColorStop(.6, 'rgba(48,40,84,.28)'); q.addColorStop(1, 'rgba(48,40,84,0)'); x.fillStyle = q; x.fillRect(-S, -S, S * 2, S * 2); x.restore() }
      for (const f of items) { f.y += f.v * dt; f.a += dt * 1.4; x.save(); x.translate(f.x, f.y); x.rotate(Math.sin(f.a + f.r) * .35); if (f.i) x.drawImage(f.i, -30, -30, 60, 60); x.restore();
        if (!f.x0 && f.y > gy - (top || S * .62) && f.y < gy && Math.abs(f.x - px) < S * .42) { f.x0 = 1; if (f.b) { lives--; lv.forEach((q, i) => q.classList.toggle('off', i >= lives)); root.Sfx && Sfx('no'); g.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 160); if (lives <= 0) return setTimeout(finish, 250) } else { score++; sc.textContent = score; root.Sfx && Sfx('pop', score % 8); pop.push({ x: f.x, y: f.y, t: 0 }); if (!up) up = 1 } } }
      items = items.filter(f => !f.x0 && f.y < H + 60);
      if (F) { // идёт за пальцем: разворот, шаги (чем быстрее, тем чаще), остановка — только когда лапы встали
        const w = v > 45 ? 1 : v < -45 ? -1 : dir; if (!tt && w !== dir) { tt = 1e-6; to = w; go = false } if (tt && (tt += dt / .24) >= 1) { tt = 0; dir = to } const N = F.walk[dir].length; if (!tt) { if (Math.abs(v) > 22) go = true; if (go) { ph += dt * 15 * Math.max(1.2, Math.min(3, Math.abs(v) / F.v)); if (ph >= N) { ph -= N; if (Math.abs(v) < 22) { go = false; ph = 0 } } } }
        const f = tt ? F.turn[to][Math.min(F.turn[to].length - 1, tt * F.turn[to].length | 0)] : go ? F.walk[dir][ph | 0] : F.still[dir]; x.save(); x.translate(px, gy + S * .05 - Math.sin(up * Math.PI) * 13); x.rotate(tilt * .3); put(x, f); x.restore() }
      else if (pet) { x.save(); x.translate(px, gy); x.rotate(tilt); x.drawImage(pet, -S * .62, -S * 1.14 + Math.abs(Math.sin(now / 120)) * -Math.min(8, Math.abs(dx)), S * 1.24, S * 1.24); x.restore() }
      for (const p of pop) { p.t += dt; plus(x, '+1', p.x, p.y - p.t * 60, Math.max(0, 1 - p.t * 1.6)) } pop = pop.filter(p => p.t < .7);
      requestAnimationFrame(loop);
    })(last);
  }

  async function hopGame(host, o) {
    let done = false, best = 0; const finish = () => { if (done) return; done = true; cv.off(); g.remove(); o.onEnd(best) };
    const g = shell(host, finish), cv = canvas(g), { c, x } = cv, sc = g.querySelector('.sc b'), size = Math.min(96, c.W * .25) * (o.pack && o.pack.ix && o.pack.ix.tall > 600 ? 1.3 : 1.12), [F, pet, ...cl] = await Promise.all([film(o, size, (get, ix) => { const C = ix.clips.pounce, l = C.s.map(i => ix.floor - C.f[i][3] - C.f[i][5]), m = l.indexOf(Math.max(...l)); return get('pounce', [-3, -2, -1, 0, 1, 2].map(d => Math.max(0, Math.min(C.n - 1, m + d)))) }), img(o.pet), cell('game', 4, 1), cell('game', 4, 2), cell('game', 4, 3), cell('life', 10, 9)]), sky = document.createElement('canvas'); // небо рисуем один раз: неровные мазки поверх перехода цвета
    { sky.width = 256; sky.height = 512; const q = sky.getContext('2d'); for (let i = 0; i < 2600; i++) { const Y = Math.random() * 512, a = Math.random() < .5; q.globalAlpha = .025 + Math.random() * .05; q.strokeStyle = a ? '#fff' : '#3d5fa8'; q.lineCap = 'round'; q.lineWidth = 3 + Math.random() * 9; const X = Math.random() * 300 - 20, l = 20 + Math.random() * 60; q.beginPath(); q.moveTo(X, Y); q.quadraticCurveTo(X + l / 2, Y - 3 + Math.random() * 6, X + l, Y + 2); q.stroke() } }
    const W = c.W, H = c.H, S = Math.min(96, W * .25), G = 1500, J = 820; let px = W / 2, py = H - 190, vy = -J, tx = px, cam = 0, last = performance.now(), pads = [], top = H - 120, sq = 0, side = 1;
    const add = (y, first) => { const h = -y / 90, w = Math.max(54, 96 - h * .5); pads.push({ x: first ? W / 2 : w / 2 + Math.random() * (W - w), y, w: first ? W * .7 : w, m: !first && h > 12 && Math.random() < Math.min(.55, h * .008) ? (Math.random() < .5 ? -1 : 1) * (50 + h) : 0, b: !first && h > 20 && Math.random() < .16, c: Math.random() * 3 | 0 }) };
    add(H - 110, 1); for (let y = H - 200; y > -H; y -= 92) { add(y); top = y }
    const move = e => { tx = e.clientX - g.getBoundingClientRect().left }; g.addEventListener('pointermove', move); g.addEventListener('pointerdown', move);
    (function loop(now) {
      if (done) return; const dt = Math.min(.033, (now - last) / 1000); last = now; px += (tx - px) * Math.min(1, dt * 11); vy += G * dt; const oy = py; py += vy * dt; sq *= .88;
      for (const p of pads) { if (p.m) { p.x += p.m * dt; if (p.x < p.w / 2 || p.x > W - p.w / 2) p.m *= -1 } if (vy > 0 && !p.dead && oy <= p.y && py >= p.y && Math.abs(px - p.x) < p.w / 2 + S * .22) { py = p.y; vy = -J; sq = 1; if (p.b) p.dead = 1; root.Sfx && Sfx('hop') } }
      if (py - cam < H * .42) cam = py - H * .42; const h = Math.max(0, Math.round(-(cam) / 40)); if (h > best) { best = h; sc.textContent = best }
      while (top > cam - 120) { top -= Math.min(150, 92 + -top / 260); add(top) } pads = pads.filter(p => p.y < cam + H + 60 && !(p.dead && p.y < cam - 9e9)); if (py > cam + H + S) return finish();
      const k = Math.min(1, -cam / 9000), mix = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * k)); const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgb(${mix([122, 182, 218], [28, 28, 84])})`); gr.addColorStop(1, `rgb(${mix([250, 226, 204], [104, 84, 158])})`); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.drawImage(sky, 0, 0, W, H);
      x.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { const X = i * 97 % W, Y = ((i * 211 - cam * .25) % (H + 40) + H + 40) % (H + 40) - 20; if (k > .25) { x.globalAlpha = (k - .25) * 1.2; x.beginPath(); x.arc(X, Y, 1.6 + i % 3 * .6, 0, 7); x.fill() } else if (i % 6 === 0 && cl[3]) { x.globalAlpha = .34; const z = 90 + i * 3; x.drawImage(cl[3], X - z / 2, Y - z / 2, z, z) } } x.globalAlpha = 1;
      for (const p of pads) { if (p.dead) p.y += 420 * dt; const Y = p.y - cam; x.save(); x.translate(p.x, Y); const w = p.w / 2; x.globalAlpha = p.b ? .85 : 1; const q = cl[p.b ? 2 : p.m ? 1 : 0], z = p.w * 1.24; if (q) x.drawImage(q, -z / 2, -z * .36, z, z); x.globalAlpha = 1; x.restore() }
      if (F) { // присел, оттолкнулся, вытянулся, приземлился: кадр выбирает скорость
        const q = (vy + J) / (2 * J), f = F[q < .07 ? 0 : q < .16 ? 1 : q < .36 ? 2 : q < .64 ? 3 : q < .86 ? 4 : 5]; if (Math.abs(tx - px) > 9) side = tx > px ? -1 : 1; x.save(); x.translate(Math.max(f.w * .46, Math.min(W - f.w * .46, px)), py - cam + 5); /* у края морда не уходит за экран */ x.rotate(Math.max(-.16, Math.min(.16, (tx - px) * .003))); x.scale(side * (1 + sq * .1), 1 - sq * .14); x.translate(-(f.x + f.w * .5) * .6, 0); put(x, f); x.restore() }
      else if (pet) { x.save(); x.translate(px, py - cam); x.rotate(Math.max(-.25, Math.min(.25, (tx - px) * .004))); x.scale(1 + sq * .16, 1 - sq * .2); x.drawImage(pet, -S * .7, -S * 1.31, S * 1.4, S * 1.4); x.restore() }
      requestAnimationFrame(loop);
    })(last);
  }

  function pairsGame(host, o) {
    let done = false, open = [], found = 0, miss = 0; const N = 10; // 20 карточек
    const score = () => Math.max(5, 60 - miss * 2); const finish = () => { if (done) return; done = true; g.remove(); o.onEnd(found === N ? score() : found * 2) };
    const g = shell(host, finish), sc = g.querySelector('.sc b'); g.querySelector('canvas').remove(); g.style.background = `linear-gradient(#fff4e2b0,#fff4e266 30%,#fff4e200 60%),url(${Art.roomSrc('sakura', night() ? 'night' : 'day')}) 50% 50%/cover`;
    const faces = Object.keys(Art.FOOD).map(f => Art.snack(f)).concat([o.still, Art.icon('heart')]).slice(0, N), deck = faces.concat(faces).map((s, i) => ({ s, k: i % N })).sort(() => Math.random() - .5);
    const box = el('<div class="cards"></div>'); deck.forEach(d => { const b = document.createElement('button'); b.className = 'cardb h'; b.innerHTML = d.s; b.onclick = () => {
      if (open.length === 2 || !b.classList.contains('h')) return; b.classList.remove('h'); open.push([b, d.k]); root.Sfx && Sfx('pop', d.k % 8);
      if (open.length === 2) { const [p, q] = open; if (p[1] === q[1]) { found++; sc.textContent = found; setTimeout(() => { p[0].classList.add('k'); q[0].classList.add('k'); open = []; root.Sfx && Sfx('coin'); if (found === N) setTimeout(finish, 350) }, 380) } else { miss++; setTimeout(() => { p[0].classList.add('h'); q[0].classList.add('h'); open = [] }, 700) } } }; box.append(b) }); g.append(box);
  }
  root.Games = { run: (id, o) => ({ catch: catchGame, hop: hopGame, pairs: pairsGame })[id](document.getElementById('app'), o), img };
})(window);
