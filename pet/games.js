// Twoleaf: три мини-игры. Games.run(id, {pet: svg-строка, foods, onEnd(score)}) рисует игру поверх экрана.
// catch — лови ягоды, hop — прыжки по листьям, pairs — найди пары. Очки: чем больше, тем лучше.
(function (root) {
  'use strict';
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild };
  const img = svg => new Promise(r => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 320; c.getContext('2d').drawImage(i, 0, 0, 320, 320); r(c) }; i.onerror = () => r(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="320" height="320" ')) });

  function shell(host, onQuit, right) {
    const g = el(`<div class="game"><canvas></canvas><div class="hud"><button class="rnd" aria-label="✕">${Art.icon('x')}</button><div class="grow"></div>${right || ''}<div class="pill sc">${Art.icon('flower')}<b>0</b></div></div></div>`);
    g.querySelector('.rnd').onclick = onQuit; host.append(g); return g;
  }
  function canvas(g) {
    const c = g.querySelector('canvas'), x = c.getContext('2d'), fit = () => { const r = g.getBoundingClientRect(), k = Math.min(2.5, root.devicePixelRatio || 1); c.width = r.width * k; c.height = r.height * k; x.setTransform(k, 0, 0, k, 0, 0); c.W = r.width; c.H = r.height };
    fit(); addEventListener('resize', fit); return { c, x, off: () => removeEventListener('resize', fit) };
  }

  async function catchGame(host, o) {
    let done = false, score = 0, left = 40, lives = 3; const finish = () => { if (done) return; done = true; cv.off(); g.remove(); o.onEnd(score) };
    const g = shell(host, finish, `<div class="pill lv">${'♥'.repeat(3)}</div><div class="pill tm">40</div>`), cv = canvas(g), { c, x } = cv, sc = g.querySelector('.sc b'), lv = g.querySelector('.lv'), tm = g.querySelector('.tm');
    lv.style.color = '#ff4f7b';
    const good = await Promise.all(['berry', 'pear', 'donut', 'ice'].map(f => img(Art.food(f)))), bad = await img('<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g stroke="#5b3f8f" stroke-width="6" stroke-linecap="round">' + [0, 45, 90, 135].map(a => `<path d="M32 6V58" transform="rotate(${a} 32 32)"/>`).join('') + '</g><circle cx="32" cy="32" r="18" fill="#7d5bc0"/><circle cx="26" cy="30" r="3.500" fill="#fff"/><circle cx="38" cy="30" r="3.500" fill="#fff"/><path d="M26 41C29 37 35 37 38 41" stroke="#fff" stroke-width="3" fill="none"/></svg>'), pet = await img(o.pet);
    let px = c.W / 2, tx = px, items = [], last = performance.now(), sp = 0, tilt = 0, pop = [];
    g.addEventListener('pointermove', e => { tx = e.clientX - g.getBoundingClientRect().left }); g.addEventListener('pointerdown', e => { tx = e.clientX - g.getBoundingClientRect().left });
    (function loop(now) {
      if (done) return; const dt = Math.min(.05, (now - last) / 1000); last = now; left -= dt; if (left <= 0) return finish(); tm.textContent = Math.ceil(left);
      const W = c.W, H = c.H, t = 40 - left, S = Math.min(130, W * .32), gy = H - 96; sp -= dt;
      if (sp <= 0) { sp = Math.max(.34, .85 - t * .014); const b = Math.random() < .16 + t * .004; items.push({ x: 30 + Math.random() * (W - 60), y: -40, v: 170 + t * 6 + Math.random() * 60, b, i: b ? bad : good[Math.random() * 4 | 0], r: Math.random() * 6, a: 0 }) }
      const dx = tx - px; px += dx * Math.min(1, dt * 14); tilt += (Math.max(-.3, Math.min(.3, dx * .006)) - tilt) * .2;
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#79c9ff'); gr.addColorStop(1, '#e2f6ff'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff'; x.globalAlpha = .8; for (const [a, b, s] of [[.2, .2, 1], [.75, .32, 1.3], [.4, .5, .8]]) { x.beginPath(); const X = ((a * W + t * 8 * s) % (W + 120)) - 60, Y = b * H; x.arc(X, Y, 22 * s, 0, 7); x.arc(X + 24 * s, Y + 4, 18 * s, 0, 7); x.arc(X - 24 * s, Y + 6, 16 * s, 0, 7); x.fill() } x.globalAlpha = 1;
      x.fillStyle = '#5cc26a'; x.beginPath(); x.ellipse(W / 2, H + 60, W * .9, 170, 0, 0, 7); x.fill();
      for (const f of items) { f.y += f.v * dt; f.a += dt * 1.4; x.save(); x.translate(f.x, f.y); x.rotate(Math.sin(f.a + f.r) * .35); if (f.i) x.drawImage(f.i, -25, -25, 50, 50); x.restore();
        if (!f.x0 && f.y > gy - S * .62 && f.y < gy && Math.abs(f.x - px) < S * .42) { f.x0 = 1; if (f.b) { lives--; lv.textContent = '♥'.repeat(Math.max(0, lives)); root.Sfx && Sfx('no'); g.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 160); if (lives <= 0) return setTimeout(finish, 250) } else { score++; sc.textContent = score; root.Sfx && Sfx('pop', score % 8); pop.push({ x: f.x, y: f.y, t: 0 }) } } }
      items = items.filter(f => !f.x0 && f.y < H + 60);
      if (pet) { x.save(); x.translate(px, gy); x.rotate(tilt); x.drawImage(pet, -S / 2, -S * .9 + Math.abs(Math.sin(now / 120)) * -Math.min(8, Math.abs(dx)), S, S); x.restore() }
      x.font = '900 22px Nunito,sans-serif'; x.textAlign = 'center'; x.fillStyle = '#ff4f7b'; for (const p of pop) { p.t += dt; x.globalAlpha = Math.max(0, 1 - p.t * 1.6); x.fillText('+1', p.x, p.y - p.t * 60) } x.globalAlpha = 1; pop = pop.filter(p => p.t < .7);
      requestAnimationFrame(loop);
    })(last);
  }

  async function hopGame(host, o) {
    let done = false, best = 0; const finish = () => { if (done) return; done = true; cv.off(); g.remove(); o.onEnd(best) };
    const g = shell(host, finish), cv = canvas(g), { c, x } = cv, sc = g.querySelector('.sc b'), pet = await img(o.pet);
    const W = c.W, H = c.H, S = Math.min(96, W * .25), G = 1500, J = 820; let px = W / 2, py = H - 190, vy = -J, tx = px, cam = 0, last = performance.now(), pads = [], top = H - 120, sq = 0, stars = [];
    const add = (y, first) => { const h = -y / 90, w = Math.max(54, 96 - h * .5); pads.push({ x: first ? W / 2 : w / 2 + Math.random() * (W - w), y, w: first ? W * .7 : w, m: !first && h > 12 && Math.random() < Math.min(.55, h * .008) ? (Math.random() < .5 ? -1 : 1) * (50 + h) : 0, b: !first && h > 20 && Math.random() < .16, c: Math.random() * 3 | 0 }) };
    add(H - 110, 1); for (let y = H - 200; y > -H; y -= 92) { add(y); top = y }
    const move = e => { tx = e.clientX - g.getBoundingClientRect().left }; g.addEventListener('pointermove', move); g.addEventListener('pointerdown', move);
    (function loop(now) {
      if (done) return; const dt = Math.min(.033, (now - last) / 1000); last = now; px += (tx - px) * Math.min(1, dt * 11); vy += G * dt; const oy = py; py += vy * dt; sq *= .88;
      for (const p of pads) { if (p.m) { p.x += p.m * dt; if (p.x < p.w / 2 || p.x > W - p.w / 2) p.m *= -1 } if (vy > 0 && !p.dead && oy <= p.y && py >= p.y && Math.abs(px - p.x) < p.w / 2 + S * .22) { py = p.y; vy = -J; sq = 1; if (p.b) p.dead = 1; root.Sfx && Sfx('hop') } }
      if (py - cam < H * .42) cam = py - H * .42; const h = Math.max(0, Math.round(-(cam) / 40)); if (h > best) { best = h; sc.textContent = best }
      while (top > cam - 120) { top -= Math.min(150, 92 + -top / 260); add(top) } pads = pads.filter(p => p.y < cam + H + 60 && !(p.dead && p.y < cam - 9e9)); if (py > cam + H + S) return finish();
      const k = Math.min(1, -cam / 9000), mix = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * k)); const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgb(${mix([108, 200, 255], [26, 20, 78])})`); gr.addColorStop(1, `rgb(${mix([222, 246, 255], [110, 80, 170])})`); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { const X = i * 97 % W, Y = ((i * 211 - cam * .25) % (H + 40) + H + 40) % (H + 40) - 20; if (k > .25) { x.globalAlpha = (k - .25) * 1.2; x.beginPath(); x.arc(X, Y, 1.6 + i % 3 * .6, 0, 7); x.fill() } else if (i % 6 === 0) { x.globalAlpha = .75; x.beginPath(); x.ellipse(X, Y, 44, 17, 0, 0, 7); x.arc(X - 12, Y - 10, 17, 0, 7); x.arc(X + 14, Y - 13, 20, 0, 7); x.fill() } } x.globalAlpha = 1;
      for (const p of pads) { if (p.dead) p.y += 420 * dt; const Y = p.y - cam; x.save(); x.translate(p.x, Y); x.fillStyle = p.b ? '#ffb03b' : p.m ? '#ff8fb1' : ['#4fc26b', '#3fb38a', '#7ccf4c'][p.c]; x.beginPath(); x.moveTo(-p.w / 2, 0); x.quadraticCurveTo(0, -14, p.w / 2, 0); x.quadraticCurveTo(0, 30, -p.w / 2, 0); x.fill(); x.strokeStyle = '#ffffff99'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-p.w * .36, 1); x.quadraticCurveTo(0, 6, p.w * .36, 1); x.stroke(); x.restore() }
      if (pet) { x.save(); x.translate(px, py - cam); x.rotate(Math.max(-.25, Math.min(.25, (tx - px) * .004))); x.scale(1 + sq * .16, 1 - sq * .2); x.drawImage(pet, -S * .62, -S * 1.13, S * 1.24, S * 1.24); x.restore() }
      requestAnimationFrame(loop);
    })(last);
  }

  function pairsGame(host, o) {
    let done = false, open = [], found = 0, miss = 0; const N = 10; // 20 карточек
    const score = () => Math.max(5, 60 - miss * 2); const finish = () => { if (done) return; done = true; g.remove(); o.onEnd(found === N ? score() : found * 2) };
    const g = shell(host, finish), sc = g.querySelector('.sc b'); g.querySelector('canvas').remove(); g.style.background = 'linear-gradient(#b8a4ff,#ffd0e4)';
    const faces = Object.keys(Art.FOOD).map(f => Art.food(f)).concat([o.pet, Art.wear('crown')]).slice(0, N), deck = faces.concat(faces).map((s, i) => ({ s, k: i % N })).sort(() => Math.random() - .5);
    const box = el('<div class="cards"></div>'); deck.forEach(d => { const b = document.createElement('button'); b.className = 'cardb h'; b.innerHTML = d.s; b.onclick = () => {
      if (open.length === 2 || !b.classList.contains('h')) return; b.classList.remove('h'); open.push([b, d.k]); root.Sfx && Sfx('pop', d.k % 8);
      if (open.length === 2) { const [p, q] = open; if (p[1] === q[1]) { found++; sc.textContent = found; setTimeout(() => { p[0].classList.add('k'); q[0].classList.add('k'); open = []; root.Sfx && Sfx('coin'); if (found === N) setTimeout(finish, 350) }, 380) } else { miss++; setTimeout(() => { p[0].classList.add('h'); q[0].classList.add('h'); open = [] }, 700) } } }; box.append(b) }); g.append(box);
  }
  root.Games = { run: (id, o) => ({ catch: catchGame, hop: hopGame, pairs: pairsGame })[id](document.getElementById('app'), o), img };
})(window);
