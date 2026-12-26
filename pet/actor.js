// Petwo: живой зверь в комнате. Кадры — actor/<зверь-окрас>/ (собирает pet-app/scripts/pack-all.sh, он же пишет actor/list.js), поведение — ниже.
// Клип всегда начинается и кончается в ключевой позе (SIT, STAND, STANDR, WALK, WALKR, EAT, SLEEP), поэтому любые дела — это путь по клипам.
// Шаги не скользят: сдвиг в каждом кадре задан аниматором (dx, step), поэтому к цели кошка приходит за целое число циклов, а миска стоит там, куда она пришла.
// Мир шире экрана: холст и комната лежат в одной подложке, камера двигает её следом за зверем. Все x здесь — в мире (0…W), на экран переводит head().
// Размеры, пол, вылет, где рот и лапа — всё из index.json, поэтому кошка, собака и жираф живут по одному коду.
// Кадры лежат сжатыми в памяти (Blob) и раскодируются на несколько шагов вперёд; готовых картинок хранится немного.
(function (root) {
  'use strict';
  const FPS = 15, STEP = 1000 / FPS, LOOK = 8, NEAR = 26, FADE = 3; // NEAR — отличие от ключевой позы, при котором клип можно оборвать; FADE — длина смягчения стыка в кадрах
  const KIT = { cat: { bowl: 1, ball: 33, face: 58, neck: [110, 280] }, dog: { bowl: 1.12, ball: 36, face: 70, neck: [180, 320], eat: [-214, 5], trot: 1.5, paw: 1, itch: 38, life: { happy: 18, hello: 9, chase: 15, ball: 7, wash: 5 } }, giraffe: { bowl: 1.22, green: 1, ball: 37, face: 84, neck: [190, 400] } }; // посуда: размер миски (жирафу — деревянная кадка с листьями), радиус мячика; для пены: где морда и докуда шея, считая от макушки; eat — место миски от корня; собачье: trot — на зов бежит, paw — даёт лапу, itch — через сколько секунд покоя чешет ухо (idle2), life — вес дел, когда одна
  const UNIT = 493, BACK = .17; // рост сидящей кошки в точках кадра: общий масштаб для всех зверей; BACK — как далеко можно уйти вглубь
  const bell = p => p <= 0 ? 0 : p >= 1 ? 1 : p < .25 ? p * p / .375 : p > .75 ? 1 - (1 - p) * (1 - p) / .375 : (p - .125) / .75, bellD = p => (p <= 0 || p >= 1 ? 0 : p < .25 ? p * 4 : p > .75 ? (1 - p) * 4 : 1) / .75; // путь вглубь: наклон нарастает, держится, сходит на нет
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), ease = t => t * t * (3 - 2 * t);
  const BUDGET = (navigator.deviceMemory || 4) <= 3 ? 14e6 : (navigator.deviceMemory || 4) >= 6 ? 44e6 : 28e6; // байт на раскодированные кадры
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
  const pic = src => { const i = new Image(); i.src = src; return i };

  // ---------- набор кадров: индекс, куски файлов, раскодированные картинки ----------
  let bad = !root.createImageBitmap;
  const byImg = b => new Promise((r, j) => { const u = URL.createObjectURL(b), im = new Image(); im.onload = () => { URL.revokeObjectURL(u); r(im) }; im.onerror = () => { URL.revokeObjectURL(u); j(new Error('img')) }; im.src = u }), decode = b => bad ? byImg(b) : root.createImageBitmap(b).catch(() => { bad = true; return byImg(b) });
  function Pack(dir, ok, fail) {
    const p = this; p.dir = dir; p.ix = null; p.blob = {}; p.map = new Map(); p.bytes = 0; p.fly = 0; p.mark = 0; p.stat = { dec: 0, ms: 0, max: 0, slow: 0, peak: 0 };
    const get = (u, as) => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r[as]() });
    const part = (g, n) => get(dir + '/' + g + '.bin?v=' + p.ix.groups[g].v, 'blob').then(b => { p.blob[g] = b }).catch(e => { if (n > 3) throw e; return new Promise(r => setTimeout(r, 1500 * n)).then(() => part(g, n + 1)) });
    get(dir + '/index.json', 'json').then(ix => { p.ix = ix; const gs = Object.keys(ix.groups); return part(gs[0], 1).then(() => { ok(p); return gs.slice(1).reduce((q, g) => q.then(() => part(g, 1).catch(() => {})), Promise.resolve()) }) }).catch(() => fail());
  }
  Pack.prototype = {
    has(c) { const e = this.ix.clips[c]; return !!e && !!this.blob[e.g] },
    key(c, i) { return i < 0 ? c + '/s' : c + '/' + this.ix.clips[c].s[i] },
    get(c, i) { const e = this.map.get(this.key(c, i)); return e && e.img ? e : null },
    want(c, i) { // начать раскодирование, если ещё не начато; true — картинка есть или уже в работе
      const k = this.key(c, i), old = this.map.get(k); if (old) { old.mark = this.mark; return true } if (this.fly >= 3 || !this.has(c)) return false;
      const C = this.ix.clips[c], f = i < 0 ? [C.sh.o, C.sh.l] : C.f[C.s[i]], b = this.blob[C.g].slice(f[0], f[0] + f[1], 'image/webp'), e = { img: null, x: f[2] || 0, y: f[3] || 0, w: 0, h: 0, mark: this.mark, pin: 0 }, t = performance.now(); this.map.set(k, e); this.fly++;
      const done = img => { this.fly--; e.img = img; e.w = img.width || img.naturalWidth; e.h = img.height || img.naturalHeight; this.bytes += e.w * e.h * 4; const s = this.stat, d = performance.now() - t; s.dec++; s.ms += d; s.max = Math.max(s.max, d); s.peak = Math.max(s.peak, this.bytes); if (d > 60) s.slow++; if (this.wake) this.wake() };
      decode(b).then(done, () => { this.fly--; this.map.delete(k) });
      return true;
    },
    async film(c, list, s, k) { // кадры клипа для мини-игр: уменьшены до s точек экрана на точку кадра (k — плотность экрана), место — от корня и пола
      const C = this.ix.clips[c], B = this.blob[C && C.g]; if (!B) throw new Error('no ' + c); const r = [], I = this.ix; for (const i of list || C.s.map((_, i) => i)) { const f = C.f[C.s[i]], im = await decode(B.slice(f[0], f[0] + f[1], 'image/webp')), q = mk(Math.max(1, Math.round(f[4] * s * k)), Math.max(1, Math.round(f[5] * s * k))), x = q.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, q.width, q.height); if (im.close) im.close(); r.push({ i: q, x: (f[2] - I.root) * s, y: (f[3] - I.floor) * s, w: f[4] * s, h: f[5] * s }) } return r;
    },
    trim() { if (this.bytes <= BUDGET) return; for (const [k, e] of this.map) { if (!e.img || e.pin || e.mark >= this.mark - 1) continue; this.bytes -= e.w * e.h * 4; if (e.img.close) e.img.close(); e.img = null; this.map.delete(k); if (this.bytes <= BUDGET) return } },
    used(c, i) { const k = this.key(c, i), e = this.map.get(k); if (e) { this.map.delete(k); this.map.set(k, e) } } // свежее — в конец очереди на выброс
  };

  const low = i => { if (i._l) return i._l; const c = i._l = mk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(110,84,92,.20)'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-out'; const g = x.createLinearGradient(0, TH * .55, 0, TH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); return c }; // ворс в тени вещи, снизу сходит на нет
  // та же вещь в ночном свете
  const night = i => { if (i._n) return i._n; const w = i.naturalWidth || i.width, h = i.naturalHeight || i.height, c = i._n = mk(w, h), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(38,34,104,.42)'; x.fillRect(0, 0, w, h); return c };
  // ---------- миска, мячик, пузыри: картинки ----------
  let bowlI, troughI, ballI, dotI, bubI, dropI, mudI, bitI, foodI, greenI, lifeI; const tufts = {}, TW = 26, TH = 34, FOODS = ['berry', 'soup', 'pear', 'melon', 'donut', 'cake', 'ice', 'sushi'];
  const hash = k => { k = Math.imul(k ^ 0x5bd1e995, 0x27d4eb2d); return ((k ^ (k >>> 15)) >>> 0) / 4294967296 };
  function tuft(cs, kind) { // то, в чём тонут лапы: ворс ковра (wool), трава (grass) или песок (sand); 8 разных пучков в ряд, цвета взяты с картинки комнаты
    const id = kind + cs.join(); if (tufts[id]) return tufts[id]; const c = tufts[id] = mk(TW * 8, TH), x = c.getContext('2d'); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    if (kind === 'sand') { for (let k = 0; k < 8; k++) { for (let i = 0; i < 4; i++) { x.fillStyle = cs[(r() * cs.length) | 0]; x.globalAlpha = .55 + r() * .4; x.beginPath(); x.ellipse(k * TW + 8 + r() * 10, TH - 2 - r() * 4, 6 + r() * 5, 3 + r() * 3.6, (r() - .5) * .4, 0, 7); x.fill() } for (let i = 0; i < 5; i++) { x.fillStyle = cs[i % 2 ? 0 : cs.length - 1]; x.globalAlpha = .7; x.fillRect(k * TW + 3 + r() * 20, TH - 4 - r() * 8, 1.6, 1.4) } } return c }
    const g = kind === 'grass', z = kind === 'rug' ? .5 : 1, n = g ? 7 : 9; for (let k = 0; k < 8; k++) for (let i = 0; i < n; i++) { const bx = k * TW + 6 + r() * 14, h = g ? 11 + r() * 19 : (8 + r() * 11) * z, l = (r() - .5) * (g ? 13 : 9) * z, w = g ? 1.2 + r() * 1.3 : 1.6 + r() * 1.8; x.fillStyle = cs[r() * cs.length | 0]; x.globalAlpha = .75 + r() * .25; x.beginPath(); x.moveTo(bx - w, TH); x.quadraticCurveTo(bx - w * .8 + l * .3, TH - h * .6, bx + l, TH - h); x.quadraticCurveTo(bx + w * .9 + l * .3, TH - h * .5, bx + w, TH); x.fill() } return c;
  }
  function art() {
    if (bowlI) return; bowlI = pic('props/bowl.webp'); troughI = pic('props/trough.webp'); greenI = pic('props/greens.webp'); lifeI = pic('props/life.webp'); bitI = pic('props/bits.webp'); foodI = pic('props/food.webp'); ballI = pic('props/ball.webp');
    dotI = mk(128, 32); let x = dotI.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(58,38,84,.62)'); g.addColorStop(.55, 'rgba(58,38,84,.34)'); g.addColorStop(1, 'rgba(58,38,84,0)'); x.setTransform(1, 0, 0, .25, 0, 0); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    bubI = mk(96, 96); x = bubI.getContext('2d'); g = x.createRadialGradient(48, 48, 20, 48, 48, 46); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.72, 'rgba(196,226,255,.42)'); g.addColorStop(.93, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(190,205,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 96, 96); x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 6; x.beginPath(); x.arc(48, 48, 32, 3.5, 4.5); x.stroke(); x.strokeStyle = 'rgba(255,196,226,.55)'; x.lineWidth = 4; x.beginPath(); x.arc(48, 48, 36, .2, 1.3); x.stroke();
    dropI = mk(32, 32); x = dropI.getContext('2d'); g = x.createRadialGradient(12, 11, 1, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(.35, 'rgba(226,242,255,.95)'); g.addColorStop(.8, 'rgba(126,172,216,.9)'); g.addColorStop(1, 'rgba(96,140,196,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    mudI = mk(384, 320); x = mudI.getContext('2d'); x.lineCap = 'round'; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; // грязь мазками: лапы и живот
    for (let i = 0; i < 780; i++) { const q = Math.pow(r(), 1.7), px = r() * 384, py = 300 - q * 118, a = 1.35 + (r() - .5) * .8, l = 5 + r() * 13; x.strokeStyle = ['#6b4527', '#5b3a26', '#7d5636', '#4a3040'][i & 3]; x.globalAlpha = (.62 - q * .5) * (.5 + r() * .5); x.lineWidth = 2 + r() * 5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke() }
  }

  const LIGHT = { day: ['rgb(255,196,120)', .07], night: ['rgb(38,34,104)', .3] }; // как комната красит зверя; у каждой комнаты свой свет (art.js)
  // ---------- актёр ----------
  // on: {ready(), fail(), move(x, top), cam(сдвиг), z(вкл, x, y), sound(имя)}
  function Actor(host, before, on) {
    const a = this; a.on = on; a.cv = mk(2, 2); a.cv.className = 'actor'; a.cv.style.display = 'none'; host.insertBefore(a.cv, before); a.cx = a.cv.getContext('2d'); a.buf = null; a.live = false; a.paused = false; a.id = null; a.pack = null; a.key = '';
    a.W = a.H = a.floor = a.M = a.cam = a.cam1 = 0; a.u = .4; a.tall = 200; a.kit = KIT.cat; a.foam = []; a.leave = null; a.bug = null; a.did = ''; a.st = {}; a.q = []; a.cur = null; a.f = 0; a.acc = 0; a.last = 0; a.x = 0; a.y = 0; a.pose = 'SIT'; a.tail = { pose: 'SIT', x: 0, y: 0 }; a.pr = 0; a.cut = -1; a.dir = 1; a.old = null; a.fade = 0; a.ent = null; a.box = [0, 0, 1, 1]; a.bowl = null; a.ball = null; a.bub = []; a.abort = null; a.hold = false; a.t = 0; a.nap = false; a.zz = false; a.lastWalk = 0; a.pats = 0; a.itch = 0; a.stalls = 0; a.steps = 0;
    a.tick = a.tick.bind(a); a.arm = a.arm.bind(a); document.addEventListener('visibilitychange', () => { if (document.hidden) a.stop(); else { if (a.live && a.gone && performance.now() - a.gone > 90000) a.hello(); a.go_() } });
  }
  Actor.has = (kind, coat) => (root.ACTORS || []).includes(kind + '-' + coat);
  Actor.prototype = {
    // ---------- снаружи ----------
    show(key, id) { // какой зверь на сцене; новый зверь приходит от края, новый окрас того же зверя сменяется на месте
      art(); if (this.key !== key) {
        if (this.live && this.id === id && key.split('-')[0] === this.key.split('-')[0]) return this.recoat(key); this.off(); this.key = key; this.id = id; this.kit = KIT[key.split('-')[0]] || KIT.cat;
        const p = this.pack = new Pack('actor/' + key, () => { if (this.pack !== p) return; this.meas(p); p.wake = () => { if (this.pack === p) this.pump() }; this.live = true; this.cv.style.display = ''; this.size(); this.start(); this.on.ready() }, () => { if (this.pack === p) { this.off(); this.on.fail() } })
      } else if (this.id !== id) { this.id = id; if (this.live) this.start() }
    },
    recoat(key) { // примерка: пока новый окрас грузится, зверь живёт в старом, потом мягко перекрашивается, не сходя с места
      this.key = key; const drop = q => { for (const e of q.map.values()) { if (e.img && e.img.close) e.img.close(); e.img = null } q.map.clear() }, p = this.soon = new Pack('actor/' + key, () => {
        if (this.soon !== p || !this.live) return; this.meas(p); let c = this.cur; if (!c || !p.has(c.c)) { const y = this.y, x = this.x, ab = this.abort; this.abort = null; this.q.length = 0; if (ab) ab(); this.pr = 0; this.tail = { pose: 'SIT', x, y }; c = Object.assign({}, this.item('idle')); c.swap = 1 } this.freeze = true;
        const f = c.swap ? 0 : this.f, go = () => { if (this.soon !== p || !this.live) return; if (!p.get(c.c, f)) return void p.want(c.c, f); const old = this.pack; this.soon = null; this.freeze = false; this.pack = p; this.old = this.ent; this.fade = FADE + 3; this.ent = p.get(c.c, f); this.ent.pin = 1; if (c.swap) { this.cur = c; this.f = 0; this.pose = 'SIT'; this.cut = -1; this.dir = 1 } this.shE = null; this.pts = null; p.wake = () => { if (this.pack === p) this.pump() }; this.paint(); this.moved = true; this.pump(); this.go_(); setTimeout(() => drop(old), 1200) }; p.wake = go; go()
      }, () => { if (this.soon === p) { this.soon = null; this.freeze = false; this.off(); this.on.fail() } });
    },
    meas(p) { // мерки зверя по кадрам: вылет в стороны на ходу, самая высокая точка, где должна стоять миска
      const ix = p.ix, F = ix.floor, R = ix.root; let l = 0, top = F; for (const c in ix.clips) { const C = ix.clips[c]; for (const f of C.f) { top = Math.min(top, f[3]); if (C.dx || C.step) l = Math.max(l, R - f[2], f[2] + f[4] - R) } } ix.reach = l * .98; ix.head = F - top;
      const M = ((ix.clips.eat || {}).mouth || []).filter(Boolean), y = Math.max(...M.map(m => m[1]), 0), N = M.filter(m => m[1] > y - 15), k = this.kit.bowl; ix.eatX = N.length ? N.reduce((s, m) => s + m[0], 0) / N.length - 12 - R : -237; ix.eatY = 3 + (N.length ? clamp(54 * k - 27 - (F - y), -12, 34) : 0); if (this.kit.eat) [ix.eatX, ix.eatY] = this.kit.eat;
    },
    off() { this.stop(); this.soon = null; this.freeze = false; if (this.pack) { for (const e of this.pack.map.values()) { if (e.img && e.img.close) e.img.close(); e.img = null } this.pack.map.clear() } this.shE = null; this.pack = null; this.key = ''; this.id = null; this.live = false; this.cur = null; this.ent = this.old = null; this.pts = null; this.q.length = 0; this.bowl = this.ball = this.leave = this.bug = null; this.bub.length = this.foam.length = 0; this.cv.style.display = 'none'; this.zed(false) },
    layout(W, H, floor, u, M) { // W — ширина мира, M — на сколько он шире экрана с каждой стороны, u — точка кадра в точках экрана
      const k = Math.min(2.5, root.devicePixelRatio || 1); if (this.W === W && this.floor === floor && this.u === u && this.k === k && this.H === H && this.M === M) return; const old = this.W; this.k = k;
      if (old && old !== W) { const d = (W - old) / 2; this.x += d; this.tail.x += d; const mv = i => { i.x0 += d; i.x1 += d; if (i.px) i.px = i.px.map(v => v + d) }; if (this.cur) mv(this.cur); this.q.forEach(mv); if (this.bowl) this.bowl.x += d; this.leave = null; if (this.ball) { this.ball.x += d; this.ball.p = null } }
      this.W = W; this.H = H; this.floor = floor; this.u = u; this.M = M; this.cv.style.left = -M + 'px'; this.size(); this.cam = this.cam1 = this.aim(); this.on.cam(this.cam); this.moved = true; if (this.ent) { this.compose(0); this.tell() }
    },
    size() { // холст: во всю ширину мира, в высоту — сколько занимает зверь в самом высоком прыжке и пузыри над ним
      if (!this.W) return; const ix = this.pack && this.pack.ix, u = this.u, k = this.k; this.tall = u * (ix ? ix.tall : UNIT); const up = Math.round(u * (ix && ix.head || 540) + 66), h = up + 54; this.top = this.floor - up; const w = Math.round(this.W * k), q = Math.round(h * k); if (this.cv.width !== w || this.cv.height !== q) { this.cv.width = w; this.cv.height = q } this.cv.style.top = this.top + 'px'; this.cv.style.width = this.W + 'px'; this.cv.style.height = h + 'px'; this.cx.imageSmoothingQuality = 'high'; this.moved = true;
    },
    aim() { const b = this.bowl, c = this.cur, X = this.kit.trot && c && c.px && !this.coming ? this.x + (c.x1 - this.x) * .7 : this.x; return clamp(((b && b.ft < 1.4 ? Math.min(X, b.x + 40 * this.u) : X) - this.W / 2) * .8, -this.M, this.M) }, // пока насыпают корм, камера смотрит на миску; за бегущей собакой не отстаёт — смотрит, куда та бежит
    set(s) { // {sleep, sad, tired, night, dirty}
      const o = this.st, tint = o.night !== s.night || Math.abs((o.dirty || 0) - s.dirty) > .04 || o.dusk !== s.dusk || o.room !== s.room; this.st = s; if (!this.live) return; if (tint) { this.paint(); this.moved = true; this.go_() }
      if (s.sleep && !o.sleep) this.plan(4, () => { this.go('SLEEP') }); else if (!s.sleep && o.sleep) this.plan(3, () => { this.go('SIT'); this.add('happy', { beg: () => { this.on.sound('chirp'); if (this.on.hi) this.on.hi() } }) });
      else if (!!s.sad !== !!o.sad && !this.pr && !s.sleep) this.plan(0, () => {});
    },
    pause(v) { this.paused = v; if (v) this.stop(); else this.go_() },
    rect() { const r = this.cv.getBoundingClientRect(), b = this.box, s = this.sc(this.y), I = this.pack.ix, x = r.left + this.x + (b[0] - I.root) * s, y = r.top + this.floor + this.y - this.top + (b[1] - I.floor) * s; return { left: x, top: y, width: b[2] * s, height: b[3] * s, right: x + b[2] * s, bottom: y + b[3] * s } },
    hit(cx, cy) { // во что попал палец
      const r = this.rect(), b = this.ball; if (b) { const q = this.cv.getBoundingClientRect(), R = this.br(); if (Math.hypot(cx - q.left - b.x, cy - (q.top + this.floor + b.y - this.top - R - b.h)) < Math.max(26, R * 1.5)) return 'ball' }
      if (cx > r.left + r.width * .08 && cx < r.right - r.width * .1 && cy > r.top + r.height * .03 && cy < r.bottom + 6) return 'pet'; return cy > this.cv.getBoundingClientRect().top + this.floor - this.top - 60 ? 'floor' : null;
    },
    happy() { // погладили; собака через раз ещё и даёт лапу
      const c = this.cur, k = this.kit.paw; if (c && (c.c === 'happy' && this.f < 26 || k && c.c === 'hello' && this.f < 30)) return; if (k && ++this.pats % 2 === 0) return this.hello(); this.plan(1, () => { this.go('SIT'); this.add('happy') });
    },
    hello() { this.plan(1, () => { this.go('SIT'); this.add('hello', { beg: () => this.on.sound('chirp') }) }) },
    busy() { return this.pr >= 3 },

    // еда: миска стоит так, чтобы после целого числа шагов морда была ровно над ней
    feed(o) { // o: {bite(), done()}; ответ — куда лететь угощению (координаты экрана)
      if (!this.live) return null; const at = () => { const q = this.cv.getBoundingClientRect(), b = this.bowl; return { x: q.left + b.x, y: q.top + this.floor + b.y - this.top - 20 * this.sc(b.y) * 2 } };
      if (this.bowl && this.cur && (this.cur.c === 'eat' || this.cur.c === 'eatin')) { let n = 0; for (const i of this.q) if (i.c === 'eat') n++; const b = this.bowl; b.loops = n + 2; b.eaten = 0; b.ft = 0; b.food = o.food; const c0 = this.cur, at0 = { x0: c0.x1, x1: c0.x1, y0: c0.y1, y1: c0.y1 }, i0 = this.q.findIndex(i => i.c !== 'eat' && i.c !== 'eatin'); this.q.splice(i0 < 0 ? this.q.length : i0, 0, this.item('eat', at0), this.item('eat', at0)); this.eats(); if (o.bite) o.bite(); if (o.done) this.fed = o.done; return at() } // добавка
      const ok = this.plan(3, () => {
        const Y = this.tail.y, s = this.sc(Y), I = this.pack.ix, BX = I.eatX, l = this.lim((90 * this.kit.bowl - BX) * s + 3, Y); // миска (180 точек шириной у кошки) должна поместиться целиком
        this.go('STAND'); const t = this.near(l[0], l[0], l[1]); if (t != null) this.walk(t, Y); this.go('STAND'); const x = this.tail.x, n = 3 + (Math.random() < .4);
        this.clear(); this.bowl = { x: x + BX * s, y: Y + I.eatY * s, lvl: 0, want: 0, a: 0, t: 0, loops: n, eaten: 0, food: o.food, ft: -.42 - Math.min(.7, Math.max(0, this.cam + this.M) / 90) }; this.fed = o.done; this.go('EAT');
        for (let i = 0; i < n; i++) this.add('eat', i ? {} : { beg: () => { if (o.bite) o.bite() } }); this.eats();
        this.add('eatout', { end: () => { const f = this.fed; this.fed = null; if (f) f() } }); const h = this.near(this.home(), l[0], l[1], 1);
        if (h != null) this.walk(h, this.depth(h, 0), { beg: () => this.clear() }); const q = this.q.length; this.go('SIT'); if (h == null) this.q[q].beg = () => this.clear(); this.add('happy', { beg: () => { if (o.glad) o.glad() } });
      }, () => { const f = this.fed; this.fed = null; this.clear(); if (f) f() }); return ok ? at() : null;
    },
    eats() { const all = [this.cur].concat(this.q); for (const i of all) if (i && i.c === 'eat') i.on = f => { const b = this.bowl; if (!b) return; if (f % 8 === 3) this.on.sound('munch'); if (f > 2) { b.eaten += 1 / ((this.clip('eat').n || 24) * .88); if (b.ft < 1.4) return; b.want = Math.max(0, 4 * (1 - b.eaten / Math.max(1, b.loops))) } } },
    clear() { // пустую миску отодвигают за край экрана
      const b = this.bowl; if (!b) return; this.bowl = null; const to = this.M + this.cam - 110 * this.kit.bowl * this.sc(b.y); b.go = { x0: b.x, x1: Math.min(to, b.x - 40), t: 0, T: .55 + Math.max(40, b.x - to) / 420 }; b.food = null; this.leave = b; this.go_() },

    // мячик: вкатывается, кошка бьёт лапой, потом прыгает; удары — на кадрах, где лапа дальше всего
    play(o) {
      if (!this.live) return false; o = o || {}; let done = 0; const fin = () => { if (!done) { done = 1; if (o.done) o.done() } };
      return this.plan(o.pr == null ? 3 : o.pr, () => {
        const I = this.pack.ix, Y = this.tail.y, bat = this.clip('bat'), pn = this.clip('pounce'), BB = bat.ball, big = BB ? this.kit.ball - (bat.ball_r || 30) : 0, C = (pn.ball || [I.root - 303])[0] - big, D = BB ? this.len('go') + this.len('stop') : 0; // BB — аниматор задал место мяча: ударил, догнал шагом, прыгнул; собака ради разбега не отходит, играет сразу
        const l = this.lim((I.root - Math.min(C, BB ? BB[0] - big : C) + 73) * this.sc(Y), Y), L0 = Math.min(l[1], l[0] + (this.kit.trot ? 0 : D * this.sc(Y))), t = this.near(this.home(), L0, l[1]), X0 = this.tail.x; if (t != null && (X0 < L0 || X0 > l[1])) this.walk(t, Y); this.go('SIT');
        const X = this.tail.x, s = this.sc(Y), R = this.br(), H = bat.hit || [15, 26], G = pn.hit || [22, 28], at = v => X + (v - I.root) * s, y = Y + 3 * s, wait = 10, pw = i => ((bat.paw || [])[i] || [I.root - 170])[0] - 21, far = BB && X - D * s >= l[0] - 1;
        const B1 = BB ? at(BB[0] - big) : at(pw(H[0])), B2 = BB ? B1 : Math.min(at(pw(H[1])), B1 - 12 * s), Q = BB ? at(C) - (far ? D * s : 0) : Math.min(at(C - 4), B2 - 10 * s);
        this.add('idle', { n: wait, beg: () => { const b = this.ball; if (!b) this.ball = { x: Math.max(0, this.M + this.cam) - R * 1.6, y, h: 0, a: 0, p: null, sp: 0 }; this.ball.front = BB ? 0 : 1; this.roll([this.ball.x, B1], y, (wait + H[0] - 3) / FPS, 0) } });
        this.add('bat', { on: f => {
          if (f === H[0]) { this.on.sound('pop'); if (BB) this.roll([B1, B1 - 9 * s, B1], y, (H[1] - H[0] - 1) / FPS, 62 * s); else this.roll([B1, B2 - 5 * s, B2], y, (H[1] - H[0] - 2) / FPS, 14 * s) }
          if (f === H[1]) { this.on.sound('pop'); this.ball.front = 0; if (far) this.roll([B1, Q], y, 1.9, 30 * s); else this.roll([B2, Q - (BB ? 44 : 26) * s, Q], y + (BB ? 0 : 12 * s), 1.5, 46 * s) } } });
        if (far) this.walk(X - D * s, Y); this.go('STAND'); const off = hop => { this.on.sound('pop'); this.roll([Q, Math.min(Q - R, this.W * .09)], -UNIT * this.u * .2, 1.7, hop * s) };
        this.add('pounce', { on: f => { if (G.length < 2) { if (f === 9 || f === 13) this.on.sound('hop'); if (f === G[0]) { off(64); fin() } return } if (f === G[0]) { this.on.sound('hop'); fin(); this.ball.sq = 1 } if (f === G[1]) off(20) } });
        this.go('SIT'); if (this.kit.paw) { this.add('happy', { beg: () => { if (this.pr) this.pr = 1; this.abort = null } }); this.add('hello', { beg: () => this.on.sound('chirp') }) } else this.add('happy'); // собака даёт лапу: «ещё!»
      }, () => { fin(); const b = this.ball; if (b) { b.front = 0; this.roll([b.x, this.W * .09], -UNIT * this.u * .2, 1.4, 0) } });
    },
    // мытьё: пока трут губкой — сидит; потом сама умывается в пузырях
    soap(on) { this.hold = on; if (on) this.plan(3, () => { this.go('SIT') }); else if (this.pr === 3) this.pr = 0 },
    rub() { if (this.hold && this.cur && this.cur.c === 'idle' && !this.q.length) { this.cutNow(); this.reset(); this.add('happy') } },
    wash(o) { this.hold = false; return this.plan(3, () => { this.go('SIT'); this.add('wash', { beg: () => { this.rinse(); this.on.sound('splash') }, on: f => { if (f % 4 === 0 && f < 46) this.bubble(); if (this.kit.paw && f > 6 && f < 26) this.spray() }, end: o && o.done }); this.add('happy') }) },
    bubble() { if (this.bub.length > 22) return; const r = this.box, s = this.sc(this.y); this.bub.push({ x: this.x + (r[0] - this.pack.ix.root + rnd(this.kit.paw ? .45 : .12, .8) * r[2]) * s, y: this.floor + this.y + (r[1] - this.pack.ix.floor + rnd(.35, .9) * r[3]) * s, r: UNIT * this.u * rnd(.035, .1), v: rnd(24, 46), w: rnd(0, 6), t: 0, l: rnd(1.6, 2.8) }) },
    spray() { // собака отряхивается: капли летят в стороны
      const h = this.crown(), s = this.sc(this.y); for (let i = 0; i < 3; i++) { const d = Math.random() < .5 ? -1 : 1, low = Math.random() < .45; this.bub.push({ x: h[0] + (low ? rnd(0, 190) : d * rnd(30, 90)) * s, y: h[1] + (low ? rnd(170, 330) : rnd(10, 130)) * s, r: UNIT * this.u * rnd(.009, .022), v: rnd(60, 230) * s * 1.6, vx: d * rnd(160, 420) * s * 1.4, g: 900 * s, w: 0, t: 0, l: rnd(.5, .9) }) }
    },
    // пена живёт на звере: лежит на шерсти, голова ведёт за собой ту, что на голове и груди
    lather(cx, cy) { // точка экрана
      if (!this.live || this.foam.length > 40) return; const p = this.pack, I = p.ix, e = p.get('idle', 0) || (this.cur && this.cur.c === 'idle' && this.ent); if (!this.pts && e && e.img) { const k = 12, w = Math.ceil(I.w / k), h = Math.ceil(I.h / k), c = mk(w, h), x = c.getContext('2d'); x.drawImage(e.img, e.x / k, e.y / k, e.w / k, e.h / k); const d = x.getImageData(0, 0, w, h).data, on = (X, Y) => d[(Y * w + X) * 4 + 3] > 190, H = this.clip('idle').h[0], fx = I.root + H[0], fy = H[1] + 100; this.pts = []; for (let Y = 1; Y < h - 1; Y++) for (let X = 1; X < w - 1; X++) if (on(X, Y) && on(X - 1, Y) && on(X + 1, Y) && Math.hypot(X * k - fx, (Y * k - fy) * .8) > this.kit.face) this.pts.push([X * k, Y * k]) } const P = this.pts; if (!P || !P.length) return;
      const s = this.sc(this.y), q = this.cv.getBoundingClientRect(), X = (cx - q.left - this.x) / s + I.root + rnd(-26, 26), Y = (cy - q.top - (this.floor + this.y - this.top)) / s + I.floor + rnd(-26, 26); let b = null, m = 1e9; for (const a of P) { const d = (a[0] - X) * (a[0] - X) + (a[1] - Y) * (a[1] - Y); if (d < m && !this.foam.some(f => Math.hypot(f.x - a[0], f.y - a[1]) < 20)) { m = d; b = a } } if (!b) return; const top = this.clip('idle').h[0][1];
      this.foam.push({ x: b[0], y: b[1], r: rnd(36, 78), k: Math.random() < .5 ? 1 : 2, w: 1 - ease(clamp((b[1] - top - this.kit.neck[0]) / (this.kit.neck[1] - this.kit.neck[0]), 0, 1)), t: 0, out: 0 }); this.go_();
    },
    rinse() { const k = this.kit.paw; this.foam.forEach((f, i) => { f.out = f.out || (k ? -.301 : .001) + i * .02; if (k) f.fx = (Math.random() < .5 ? -1 : 1) * rnd(60, 260) }); this.go_() },
    // залетела бабочка (в саду сакуры — лепесток, зимой — снежинка): пробует поймать
    chase(kind) {
      const b = this.clip('bat'), H = b && b.hit; if (!H || !b.paw) return false; this.go('SIT'); if (this.kit.paw) return this.frisk(kind); const I = this.pack.ix, s = this.sc(this.tail.y), X = this.tail.x, F = this.tail.y, at = (i, up) => { const p = b.paw[i] || [I.root - 200, I.floor - 30]; return [X + (p[0] - 24 - I.root) * s, F + (p[1] - I.floor - up) * s] }, A = at(H[0], b.ball ? 26 : 0), B = b.ball ? [A[0] - 96 * s, F - .62 * I.tall * s] : at(H[1], 0), L = (H[0] + 22) / FPS, L2 = (H[1] - H[0]) / FPS;
      this.add('idle', { n: 22, beg: () => { this.bug = { kind, t: 0, x: 0, y: 0, way: [[A[0] - 150 * s, A[1] - 330 * s, 0], [A[0] - 40 * s, A[1] - 150 * s, L * .45], [A[0] + 10 * s, A[1] - 60 * s, L * .75], [A[0], A[1], L], [A[0] - 40 * s, A[1] - 130 * s, L + L2 * .5], [B[0], B[1], L + L2], [B[0] - 60 * s, B[1] - 190 * s, L + L2 + .5], [B[0] - 190 * s, B[1] - 520 * s, L + L2 + 1.9]] } } }); this.add('bat', { on: f => { if (b.ball ? f === H[0] : H.includes(f)) this.on.sound('pop') } }); this.add('look'); return true;
    },
    frisk(kind) { // собака и бабочка: следит головой то одним, то другим ухом кверху, приседает — и прыг, а бабочка уже выше
      const I = this.pack.ix, s = this.sc(this.tail.y), X = this.tail.x, F = this.tail.y, n0 = 12, L = this.clip('look').n, S = this.clip('stand').n, way = []; let t = 0; const at = (f, x, y) => way.push([X + (x - I.root) * s, F + (y - I.floor) * s, (t + f) / FPS]);
      at(0, -40, -90); at(n0 + 6, 112, 66); t = n0; at(15, 146, 28); at(21, 108, 56); at(30, 478, 14); at(35, 506, 46); at(41, 330, -30); at(47, 110, 10); t += L; at(8, 52, 240); t += S; at(3, 44, 362); at(10, 74, 318); at(16, 40, 380); at(20, 22, 96); at(27, 96, -36); at(38, 236, 6); at(50, 120, -30); at(70, 330, -270);
      this.add('idle', { n: n0, beg: () => { this.bug = { kind, t: 0, x: way[0][0], y: way[0][1], way } } }); this.add('look'); this.go('STAND'); this.add('pounce', { on: f => { if (f === 18) this.on.sound('hop') } }); this.go('SIT'); this.add('happy'); return true;
    },
    stroll(x) { // позвали пальцем: подходит ближе, а если уже рядом — смотрит
      x += this.M + this.cam; if (this.pr || this.st.sleep || this.st.sad) return; this.plan(1, () => { const l = this.lim(), t = this.near(x, l[0], l[1], 1); if (t == null) { this.go('SIT'); return void this.add('look') } this.lastWalk = performance.now(); this.walk(t, this.depth(t, 0)); this.go('SIT') });
    },

    // ---------- размеры и пути ----------
    home() { return Math.min(this.W * .54, this.lim()[1] - this.sc(0) * (this.len('go') + this.len('stop'))) }, br() { return this.kit.ball * this.u },
    sc(y) { return this.u * (1 + clamp(y / (this.u * UNIT) * .5, -.1, .05)) }, // дальше — чуть меньше
    depth(x, y) { const d = Math.abs(x - this.tail.x) * .125; return clamp(y, this.tail.y - d, this.tail.y + d) }, // насколько можно сместиться вглубь за такой путь: идёт наискосок, но не вбок
    clip(c) { return this.pack.ix.clips[c] },
    len(c) { const C = this.clip(c); return !C ? 0 : C.dx ? C.dx[C.dx.length - 1] : (C.step || 0) * C.n }, // путь клипа в точках кадра
    lim(l, y) { const m = this.pack.ix.reach * this.sc(y || 0) + 3; return [Math.max(m, l || 0), this.W - m] }, // где зверь может стоять целиком на экране
    item(c, o) {
      const C = this.clip(c), T = this.tail, i = Object.assign({ c, n: C.n, x0: T.x, x1: T.x, y0: T.y, y1: T.y, rate: 1, pose: C.to, px: null, beg: null, on: null, end: null }, o);
      if (C.dx || C.step) { // путь: сдвиг кадра в масштабе глубины; way — путь наискосок: наклон sk держит лапы на месте, пока меняется y
        const dir = /R$/.test(C.from) ? 1 : -1, W = i.way, p = i.px = [i.x0], d = k => C.dx ? C.dx[k] : C.step * k; if (W) { i.py = []; i.sk = [] } for (let k = 0; k <= i.n; k++) { let y = i.y0; if (W) { const u = (W.at + d(k)) / W.all; y = W.y0 + (W.y1 - W.y0) * bell(u); i.py.push(y); i.sk.push(dir * (W.y1 - W.y0) * bellD(u) / (W.all * this.sc(y))) } if (k < i.n) p.push(p[k] + dir * (d(k + 1) - d(k)) * this.sc(y)); else i.y1 = y } i.x1 = p[i.n] } return i;
    },
    add(c, o) { if (!this.clip(c)) return; const i = this.item(c, o || {}); this.q.push(i); this.tail.pose = i.pose; this.tail.x = i.x1; this.tail.y = i.y1; return i },
    go(pose) { // кратчайший путь до позы по переходам
      const cl = this.pack.ix.clips, from = this.tail.pose; if (from === pose) return; const seen = { [from]: [] }, line = [from];
      while (line.length) { const p = line.shift(); if (p === pose) break; for (const c in cl) if (cl[c].from === p && cl[c].to !== p && !seen[cl[c].to]) { seen[cl[c].to] = seen[p].concat(c); line.push(cl[c].to) } }
      (seen[pose] || []).forEach(c => this.add(c));
    },
    spots(lo, hi, y) { // куда можно прийти целым числом шагов: [x, циклов]
      const T = this.tail, s = this.sc(((y == null ? T.y : y) + T.y) / 2), r = []; for (const d of [-1, 1]) for (let n = 0; n < 9; n++) { const x = T.x + d * s * (this.len('go') + this.len('stop') + n * this.len('walk2')); if (x >= lo - .5 && x <= hi + .5) r.push([x, n]) } return r;
    },
    near(goal, lo, hi, far) { // лучшая точка у цели; null — отсюда лучше не ходить; far — охотнее идти подальше
      const x = this.tail.x, ok = x >= lo && x <= hi, r = this.spots(lo, hi).map(q => [Math.abs(q[0] - goal) - (q[1] && far ? UNIT * this.u * .3 : 0), q[0]]).sort((a, b) => a[0] - b[0])[0]; return r && (!ok || r[0] < Math.abs(x - goal) - UNIT * this.u * .08) ? r[1] : null;
    },
    walk(x, y, o) { // встать, шагнуть, целое число циклов, остановиться; возвращает, куда пришли
      const right = x > this.tail.x, r = right ? 'r' : '', on = this.tail.pose === (right ? 'WALKR' : 'WALK'); if (!on) this.go(right ? 'STANDR' : 'STAND'); const x0 = this.tail.x, y0 = this.tail.y, a = on ? 0 : this.len('go'), b = this.len('stop'), c = this.len('walk2'), n = Math.max(0, Math.round((Math.abs(x - x0) / this.sc((y0 + y) / 2) - a - b) / c)), all = a + b + n * c, rate = this.pr && this.kit.trot || 1; let at = 0;
      const leg = (k, l) => { this.add(k + r, Object.assign({ rate }, y === y0 ? { y0, y1: y0 } : { way: { y0, y1: y, at, all } }, at ? null : o)); at += l }; if (!on) leg('go', a); for (let i = 0; i < n; i++) leg('walk2', c); leg('stop', b); return this.tail.x;
    },
    rest() { const i = this.kit.itch, t = performance.now(); if (!i) return void this.add(Math.random() < .5 ? 'idle' : 'idle2'); if (t - this.itch > i * 1000) { this.itch = t; this.add('idle2') } else this.add('idle') },

    // ---------- решения ----------
    start() { // выход на сцену
      this.q.length = 0; this.bowl = this.leave = this.bug = null; this.bub.length = this.foam.length = 0; this.ball = null; this.cur = null; this.old = null; this.pr = 0; this.hold = false; this.nap = false; this.fed = null; this.abort = null; this.coming = false; this.pats = 0; this.itch = performance.now(); this.tail = { pose: 'SIT', x: this.home(), y: 0 }; this.x = this.home(); this.y = 0; const cam = () => { this.cam = this.cam1 = this.aim(); this.on.cam(this.cam) };
      if (this.st.sleep) { this.pose = this.tail.pose = 'SLEEP'; cam(); this.go_(); return }
      const REACH = this.pack.ix.reach, s = this.sc(0), to = Math.random() < .5 ? this.home() : this.lim()[1], n = Math.ceil((this.W - to + (REACH - 60) * s) / (this.len('walk2') * s)); this.pose = this.tail.pose = 'WALK'; this.tail.x = this.x = to + (n * this.len('walk2') + this.len('stop')) * s; this.pr = 1;
      this.walk(to, 0); const q = this.q, seen = v => v - REACH * s < this.W + 3; while (q[0].c === 'walk2' && !seen(q[0].px[q[0].n])) q.shift(); if (q[0].px) { q[0].f0 = Math.max(0, q[0].px.findIndex(seen)); this.x = q[0].px[q[0].f0] } cam(); this.coming = true; this.go('SIT'); this.add('hello', { beg: () => { this.coming = false; this.on.sound('chirp'); if (this.on.hi) this.on.hi() } }); this.lastWalk = performance.now(); this.go_();
    },
    plan(pr, fn, abort) { // новое дело вместо нынешнего, если оно не важнее
      if (!this.live || this.pr > pr || this.coming && pr < 2) return false; this.coming = false; const ab = this.abort; this.abort = null; if (ab) ab(); if (this.nap && pr) this.nap = false; this.cutNow(); this.reset(); this.pr = pr; if (pr) this.itch = performance.now(); this.abort = abort || null; /* позвали, пока ещё за краем экрана, — сначала входит */ const T = this.tail, l = this.lim(0, T.y); if (T.pose !== 'SLEEP' && (T.x > l[1] + 8 || T.x < l[0] - 8)) { const t = this.near(this.home(), l[0], l[1]); if (t != null) this.walk(t, T.y) } fn(); if (this.pr && !this.q.length) this.pr = 0; this.pump(); this.go_(); return true;
    },
    reset() { this.q.length = 0; const c = this.cur, T = this.tail; if (c) { T.pose = c.pose; T.x = c.x1; T.y = c.y1 } else { T.pose = this.pose; T.x = this.x; T.y = this.y } },
    cutNow() { // прервать длинный клип: доиграть или отмотать назад до ближайшего спокойного кадра — что быстрее
      const c = this.cur; this.cut = -1; this.dir = 1; if (!c) return; const C = this.clip(c.c), nr = C.near, end = c.n - 1; if (!nr || C.from !== C.to || c.px) { if (!c.px) c.rate = Math.max(c.rate, 1.2); return }
      let g = this.f, h = c.on ? -1 : this.f; while (g < end && nr[g] > NEAR) g++; while (h > 0 && nr[h] > NEAR) h--; if (h >= 0 && this.f - h < g - this.f) { this.dir = -1; g = h } this.cut = g; if (Math.abs(g - this.f) > 4) c.rate = 1.35;
    },
    think() { // дел нет: живём сами
      const s = this.st, T = this.tail, now = performance.now(); this.abort = null; if (this.hold) { this.go('SIT'); this.add('idle'); return } this.pr = 0;
      if (s.sleep) { this.go('SLEEP'); this.add('sleep'); return }
      if (T.pose === 'SLEEP') { if (this.nap && now < this.napT) { this.add('sleep'); return } this.nap = false; this.go('SIT'); return }
      if (T.pose !== 'SIT') { this.go('SIT'); return }
      if (s.sad) { this.add('sad'); if (Math.random() < .4) this.add('idle', this.kit.paw ? { n: 22 } : {}); return } // у собаки дальше в idle — весёлое дыхание, грустной оно ни к чему
      this.rest(); if (Math.random() < .3) return; const far = now - this.lastWalk > 9000, bat = this.clip('bat'); // чем заняться: вес дела, два раза подряд одно и то же не делает
      const L = [['look', 15], ['wash', 13], ['walk', far ? 34 : 0], ['chase', bat && bat.paw && !this.bug ? 11 : 0], ['ball', this.ball ? 9 : 3], ['nap', s.tired ? 26 : 4], ['hello', 5], ['happy', 5]].filter(a => a[0] !== this.did), K = this.kit.life || {}; for (const a of L) if (a[1] && a[0] in K) a[1] = K[a[0]]; let v = Math.random() * L.reduce((a, b) => a + b[1], 0), d = 'look'; for (const a of L) { v -= a[1]; if (v <= 0) { d = a[0]; break } } this.did = d;
      if (d === 'walk') { // прогулка: по ковру, иногда вглубь и обратно, иногда с остановкой посередине
        this.lastWalk = now; const leg = y => { const l = this.lim(0, y), P = this.spots(l[0], l[1], (y + T.y) / 2), Q = P.filter(p => p[1]), k = Q.length ? Q : P; if (!k.length) return; const x = k[Math.random() * k.length | 0][0]; this.walk(x, this.depth(x, y)) }, D = -UNIT * this.u * BACK; leg(T.y < D * .4 ? (Math.random() < .75 ? 0 : D) : Math.random() < .5 ? D * rnd(.6, 1) : 0); if (Math.random() < .35) { if (Math.random() < .5) { this.go('SIT'); this.add('look') } leg(T.y < D * .4 ? 0 : D) } this.go('SIT') }
      else if (d === 'chase') this.chase(s.bug || 'fly'); else if (d === 'ball') this.play({ pr: 0 }); else if (d === 'nap') { this.nap = true; this.napT = now + (s.tired ? rnd(20, 40) : rnd(9, 18)) * 1000; this.go('SLEEP'); this.add('sleep') } else this.add(d);
    },

    // ---------- кадры ----------
    next() { // что покажем после нынешнего кадра
      const c = this.cur; if (c && (this.dir < 0 ? this.f > this.cut : this.f + 1 < c.n && !(this.cut >= 0 && this.f >= this.cut))) return c; if (!this.q.length) this.think(); let i = this.q[0]; if (i && !this.pack.has(i.c)) { // кусок ещё качается — ждём, сидя спокойно
        if (this.pack.has('idle') && this.clip(i.c).from === 'SIT') { i = this.item('idle', { x0: i.x0, x1: i.x0, y0: i.y0, y1: i.y0, n: 20 }); this.q.unshift(i) } } return i;
    },
    ahead(fn) { // ближайшие кадры по порядку
      let i = this.cur, f = this.f, k = 0; if (i && this.dir < 0) { for (let n = 0; n < LOOK && f > this.cut; n++) if (!fn(i.c, --f)) return; i = null } let n = LOOK, end = i ? (this.cut >= 0 ? Math.min(i.n - 1, this.cut) : i.n - 1) : -1; for (;;) { while (i && f < end && n) { f++; n--; if (!fn(i.c, f)) return } if (!n) return; i = this.q[k++]; if (!i) return; f = (i.f0 || 0) - 1; end = i.n - 1; if (this.clip(i.c).sh && !fn(i.c, -1)) return }
    },
    pump() { const p = this.pack; if (!p || !p.ix || !this.live) return; if (!this.q.length && (!this.cur || this.f > this.cur.n - LOOK)) this.think(); p.mark++; if (this.cur && this.clip(this.cur.c).sh) p.want(this.cur.c, -1); /* тень нынешнего клипа нужна всё время */ this.ahead((c, f) => p.want(c, f)); p.trim() },
    advance() { // следующий кадр; false — картинка ещё не готова
      const p = this.pack, i = this.next(); if (!i) return false; const same = i === this.cur, f = same ? this.f + this.dir : i.f0 || 0; if (!p.get(i.c, f)) { this.stalls++; this.pump(); return false } this.steps++;
      if (!same) {
        const o = this.cur, C = this.clip(i.c), part = o && (this.cut >= 0 || o.n < this.clip(o.c).n); this.q.shift(); this.cur = i; this.f = f; this.dir = 1; if (o && !(o.c === i.c && !part) && (part || this.clip(o.c).soft[1] || C.soft[0])) { if (this.old) this.old.pin = 0; this.old = this.ent; this.fade = FADE } this.cut = -1;
        if (o && o.end) o.end(); if (!this.q.length && i.pr0 !== 1 && this.pr && !this.hold) i.pr0 = 1; if (i.beg) i.beg(); this.pose = i.pose;
      } else this.f = f;
      const c = this.cur; this.x = c.px ? c.px[this.f] : c.x0; this.y = c.py ? c.py[this.f] : c.y0; if (c.on && this.dir > 0) c.on(this.f); if (c.pr0 && !this.q.length && this.f >= Math.min(c.n - 1, 8)) { this.pr = 0; this.abort = null }
      const was = this.ent; this.ent = p.get(c.c, this.f) || was; p.used(c.c, this.f); if (this.fade > 0 && --this.fade === 0) { if (this.old) this.old.pin = 0; this.old = null } if (was && was !== this.old) was.pin = 0; if (this.old) this.old.pin = 1; this.ent.pin = 1; const nt = this.st.night ? 1 : 0; this.nt = this.nt == null || this.ntR !== this.st.room ? nt : this.nt + clamp(nt - this.nt, -.03, .03); this.ntR = this.st.room; this.paint(); this.pump(); this.tell(); this.zed(c.c === 'sleep'); return true;
    },
    crown() { const c = this.cur, I = this.pack.ix, h = c && this.clip(c.c).h, p = h ? h[Math.min(this.f, h.length - 1)] : [-114, this.box[1]], s = this.sc(this.y); return [this.x + p[0] * s, this.floor + this.y + (p[1] - I.floor) * s] }, // макушка в мире
    head() { const h = this.crown(); return [h[0] - this.M - this.cam, h[1]] }, // макушка на экране
    tell() { const h = this.head(); this.on.move(h[0], h[1]) },
    zed(v) { if (v === this.zz) return; this.zz = v; if (!v) return this.on.z(false); const h = this.crown(); this.on.z(true, h[0] - this.M + 60 * this.sc(this.y), h[1]) },
    paint() { // кадр в запасной холст: смягчение стыка, грязь, ночной свет
      const e = this.ent; if (!e || !e.img) return; const I = this.pack.ix, S = this.st; if (!this.buf || this.buf.width !== I.w || this.buf.height !== I.h) { this.buf = mk(I.w, I.h); this.bx = this.buf.getContext('2d'); this.rim = mk(I.w >> 1, I.h >> 1); this.rx = this.rim.getContext('2d') } const x = this.bx, d = S.dirty || 0; x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, I.w, I.h);
      if (this.old && this.old.img && this.fade) { const t = 1 - this.fade / FADE; x.globalAlpha = 1 - t; x.drawImage(this.old.img, this.old.x, this.old.y); x.globalCompositeOperation = 'lighter'; x.globalAlpha = t; x.drawImage(e.img, e.x, e.y); const o = this.old, X = Math.min(o.x, e.x), Y = Math.min(o.y, e.y); this.see = [X, Y, Math.max(o.x + o.w, e.x + e.w) - X, Math.max(o.y + o.h, e.y + e.h) - Y] } else { x.drawImage(e.img, e.x, e.y); this.see = [e.x, e.y, e.w, e.h] }
      this.box = [e.x, e.y, e.w, e.h]; x.globalCompositeOperation = 'source-atop'; const v = this.see; if (d > .3) { x.globalAlpha = clamp((d - .2) * 1.1, 0, .9); x.drawImage(mudI, 0, I.floor - 590, 768, 640) }
      const N = this.nt || 0, G = S.light || LIGHT, wash = (c, al) => { if (al > .01) { x.globalAlpha = al; x.fillStyle = c; x.fillRect(v[0], v[1], v[2], v[3]) } }; wash(S.dusk ? 'rgb(240,132,96)' : G.day[0], (S.dusk ? .17 : G.day[1]) * (1 - N)); wash(G.night[0], G.night[1] * N);
      if (N > .05 && G.rim) { // край шерсти в свете луны или лампы: силуэт минус он же, сдвинутый от света
        const q = this.rx, R = G.rim, m = this.rim.width / I.w, V = [e.x * m, e.y * m, e.w * m, e.h * m]; q.globalCompositeOperation = 'copy'; q.globalAlpha = 1; q.drawImage(e.img, ...V); q.globalCompositeOperation = 'source-atop'; q.fillStyle = R[0]; q.fillRect(...V); q.globalCompositeOperation = 'destination-out'; q.drawImage(e.img, V[0] + R[2] * 1.3, V[1] + 1.5, V[2], V[3]); x.globalAlpha = R[1] * N; x.drawImage(this.rim, ...V, e.x, e.y, e.w, e.h) } // вполовину мельче: край мягкий, а стоит вчетверо дешевле
      this.sink(x); this.fresh = true;
    },
    sink(x) { // низ лап прикрыт ворсом ковра: пучки стоят на месте, шагает только зверь
      const S = this.st, T = S.tuft, c = this.cur, F = this.pack.ix.floor, N = this.nt || 0, C = c && this.clip(c.c), g = C && C.g_ && C.g_[C.s[this.f]], th = g && C.t_ && C.t_[C.s[this.f]]; if (!T || !g) return; const A = N < 1 && tuft(T, S.blade), B = N > 0 && tuft(S.tuftN || T, S.blade), s = this.sc(this.y), W = this.x / s - this.pack.ix.root, gap = S.blade === 'sand' ? 7 : 9, a = this.box[0], b = a + this.box[2]; x.globalAlpha = 1;
      for (let k = Math.ceil((W + a - 12) / gap); k * gap < W + b + 12; k++) { const bx = k * gap - W, i = Math.max(0, Math.min(63, bx / 12 | 0)), v = g.charCodeAt(i) - 40; const h = hash(k), j = hash(k + 991); if (v < 8 || j < .16) continue; const z = th ? clamp((th.charCodeAt(i) - 40) / 34, .34, 1) : 1; for (const [I, al] of [[A, 1 - N], [B, N]]) if (I && al > .02) { x.globalAlpha = al; x.drawImage(I, (h * 8 | 0) * TW, 0, TW, TH, bx - TW / 2 + (j - .5) * 9, F - 23 + v + (h * 37 % 1) * 11 * z - TH * z, TW, TH * z) } }
    },
    fringe(x, X, Y, w, s, k) { // тот же ворс перед миской и мячиком
      const S = this.st, T = S.tuft, N = this.nt || 0, a0 = x.globalAlpha; if (!T) return; for (const [cs, al] of [[T, 1 - N], [S.tuftN || T, N]]) if (al > .02) { const I = low(tuft(cs, S.blade)), g = 9 * s; x.globalAlpha = a0 * al; for (let i = Math.ceil((X - w) * k / g); i * g < (X + w) * k; i++) { const h = hash(i), u = (i * g / k - X) / w; x.drawImage(I, (h * 8 | 0) * TW, 0, TW, TH, i * g - TW * s / 2, Y * k - (18.5 - h * 6) * s - u * u * 8 * s, TW * s, TH * s * .75) } } x.globalAlpha = a0;
    },

    // ---------- показ ----------
    go_() { if (this.live && !this.run && !this.paused && !document.hidden) { this.run = true; this.last = 0; this.gone = 0; this.pump(); requestAnimationFrame(this.tick) } },
    stop() { this.run = false; this.gone = performance.now(); clearTimeout(this.to) },
    arm() { if (this.run) requestAnimationFrame(this.tick) },
    tick(now) {
      if (!this.run) return; const dt = this.last ? Math.min(100, Math.max(0, now - this.last)) : 0; this.last = now; this.t += dt; if (!this.W) { requestAnimationFrame(this.tick); return }
      if (this.freeze) { requestAnimationFrame(this.tick); return } if (!this.cur) { if (!this.advance()) { this.compose(0); requestAnimationFrame(this.tick); return } this.acc = 0 } else { this.acc += dt * this.cur.rate; while (this.acc >= STEP) { if (!this.advance()) { this.acc = STEP; break } this.acc -= STEP } }
      const things = this.props(dt / 1000), c = this.cur, mv = !!c.px, pan = this.follow(dt / 1000); if (this.fresh || things || mv || this.moved) { this.compose(mv ? Math.min(1, this.acc / STEP) : 0); this.fresh = this.moved = false }
      if (mv || things || pan) requestAnimationFrame(this.tick); else this.to = setTimeout(this.arm, Math.max(0, (STEP - this.acc) / this.cur.rate - 9)); // стоит на месте — не рисуем чаще, чем меняются кадры
    },
    follow(dt) { // камера идёт следом мягко: два сглаживания подряд, без рывка на старте и остановке
      const to = this.aim(), k = 1 - Math.exp(-dt * 3.2); this.cam1 += (to - this.cam1) * k; const was = this.cam; this.cam += (this.cam1 - this.cam) * k; if (Math.abs(to - this.cam) < .15) this.cam = this.cam1 = to; if (this.cam === was) return false; this.on.cam(this.cam); return true;
    },
    roll(xs, y, T, hop) { const b = this.ball; if (!b) return; let L = 0; for (let i = 1; i < xs.length; i++) L += Math.abs(xs[i] - xs[i - 1]); b.p = { xs, L, y0: b.y, y1: y, T: Math.max(.1, T), t: 0, hop }; this.go_() },
    props(dt) { // миска, мячик, пузыри; true — что-то движется
      let on = false; const b = this.bowl, B = this.ball;
      if (b) { b.t += dt; const a0 = b.a, l0 = b.lvl; b.a = clamp(b.a + dt * 6, 0, 1); if (b.ft < 1.4) { b.ft += dt; b.want = Math.max(b.lvl, 4 * clamp((b.ft - .22) / .75, 0, 1)); on = true } b.lvl += clamp(b.want - b.lvl, -dt * 2, dt * 8); if (b.a !== a0 || b.lvl !== l0 || b.t < .5) on = true }
      const v = this.leave; if (v) { on = true; v.t += dt; v.go.t += dt; const u = Math.min(1, v.go.t / v.go.T); v.x = v.go.x0 + (v.go.x1 - v.go.x0) * u * u * (2.2 - 1.2 * u); v.lvl = Math.max(0, v.lvl - dt * 2); if (u >= 1) this.leave = null }
      const g = this.bug; if (g) { on = true; g.t += dt; const w = g.way; let i = 1; while (i < w.length - 1 && g.t > w[i][2]) i++; const p = w[i - 1], q = w[i], u = ease(clamp((g.t - p[2]) / (q[2] - p[2]), 0, 1)); g.px = g.x; g.x = p[0] + (q[0] - p[0]) * u + Math.sin(g.t * 5) * 5 * this.u; g.y = p[1] + (q[1] - p[1]) * u + Math.sin(g.t * 7.3) * 9 * this.u; if (g.t > w[w.length - 1][2]) this.bug = null }
      for (let i = this.foam.length; i--;) { const f = this.foam[i]; if (f.t < .3) { f.t += dt; on = true } if (f.out) { f.out += dt; on = true; if (f.out > 1.7) this.foam.splice(i, 1) } }
      if (B && B.sq > 0) { B.sq -= dt * 2.4; on = true }
      if (B && B.p) { on = true; const p = B.p; p.t += dt; const t = Math.min(1, p.t / p.T), k = 1 - (1 - t) * (1 - t); let d = k * p.L, i = 1, x = p.xs[0]; for (; i < p.xs.length; i++) { const s = p.xs[i] - p.xs[i - 1], l = Math.abs(s); if (d <= l || i === p.xs.length - 1) { x = p.xs[i - 1] + Math.sign(s) * Math.min(d, l); break } d -= l }
        B.sp = x - B.x; B.a += (x - B.x) / this.br(); B.x = x; B.y = p.y0 + (p.y1 - p.y0) * ease(t); B.h = 0; if (p.hop) { let q = p.t / Math.min(p.T * .5, .55), h = p.hop; if (q < 1) B.h = 4 * h * q * (1 - q); else { q = (q - 1) / .6; if (q < 1) B.h = 4 * h * .3 * q * (1 - q) } } if (t >= 1) { B.p = null; B.h = 0; B.sp = 0 } }
      for (let i = this.bub.length; i--;) { const u = this.bub[i]; u.t += dt; u.y -= u.v * dt; if (u.vx) { u.x += u.vx * dt; u.v -= u.g * dt } else u.x += Math.sin(u.t * 2.6 + u.w) * 14 * dt; on = true; if (u.t > u.l) this.bub.splice(i, 1) } return on;
    },
    compose(fr) {
      const x = this.cx, k = this.k, c = this.cur; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, this.cv.width, this.cv.height); if (!this.pack) return;
      const s = this.sc(this.y) * k, I = this.pack.ix, ox = this.x * k - I.root * s, fl = (this.floor + this.y - this.top) * k, oy = fl - I.floor * s, b = this.bowl, kk = c && c.sk ? c.sk[this.f] : 0, X0 = this.x * k, G = this.st.light || LIGHT, dark = 1 - (1 - (G.shade || 1)) * (this.nt || 0), B = this.ball, Y0 = this.floor - this.top;
      const shade = (X, Y, w, h, a) => { x.globalAlpha = a; x.drawImage(dotI, (X - w / 2) * k, (Y0 + Y - h / 2) * k, w * k, h * k); x.globalAlpha = 1 };
      if (c) { const C = this.clip(c.c), e = C.sh && this.pack.get(c.c, -1); if (e) { if (this.shE !== e) { if (this.shE) this.shE.pin = 0; this.shE = e; e.pin = 1 } this.shC = C.sh; this.shF = Math.min(this.f, C.n - 1) } const q = this.shC, E = this.shE; if (E && E.img) { const m = this.shF; x.setTransform(1, kk, 0, 1, 0, -kk * X0); for (const al of [1, .5]) { x.globalAlpha = al * dark; x.drawImage(E.img, m % q.cols * q.w, (m / q.cols | 0) * q.h, q.w, q.h, ox + q.x * s, oy + q.y * s, q.w * q.k * s, q.h * q.k * s) } x.globalAlpha = 1; x.setTransform(1, 0, 0, 1, 0, 0) } }
      for (const q of [b, this.leave]) if (q) { const z = this.kit.bowl * s / k; shade(q.x + 5, q.y - 4 * z, 190 * z, 46 * z, q.a * .9) } if (B) shade(B.x + 3, B.y, this.br() * 2.5 * (1 + B.h / 90), this.br() * .8, .95 / (1 + B.h / 22));
      if (B && !B.front) this.drawBall(x, k); if (b) this.drawBowl(x, k, 0, b);
      if (this.ent && this.see) { const v = this.see, g = fr && c && c.px ? (c.px[this.f + 1] - c.px[this.f]) * fr * k : 0; // шаг: тело едет плавно, лапы стоят на полу до следующего кадра (сдвиг книзу сходит на нет)
        const cy = Math.round(oy + (I.floor - 160) * s), sy = (cy - oy) / s; if (!g || sy <= v[1]) { x.setTransform(1, kk, 0, 1, 0, -kk * X0); x.drawImage(this.buf, v[0], v[1], v[2], v[3], ox + v[0] * s, oy + v[1] * s, v[2] * s, v[3] * s) } else { const m = -g / (fl - cy), e = g * fl / (fl - cy); x.setTransform(1, kk, 0, 1, 0, -kk * X0); x.drawImage(this.buf, v[0], v[1], v[2], sy - v[1], ox + v[0] * s + g, oy + v[1] * s, v[2] * s, cy - oy - v[1] * s); x.setTransform(1, kk, m, 1 + kk * m, e, kk * (e - X0)); x.drawImage(this.buf, v[0], sy, v[2], v[1] + v[3] - sy, ox + v[0] * s, cy, v[2] * s, (v[1] + v[3] - sy) * s) } x.setTransform(1, 0, 0, 1, 0, 0) }
      if (b) this.drawBowl(x, k, 1, b); this.drawFoam(x, ox, oy, s); if (B && B.front) this.drawBall(x, k); if (this.leave) { this.drawBowl(x, k, 0, this.leave); this.drawBowl(x, k, 1, this.leave) } if (this.bug) this.drawBug(x, k);
      for (const u of this.bub) { x.globalAlpha = Math.min(1, u.t * 4, (u.l - u.t) * 3); const r = u.r * (1 + .06 * Math.sin(u.t * 7 + u.w)); x.drawImage(u.vx ? dropI : bubI, (u.x - r) * k, (u.y - this.top - r) * k, r * 2 * k, r * 2 * k) } x.globalAlpha = 1;
    },
    drawFoam(x, ox, oy, s) {
      if (!this.foam.length || !bitI.naturalWidth) return; const H = this.clip('idle').h[0], c = this.cur, h = c && this.clip(c.c).h, q = h ? h[Math.min(this.f, h.length - 1)] : H, dx = q[0] - H[0], dy = q[1] - H[1], N = this.nt || 0; for (const f of this.foam) { const o = clamp((f.out - .4 - f.y * .0004) / .8, 0, 1), z = f.r * (ease(clamp(f.t / .25, 0, 1)) * .6 + .4 + .03 * Math.sin(this.t * .004 + f.x)) * (1 - o * .5) * s; x.globalAlpha = .97 * (1 - o) * (1 - N * .25); x.drawImage(bitI, f.k * 192, 0, 192, 192, ox + (f.x + dx * f.w + (f.fx || 0) * o) * s - z / 2, oy + (f.y + dy * f.w + (f.fx ? 260 * o * o - 90 * o : o * o * 150)) * s - z / 2, z, z) } x.globalAlpha = 1;
    },
    drawBug(x, k) { // бабочка машет крыльями; лепесток и снежинка кружатся
      const g = this.bug, z = 62 * this.u * k, X = g.x * k, Y = (this.floor + g.y - this.top) * k; if (!lifeI.naturalWidth) return; x.globalAlpha = Math.min(1, g.t * 3, (g.way[g.way.length - 1][2] - g.t) * 2);
      if (g.kind === 'fly') { const w = .28 + .72 * Math.abs(Math.cos(g.t * 13)), a = clamp((g.x - (g.px || g.x)) * .12, -.5, .5) + .15; for (const m of [1, -1]) { const c = Math.cos(a), n = Math.sin(a); x.setTransform(c * m * w, n * m * w, -n, c, X, Y); x.drawImage(lifeI, 4 * 96, 0, 96, 96, -z, -z * .5, z, z) } x.setTransform(1, 0, 0, 1, X, Y); x.rotate(a); x.fillStyle = '#5a3b2c'; x.beginPath(); x.ellipse(0, 0, z * .055, z * .3, 0, 0, 7); x.fill() }
      else if (g.kind === 'petal') { x.setTransform(1, 0, 0, 1, X, Y); x.rotate(g.t * 2.1); x.scale(1, .55 + .45 * Math.cos(g.t * 3.7)); x.drawImage(lifeI, 0, 0, 96, 96, -z * .45, -z * .45, z * .9, z * .9) }
      else { const r = z * .3, q = x.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, '#fff'); q.addColorStop(.45, 'rgba(255,255,255,.92)'); q.addColorStop(1, 'rgba(235,240,255,0)'); x.fillStyle = q; x.fillRect(X - r, Y - r, r * 2, r * 2) } x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
    },
    lit(x) { const N = this.nt || 0; return (i, ...a) => { x.drawImage(i, ...a); if (N > .02) { const g = x.globalAlpha; x.globalAlpha = g * N; x.drawImage(night(i), ...a); x.globalAlpha = g } } }, // вещь днём и ночью
    drawBowl(x, k, front, b) {
      const G = this.kit.green, BI = G ? troughI : bowlI, draw = this.lit(x); if (!BI.naturalWidth) return; const s = this.sc(b.y) * k * .5 * this.kit.bowl, w = 360 * s, h = 200 * s, t = Math.min(1, b.t / .42), up = t >= 1 ? 0 : t < .6 ? 1 - (t / .6) * (t / .6) : .10 * Math.sin((t - .6) / .4 * Math.PI), X = b.x * k - w / 2, Y0 = this.floor + b.y - this.top, Y = Y0 * k - 183 * s - up * 46 * k, l = clamp(b.lvl, 0, 4), F = b.go ? 9 : b.ft; x.globalAlpha = b.a;
      if (front) {
        draw(BI, 1800, 0, 360, 200, X, Y, w, h); if (!up && b.a === 1) this.fringe(x, b.x, Y0 + 1, 62 * s * 2 / k * .98, s * 2, k);
        if (F > -.3 && F < 1.25 && bitI.naturalWidth) { // деревянный совок: подлетел, наклонился, ушёл
          const i = ease(clamp((F + .3) / .3, 0, 1)), o = ease(clamp((F - .86) / .35, 0, 1)), tilt = ease(clamp((F - .02) / .16, 0, 1)) * (1 - ease(clamp((F - .8) / .15, 0, 1))), S = 236 * s; x.globalAlpha = b.a * Math.min(i * 2, 1) * (1 - o); x.setTransform(1, 0, 0, 1, b.x * k + 16 * s + (1 - i + o) * 60 * s, Y - 22 * s - (1 - i + o) * 70 * s); x.rotate(.35 - tilt * .85 + Math.sin(F * 34) * .03 * tilt); x.drawImage(G ? greenI : bitI, G ? 0 : 6 * 192, 0, 192, 192, -S * .22, -S * .72, S, S); x.setTransform(1, 0, 0, 1, 0, 0)
        } x.globalAlpha = 1; return;
      }
      const lo = Math.floor(l), q = l - lo; draw(BI, (4 - lo) * 360, 0, 360, 200, X, Y, w, h); if (q > .01) { x.globalAlpha = b.a * q; draw(BI, (3 - lo) * 360, 0, 360, 200, X, Y, w, h) }
      if (F > .05 && F < 1.2 && bitI.naturalWidth) for (let i = 0; i < 34; i++) { const t0 = .10 + i * .021, u = (F - t0) / .26; if (u < 0 || u > 1) continue; const h1 = hash(i * 7 + 3), h2 = hash(i * 13 + 5), z = (G ? 34 + h1 * 12 : 19 + h1 * 6) * s, px = b.x * k + (-6 + (h2 - .5) * (16 + 130 * u * u)) * s, py = Y + (-18 + u * u * (92 - l * 5) + (h1 - .5) * 14 * u) * s; x.globalAlpha = b.a * (u > .9 ? (1 - u) * 10 : 1); x.setTransform(Math.cos(i + u * 4), Math.sin(i + u * 4), -Math.sin(i + u * 4), Math.cos(i + u * 4), px, py); x.drawImage(G ? greenI : bitI, ((G ? 1 : 3) + i % 3) * 192, 0, 192, 192, -z / 2, -z / 2, z, z) } x.setTransform(1, 0, 0, 1, 0, 0);
      const fi = FOODS.indexOf(b.food), eat = clamp(b.eaten / .8, 0, 1); if (fi >= 0 && F > .72 && eat < 1 && foodI.naturalWidth) { const u = clamp((F - .72) / .3, 0, 1), z = 92 * s * (1 - eat * .75), bob = u < 1 ? (1 - u * u) * 70 * s : 0; x.globalAlpha = b.a * Math.min(1, u * 3) * Math.min(1, (1 - eat) * 3); x.drawImage(foodI, fi * 160, 0, 160, 160, b.x * k - 20 * s - z / 2, Y + (70 - l * 6 + eat * 16) * s - z * .72 - bob, z, z) } x.globalAlpha = 1;
    },
    drawBall(x, k) { const draw = this.lit(x), B = this.ball, r = this.br() * k * this.sc(B.y) / this.sc(0), X = B.x * k, Y = (this.floor + B.y - this.top - B.h) * k - r; if (!ballI.naturalWidth) return; // нитка тянется следом
      const q1 = B.sq > 0 ? .22 * Math.sin((1 - B.sq) * 9) * B.sq : 0, v = clamp(B.sp, -3, 3); if (Math.abs(v) > .15) B.dir = Math.sign(v); B.q = (B.q || -1) + ((-(B.dir || 1)) - (B.q || -1)) * .2; const q = B.q, l = r * (1.5 + Math.abs(v) * .5); x.lineCap = 'round'; x.lineWidth = Math.max(1.5, r * .12); x.strokeStyle = this.nt > .5 ? '#93496a' : '#d9604c'; x.beginPath(); x.moveTo(X + q * r * .5, Y + r * .86); x.bezierCurveTo(X + q * l * .7, Y + r * 1.05, X + q * l, Y + r * .62, X + q * (l + r * .55), Y + r * 1.02); x.stroke();
      x.setTransform(1 + q1 * .5, 0, 0, 1 - q1, X, Y + r * q1); x.rotate(B.a); draw(ballI, 0, 0, 160, 160, -r * 1.1, -r * 1.1, r * 2.2, r * 2.2); x.setTransform(1, 0, 0, 1, 0, 0); draw(ballI, 160, 0, 160, 160, X - r * 1.1, Y - r * 1.1, r * 2.2, r * 2.2); if (!B.h) this.fringe(x, B.x, this.floor + B.y - this.top + .5, r / k * .72, r / 33 * .8, k) }
  };
  root.Actor = Actor;
})(window);
