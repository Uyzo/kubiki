// Twoleaf: экран игры. Правила — core.js, графика — art.js, мини-игры — games.js, реклама и покупки — monet.js.
// Питомец «для одного» живёт на телефоне (и копируется на сервер), общий — на сервере: pet-app/supabase/pet.sql.
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), app = $('#app'), ic = Art.icon, SITE = 'https://uyzo.github.io/kubiki/pet/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const el = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild };
  const now = () => Date.now(), tz = () => new Date().getTimezoneOffset(), today = () => Core.dayOf(now(), tz());
  const Q = new URLSearchParams(location.search), native = Monet.native(), ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(navigator.userAgent);
  document.title = BRAND + ': ' + T('питомец на двоих');

  // ---------- сохранение ----------
  const KEY = 'pet.v1';
  const fresh = () => ({ v: 1, nick: '', coins: 80, items: [], kinds: ['mint', 'peach', 'berry'], rooms: ['cozy'], pets: [], garden: [], cur: null, claim: {}, wish: null, ads: { d: '', n: 0 }, gift: '', seen: {}, sound: true, remind: 19, tut: 0, inv: 0, t: 0 });
  let P = fresh(); try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (_) {}
  let cloud = []; try { cloud = JSON.parse(localStorage.getItem('pet.cloud') || '[]') } catch (_) {}
  let queue = []; try { queue = JSON.parse(localStorage.getItem('pet.queue') || '[]') } catch (_) {}
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (_) {} };
  let saveT = 0;
  function save() { P.t = now(); put(KEY, P); clearTimeout(saveT); saveT = setTimeout(() => rpc('pet_save', { p_data: P }).catch(() => {}), 6000) }

  // ---------- сервер ----------
  let meP = null, online = true;
  async function rpc(n, a) {
    if (!window.KubikiSB) throw new Error('offline');
    if (!meP) meP = KubikiSB.rpc('me').catch(e => { meP = null; throw e }); await meP;
    return KubikiSB.rpc(n, a);
  }
  const log = (k, v) => rpc('pet_log', { p_kind: k, p_val: v == null ? null : v }).catch(() => {});

  // ---------- звук: всё синтезируется ----------
  let ac = null;
  function tone(f, t, d, type, g, to) { const o = ac.createOscillator(), v = ac.createGain(), s = ac.currentTime + t; o.type = type || 'sine'; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(g || .12, s + .012); v.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(v).connect(ac.destination); o.start(s); o.stop(s + d + .02) }
  window.Sfx = (n, i) => {
    if (!P.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const sc = [523, 587, 659, 784, 880, 1047, 1175, 1319];
      if (n === 'pop') tone(sc[i || 0], 0, .14, 'triangle', .1); else if (n === 'chirp') { const b = 620 + Math.random() * 160; tone(b, 0, .1, 'sine', .11, b * 1.5); tone(b * 1.3, .1, .13, 'sine', .1, b * 1.1) }
      else if (n === 'coin') { tone(988, 0, .09, 'triangle', .1); tone(1319, .08, .22, 'triangle', .1) } else if (n === 'bloom') [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, k * .09, .45, 'triangle', .1));
      else if (n === 'no') tone(220, 0, .22, 'sawtooth', .05, 130); else if (n === 'hop') tone(330, 0, .14, 'sine', .1, 660); else if (n === 'munch') [0, .16, .32].forEach(t => tone(190, t, .07, 'square', .035, 120));
      else if (n === 'splash') [0, .05, .1, .15].forEach(t => tone(700 + Math.random() * 700, t, .12, 'sine', .05, 300)); else if (n === 'crack') tone(150, 0, .08, 'square', .06, 70); else if (n === 'night') { tone(523, 0, .3, 'sine', .08); tone(392, .22, .5, 'sine', .08) } } catch (_) {}
  };
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms) } catch (_) {} };

  // ---------- текущий питомец: свой {id, st} или общий {id, state, me, members, notes, …} ----------
  const isCloud = id => cloud.find(c => c.id === id);
  function cur() {
    let c = isCloud(P.cur); if (c) return { id: c.id, cloud: true, st: c.state, me: c.me, mate: c.members.find(m => m.slot !== c.me), notes: c.notes, code: c.code, token: c.token };
    let l = P.pets.find(p => p.id === P.cur); if (l) return { id: l.id, cloud: false, st: l.st, me: 0, mate: null, notes: l.notes || [] };
    if (cloud[0]) { P.cur = cloud[0].id; return cur() } if (P.pets[0]) { P.cur = P.pets[0].id; return cur() }
    return null;
  }
  const all = () => cloud.map(c => ({ id: c.id, st: c.state, mate: c.members.find(m => m.slot !== c.me) })).concat(P.pets.map(p => ({ id: p.id, st: p.st })));
  function setState(id, st) { const c = isCloud(id); if (c) { c.state = st; put('pet.cloud', cloud) } else { const l = P.pets.find(p => p.id === id); if (l) l.st = st; save() } }
  function gotView(v) { if (!v || !v.id) return; const i = cloud.findIndex(c => c.id === v.id); v.got = now(); v.state.t = Math.min(v.state.t + (now() - v.now), now()); if (i < 0) cloud.push(v); else cloud[i] = v; put('pet.cloud', cloud) }

  function doAct(kind, arg) {
    const c = cur(), r = Core.act(c.st, kind, c.me, now(), arg);
    if (c.cloud) { setState(c.id, r.p); queue.push({ p_pet: c.id, p_kind: kind, p_arg: arg || {} }); put('pet.queue', queue); flush() } else setState(c.id, r.p);
    log('care'); if (kind !== 'pat') wishDone(kind === 'feed' ? 'feed:' + (arg && arg.id) : kind === 'play' ? 'game:' + (arg && arg.id) : kind); else wishDone('pat');
    draw(); checkBloom(); notifyPlan(); return r;
  }
  let flushing = false;
  async function flush() {
    if (flushing) return; flushing = true;
    try { while (queue.length) { let v = null; try { v = await rpc('pet_act', queue[0]) } catch (e) { if (!e.status || e.status >= 500) throw e } queue.shift(); put('pet.queue', queue); if (v && !queue.length) { gotView(v); draw(); checkBloom() } } online = true } catch (_) { online = false } finally { flushing = false }
  }
  async function setKey(key, val) {
    const c = cur(), s = Object.assign({}, c.st);
    if (key === 'room' || key === 'name') s[key] = val; else if (key.startsWith('best:')) { const k = key.slice(5) + c.me; s.best = Object.assign({}, s.best, { [k]: Math.max(val, s.best[k] || 0) }) } else { s.wear = Object.assign({}, s.wear); if (val) s.wear[key] = val; else delete s.wear[key] }
    setState(c.id, s); draw(); if (c.cloud) try { gotView(await rpc('pet_set', { p_pet: c.id, p_key: key, p_val: val })); draw() } catch (_) { toast(T('Нет связи, попробуй ещё раз')) }
  }

  // ---------- синхронизация пары ----------
  let syncT = 0;
  async function sync(first) {
    clearTimeout(syncT); if (document.hidden) return; let near = false;
    if (first || cloud.length || queue.length) try {
      await flush(); const old = JSON.stringify(cloud.map(c => [c.id, c.members.length])); const list = await rpc('pet_sync'); if (!queue.length) {
        const prev = cloud; cloud = []; list.forEach(gotView); put('pet.cloud', cloud); online = true;
        cloud.forEach(c => { const m = c.members.find(x => x.slot !== c.me), o = prev.find(x => x.id === c.id); if (m && m.ago < 40) near = true; if (m && o && o.members.length < 2) joined(c, m); if (c.id === P.cur) news(c, o) });
        if (first || JSON.stringify(cloud.map(c => [c.id, c.members.length])) !== old || cloud.length) { draw(); checkBloom() } }
    } catch (e) { online = false }
    syncT = setTimeout(sync, near ? 4000 : 14000);
  }
  function joined(c, m) { celebrate(T('{name} теперь тоже хозяин!', { name: esc(m.nick) }), 40) }
  // что нового от второго: приветы, рисунки, уход
  function news(c, o) {
    const mate = c.members.find(m => m.slot !== c.me); if (!mate) return;
    const n = (c.notes || []).filter(x => x.slot !== c.me), last = P.seen[c.id] || 0, fresh_ = n.filter(x => x.id > last); if (fresh_.length) { P.seen[c.id] = n[0].id; save(); const f = fresh_[0]; if (f.kind === 'touch') { const t = TOUCH[f.body] || TOUCH[0]; say(`${esc(mate.nick)}: ${t[0]} ${T(t[1])}`, 6000); fly(t[0], 9); face('kiss', 1800); Sfx('chirp') } else { say(T('{name}: новый рисунок!', { name: esc(mate.nick) }), 6000); Sfx('coin') } buzz(30); return }
    const l = c.state.last, ol = o && o.state.last; if (l && l.slot !== c.me && (!ol || l.at > ol.at) && now() - l.at < 60000) { const w = ACTS[l.kind]; if (w) { say(`${esc(mate.nick)}: ${T(w)} 💚`, 4500); anim('hop'); hearts(3) } }
  }

  // ---------- главный экран ----------
  app.innerHTML = `<div class="scene"><div class="rm"></div><div class="petbox"></div><div class="dark"></div></div>
<div class="top"><button class="pill who"></button><div class="grow"></div><button class="pill coins"></button><button class="rnd set" aria-label="${T('Настройки')}">${ic('gear')}</button></div>
<div class="duo"></div><div class="say" hidden></div><div class="side l"></div><div class="side r"></div><div class="care"></div>`;
  const scene = $('.scene'), petbox = $('.petbox'), sayE = $('.say'), care = $('.care');
  let sig = {}, faceNow = null, faceT = 0, washing = null, lift = 0;
  const part = () => { const h = new Date().getHours(); return h < 6 || h >= 21 ? 'night' : h >= 18 ? 'dusk' : 'day' };
  const set = (k, v, f) => { if (sig[k] !== v) { sig[k] = v; f() } };

  function strokes(list, x, y, s) { // рисунок из линий внутри квадрата
    const k = s / 256; return `<g transform="translate(${x} ${y}) scale(${k.toFixed(4)})" fill="none" stroke-linecap="round" stroke-linejoin="round">` + list.map(l => { let d = ''; for (let i = 2; i < l.length; i += 2) d += (i > 2 ? 'L' : 'M') + l[i] + ' ' + l[i + 1]; if (l.length === 4) d += 'l.1 0'; return `<path d="${d}" stroke="${PAL[l[0]] || PAL[0]}" stroke-width="${l[1]}"/>` }).join('') + '</g>';
  }
  const PAL = ['#2b2140', '#ff4f64', '#ff9d2e', '#ffd21f', '#35b56a', '#2f9bff', '#9a6bff', '#ff8fc0'];
  function frame(c) { // рамка на стене: последний рисунок второго (или свой, если питомец один)
    const R = Art.ROOMS[c.st.room] || Art.ROOMS.cozy, [x, y, s] = R.note, n = (c.notes || []).filter(q => q.kind === 'draw'), d = n.find(q => q.slot !== c.me) || n[0]; if (!d) return '';
    return (R.sign ? `<path d="M${x + s / 2} ${y + s}V486" stroke="#9a6440" stroke-width="11" stroke-linecap="round"/>` : `<path d="M${x + s * .3} ${y - 6}L${x + s / 2} ${y - 24}L${x + s * .7} ${y - 6}" stroke="#ffffffaa" stroke-width="3" fill="none"/>`) +
      `<g class="note"><rect x="${x - 8}" y="${y - 8}" width="${s + 16}" height="${s + 16}" rx="13" fill="#9a6440"/><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="7" fill="#fff"/>${strokes(d.body, x, y, s)}</g>`;
  }
  function petOpt(c, extra) {
    const s = c.st, [l, r] = Core.leaves(s); return Object.assign({ kind: s.kind, stage: Core.stage(s), mood: Core.mood(s), l, r, wear: s.wear, dirty: Math.max(0, 1 - s.clean / 45) }, extra);
  }
  let joining = false;
  function draw() {
    const c = cur(); if (!c) return joining ? null : start(); const s = c.st = Core.settle(c.st, now()); const st = Core.stage(s), t = part(), L = Core.leaves(s);
    const nt = frame(c); set('room', s.room + t + nt, () => { $('.rm').innerHTML = Art.room(s.room, t).replace(/<\/svg>$/, nt + '</svg>'); const g = $('.rm .note'); if (g) { g.style.cursor = 'pointer'; g.addEventListener('click', () => mail()) } });
    const o = petOpt(c, faceNow ? { mood: faceNow } : {}); if (washing) o.dirty = Math.max(0, .8 - washing.v / 100); set('pet', JSON.stringify([o.kind, o.stage, o.mood, o.l, o.r, o.wear, Math.round(o.dirty * 5)]), () => { petbox.innerHTML = Art.pet(o) });
    scene.classList.toggle('asleep', s.sleep); set('zz', s.sleep, () => { document.querySelectorAll('.zzz').forEach(z => z.remove()); if (s.sleep) [0, .9, 1.8].forEach((d, i) => { const z = el(`<div class="zzz" style="left:${56 + i * 5}%;top:${46 - i * 3}%;animation-delay:${d}s">z</div>`); scene.append(z) }) });
    place();
    set('who', [s.name, s.kind, st, s.xp, all().length].join(), () => { $('.who').innerHTML = `<span class="face">${Art.pet({ kind: s.kind, stage: 3, mood: 'happy', l: 1, r: 1 })}</span><span><b>${esc(s.name)}</b><span class="bar"><i style="width:${Core.progress(s) * 100}%"></i></span></span>`; $('.who').setAttribute('aria-label', T('Мои питомцы')) });
    set('coins', P.coins, () => { $('.coins').innerHTML = `${ic('coin')}<b>${P.coins}</b><span class="pl">${ic('plus')}</span>`; $('.coins').setAttribute('aria-label', T('Лепестки')) });
    const own = (i, name, sub, on) => { const K = Art.KINDS[s.kind], d = Art.LEAF[K.leaf].d; return `<div class="own ${on ? 'on' : ''}"><svg viewBox="-60 -125 120 130"><path d="${d}" fill="${on ? K.lc[0] : '#b9c6b7'}" stroke="${on ? K.lc[1] : '#9aa99a'}" stroke-width="7"/></svg><span>${name}<small>${sub}</small></span></div>` };
    const mine = L[c.me], done = T('лист горит'), wait = T('ждём сегодня');
    let h; if (c.mate) { const a = own(0, T('Ты'), mine ? done : wait, mine), b = own(1, esc(c.mate.nick), c.mate.ago < 40 ? T('сейчас здесь') : L[1 - c.me] ? done : wait, L[1 - c.me]); h = c.me ? [b, a] : [a, b] } else { const n = new Set(s.a).size; h = [own(0, T('Забота'), L[0] ? done : T('сделай любое дело'), L[0]).replace('own ', 'own '), `<button class="own inv">${ic('plus')}<span>${c.cloud ? T('Ждём второго') : T('Позвать второго')}</span></button>`]; void n }
    set('duo', h.join() + s.flowers, () => { $('.duo').innerHTML = h[0] + `<button class="flw" aria-label="${T('Цветы')}">${ic('flower')}${s.flowers}</button>` + h[1]; const b = $('.duo .inv'); if (b) b.onclick = invite; $('.flw').onclick = flowersInfo });
    const btn = [['feed', 'food', '#ff8a3c', T('Еда')], ['wash', 'clean', '#2fa8f0', T('Мытьё')], ['play', 'joy', '#ff5f93', T('Игра')], [s.sleep ? 'sun' : 'sleep', 'rest', '#7b62e0', s.sleep ? T('Будить') : T('Сон')]];
    set('care', btn.map(b => b[0] + Math.round(s[b[1]])).join() + (washing ? washing.v : ''), () => { care.innerHTML = btn.map((b, i) => { const v = Math.round(washing && i === 1 ? washing.v : s[b[1]]); return `<button class="${v < 25 && !s.sleep ? 'low' : ''} ${washing && i === 1 ? 'act' : ''}" data-i="${i}" aria-label="${b[3]} ${v}%"><span class="ring" style="--c:${b[2]};--v:${v}"><span>${ic(b[0])}</span></span>${b[3]}</button>` }).join('') });
    const w = wishes(), wl = w.list.filter(x => !w.done[x]).length, draws = c.mate ? (c.notes || []).filter(n => n.slot !== c.me && n.kind === 'draw' && n.id > (P.seen['v' + c.id] || 0)).length : 0;
    set('side', [wl, draws, native, Core.ready(s)].join(), () => {
      $('.side.l').innerHTML = `<button class="sb" data-a="wish" style="--c:#f0a400" aria-label="${T('Желания дня')}">${ic('heart')}${wl ? `<span class="dot" style="background:var(--sun);color:var(--ink)">${wl}</span>` : ''}</button><button class="sb" data-a="garden" style="--c:#25a75c" aria-label="${T('Сад')}">${ic('album')}${Core.ready(s) ? '<span class="dot">!</span>' : ''}</button>`;
      $('.side.r').innerHTML = `<button class="sb" data-a="mail" style="--c:#2f8bff" aria-label="${T('Рисунки и приветы')}">${ic('draw')}${draws ? `<span class="dot">${draws}</span>` : ''}</button><button class="sb" data-a="shop" style="--c:#ff5f93" aria-label="${T('Магазин')}">${ic('shop')}</button>` });
    widgetPush(c);
  }
  function place() { // питомец стоит на полу комнаты; когда открыт магазин, поднимается выше
    const W = app.clientWidth, H = app.clientHeight, k = Math.max(W / 400, H / 700); const w = lift ? Math.min(W * .62, H * .34) : Math.min(W * .86, 330 * k, H * .5); petbox.style.width = w + 'px'; petbox.style.bottom = (lift ? lift + 8 : Math.max(118, (700 - 566) * k)) + 'px';
    const cr = cur(), sc = cr ? Art.STAGES[Core.stage(cr.st)] : Art.STAGES[3]; sayE.style.top = (H - parseFloat(petbox.style.bottom) - w * (.1 + sc.s * .5 + sc.leaf * sc.s * .27) - 12) + 'px';
  }
  let sayT = 0; function say(h, ms) { if (washing && ms !== 1) return; sayE.innerHTML = h; sayE.hidden = false; clearTimeout(sayT); if (ms !== 1) sayT = setTimeout(() => sayE.hidden = true, ms || 3500) }
  const hush = () => { sayE.hidden = true };
  function face(m, ms) { faceNow = m; clearTimeout(faceT); draw(); faceT = setTimeout(() => { faceNow = null; draw() }, ms) }
  function anim(n) { scene.classList.remove(n); void scene.offsetWidth; scene.classList.add(n); setTimeout(() => scene.classList.remove(n), 520) }
  function fxAt(h, x, y, cls, st) { const f = el(`<div class="fx ${cls}" style="left:${x}px;top:${y}px;${st || ''}">${h}</div>`); app.append(f); setTimeout(() => f.remove(), 1400) }
  function mid() { const r = petbox.getBoundingClientRect(), a = app.getBoundingClientRect(); return [r.left - a.left + r.width / 2, r.top - a.top + r.height * .6, r.width] }
  function hearts(n) { const [x, y, w] = mid(); for (let i = 0; i < n; i++) setTimeout(() => fxAt(`<span style="color:#ff5f86">${ic('heart')}</span>`, x + (Math.random() - .5) * w * .7, y - w * .2 * Math.random(), 'up'), i * 90) }
  function fly(ch, n) { const [x, y, w] = mid(); for (let i = 0; i < n; i++) setTimeout(() => fxAt(`<span style="font-size:32px">${ch}</span>`, x + (Math.random() - .5) * w * .9 - 16, y, 'up'), i * 110) }
  function confetti() { const [x, y] = mid(), col = ['#ff8fb6', '#ffd34d', '#59c3ff', '#6fd07f', '#b79bff', '#fff']; for (let i = 0; i < 34; i++) { const a = Math.random() * 6.28, r = 90 + Math.random() * 190; fxAt(`<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 22C4 17 3 8 9 3C15 3 20 14 12 22Z" fill="${col[i % 6]}"/></svg>`, x, y, 'burst', `--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 60}px;--r:${Math.random() * 720}deg`) } }
  function toast(t) { document.querySelectorAll('.toast').forEach(x => x.remove()); const d = el(`<div class="toast" role="status">${esc(t)}</div>`); app.append(d); setTimeout(() => d.remove(), 2600) }
  function coins(n, quiet) { P.coins += n; save(); draw(); if (n > 0 && !quiet) { Sfx('coin'); const c = $('.coins').getBoundingClientRect(), a = app.getBoundingClientRect(); fxAt(`<b style="color:#d94876;font-size:20px;text-shadow:0 0 4px #fff,0 0 4px #fff">+${n}</b>`, c.left - a.left + 20, 100, 'up') } }
  function celebrate(title, n) { confetti(); Sfx('bloom'); buzz([20, 40, 40]); anim('hop'); face('joy', 2200); say(title, 5200); if (n) setTimeout(() => coins(n), 500) }

  function checkBloom() { // оба листа горят — раз в день каждому хозяину награда
    const c = cur(); if (!c) return; const L = Core.leaves(c.st), k = c.id; if (!(L[0] && L[1]) || P.claim[k] === c.st.day) return; P.claim[k] = c.st.day; save(); log('bloom');
    setTimeout(() => { celebrate(c.mate ? T('Оба листа горят! Цветок распустился 🌸') : T('Полная забота! Цветок распустился 🌸'), Core.BLOOM_COINS); if (!c.mate && !P.inv) { P.inv = 1; save(); setTimeout(() => say(T('А вдвоём веселее. Позови второго хозяина!'), 6000), 5600) } }, 500);
  }
  let lastStage = {};
  function checkGrow() { const c = cur(); if (!c) return; const st = Core.stage(c.st), k = 'g' + c.id; if (P.seen[k] == null) { P.seen[k] = st; save() } else if (st > P.seen[k]) { P.seen[k] = st; save(); setTimeout(() => celebrate(T('{name} становится больше!', { name: esc(c.st.name) }), 40), 1600) } void lastStage }

  // ---------- желания дня: три простых дела, одни и те же у обоих ----------
  const WISH = { 'feed:berry': 'Угости клубникой', 'feed:soup': 'Угости супом', 'feed:pear': 'Угости грушей', 'game:catch': 'Сыграй в «Ягоды»', 'game:hop': 'Сыграй в «Прыжки»', 'game:pairs': 'Сыграй в «Пары»', wash: 'Искупай меня', pat: 'Погладь меня', draw: 'Нарисуй что-нибудь', sleep: 'Уложи меня спать' };
  function wishes() {
    const c = cur(), d = today(), k = d + c.id; if (!P.wish || P.wish.k !== k) { let h = 7; for (const ch of d + c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const a = ['feed:berry', 'feed:soup', 'feed:pear'], b = ['game:catch', 'game:hop', 'game:pairs'], o = ['draw', 'pat', 'wash', 'sleep']; P.wish = { k, list: [a[h % 3], b[(h >> 3) % 3], o[(h >> 6) % 4]], done: {} } } return P.wish;
  }
  function wishDone(k) { const w = wishes(); if (w.list.includes(k) && !w.done[k]) { w.done[k] = 1; save(); setTimeout(() => { toast(T('Желание исполнено: +{n}', { n: 20 })); coins(20) }, 900) } }

  // ---------- листы ----------
  let sheetE = null;
  function sheet(title, body, o) {
    close(); o = o || {}; const s = el(`<div class="sheet ${o.half ? 'half' : 'dim'}"><div class="bg"></div><div class="card" role="dialog" aria-label="${esc(title)}"><div class="hd"><h2>${title}</h2>${o.extra || ''}<button class="rnd x" aria-label="${T('Закрыть')}">${ic('x')}</button></div>${body}</div></div>`);
    $('.bg', s).onclick = close; $('.x', s).onclick = close; app.append(s); sheetE = s; s.onclose = o.onclose; hush(); if (o.half) { lift = $('.card', s).offsetHeight; app.classList.add('lifted'); ['.duo', '.side.l', '.side.r', '.care'].forEach(q => $(q).style.visibility = 'hidden'); place() } return s;
  }
  function close() { if (!sheetE) return; const s = sheetE; sheetE = null; s.remove(); lift = 0;['.duo', '.side.l', '.side.r', '.care'].forEach(q => $(q).style.visibility = ''); if (s.onclose) s.onclose(); if (cur()) draw() }
  const price = n => n ? `${ic('coin')}${n}` : T('Даром');

  function feed() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…'));
    const s = sheet(T('Чем угостим?'), `<div class="foods">${Object.keys(Art.FOOD).map(f => `<button class="it" data-f="${f}">${Art.food(f)}<span class="pr">${price(Art.FOOD[f].cost)}</span></button>`).join('')}</div>`, { half: 0 });
    s.classList.remove('dim'); s.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const f = b.dataset.f, F = Art.FOOD[f]; if (P.coins < F.cost) { toast(T('Не хватает лепестков')); return } if (c.st.food > 97) { close(); say(T('Ух, больше не влезет!')); return }
      const a = b.getBoundingClientRect(), o = app.getBoundingClientRect(); close(); if (F.cost) coins(-F.cost, 1); const [x, y, w] = mid(), e = el(`<div class="fx" style="width:64px;left:${a.left - o.left}px;top:${a.top - o.top}px;transition:all .55s cubic-bezier(.3,-.2,.4,1);z-index:30">${Art.food(f)}</div>`); app.append(e); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.left = x - 32 + 'px'; e.style.top = y - w * .1 + 'px' }));
      setTimeout(() => { e.style.transform = 'scale(.15)'; e.style.opacity = 0; face('eat', 1300); Sfx('munch'); setTimeout(() => e.remove(), 500) }, 560); setTimeout(() => { doAct('feed', { food: F.food, joy: F.joy, id: f }); face('joy', 1100); hearts(4); Sfx('chirp'); anim('hop') }, 1850);
    });
  }
  function wash() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…')); if (washing) { washAdd(34); return }
    if (c.st.clean > 97) return say(T('На мне ни пылинки!')); washing = { v: 0, last: null, sp: el('<div class="sponge"></div>'), foam: [] }; const [x, y] = mid(); washing.sp.style.left = x + 70 + 'px'; washing.sp.style.top = y - 60 + 'px'; scene.append(washing.sp); say(T('Потри меня губкой!'), 1); draw();
  }
  function washAdd(n, x, y) {
    const w = washing; w.v = Math.min(100, w.v + n); const [cx, cy, s] = mid(); if (x == null) { x = cx + (Math.random() - .5) * s * .5; y = cy + (Math.random() - .3) * s * .3 }
    if (w.foam.length < 46) { const r = 16 + Math.random() * 30, f = el(`<div class="foam" style="width:${r}px;height:${r}px;left:${x - r / 2 + (Math.random() - .5) * 40}px;top:${y - r / 2 + (Math.random() - .5) * 40}px"></div>`); scene.insertBefore(f, w.sp); w.foam.push(f) } Sfx('splash');
    if (w.v >= 100) { washing = null; w.sp.remove(); hush(); w.foam.forEach((f, i) => { f.style.transition = 'transform .6s ease-in,opacity .6s'; setTimeout(() => { f.style.transform = 'translateY(160px) scale(.5)'; f.style.opacity = 0 }, i * 12); setTimeout(() => f.remove(), 900 + i * 12) }); setTimeout(() => { doAct('wash'); face('joy', 1400); hearts(4); anim('wig'); Sfx('chirp') }, 420) } else draw();
  }
  function sleep() { const c = cur(); if (c.st.sleep) { doAct('wake'); Sfx('chirp'); anim('hop'); say(T('Доброе утро!')) } else { Sfx('night'); doAct('sleep'); say(T('Спокойной ночи…'), 2500) } }

  const GAMES = [['catch', 'Ягоды', 'Лови еду, не трогай колючки', '#79c9ff'], ['hop', 'Прыжки', 'Прыгай по листьям всё выше', '#7bd98d'], ['pairs', 'Пары', 'Открой все одинаковые карточки', '#c3aeff']];
  function play() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…')); const best = (g, i) => c.st.best[g + i] || 0;
    const s = sheet(T('Во что играем?'), GAMES.map(g => `<button class="row" data-g="${g[0]}" style="background:${g[3]}55"><svg class="pet" viewBox="0 0 400 400">${Art.pet(petOpt(c, { mood: 'joy' })).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><span>${T(g[1])}<small>${T(g[2])}</small><small>${T('Рекорд')}: ${best(g[0], c.me)}${c.mate ? ` · ${esc(c.mate.nick)}: ${best(g[0], 1 - c.me)}` : ''}</small></span></button>`).join(''));
    s.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; close(); runGame(g) });
  }
  function runGame(g) {
    const c = cur(); scene.style.display = 'none'; Games.run(g, { pet: Art.pet(petOpt(c, { mood: 'joy', dirty: 0 })), onEnd(score) {
      scene.style.display = '';
      const old = c.st.best[g + c.me] || 0, pay = Math.min(40, Math.round(g === 'hop' ? score / 5 : g === 'pairs' ? score / 2 : score / 1.6)); const joy = Math.min(35, pay); log('game', score);
      doAct('play', { score: joy, id: g }); if (score > old) setKey('best:' + g, score);
      const can = Monet.canReward() && pay > 4 && adsLeft() > 0, s = sheet(score > old && old ? T('Новый рекорд!') : T('Отлично сыграли!'), `<div style="display:grid;justify-items:center;gap:6px"><div style="width:150px">${Art.pet(petOpt(cur(), { mood: 'joy' }))}</div><div style="display:flex;gap:14px;font-weight:900;font-size:26px;align-items:center"><span>${score}</span><span style="display:flex;align-items:center;color:#d94876">${ic('coin')}+${pay}</span></div></div><div class="${can ? 'two' : ''}">${can ? `<button class="btn sun" data-x2>${ic('ad')} ×2</button>` : ''}<button class="btn go" data-again>${T('Ещё раз')}</button></div>`);
      coins(pay); if (score > old) { confetti(); Sfx('bloom') } $('[data-again]', s).onclick = () => { close(); runGame(g) }; if (can) $('[data-x2]', s).onclick = async e => { e.currentTarget.disabled = true; if (await reward()) coins(pay); close() };
    } });
  }
  const adsLeft = () => { if (P.ads.d !== today()) P.ads = { d: today(), n: 0 }; return 6 - P.ads.n };
  async function reward() { const ok = await Monet.rewarded(); if (ok) { adsLeft(); P.ads.n++; save(); log('ad') } else toast(T('Сейчас рекламы нет, попробуй позже')); return ok }

  // ---------- магазин: всё только для красоты ----------
  let tab = 'head';
  const TABS = [['head', 'Шапки'], ['face', 'Очки'], ['neck', 'Шея'], ['back', 'Спина'], ['room', 'Комнаты']];
  function shop(t) {
    if (t) tab = t; const c = cur(), orig = JSON.parse(JSON.stringify([c.st.wear, c.st.room])); let tried = null;
    const s = sheet(T('Магазин'), `<div class="tabs" role="tablist">${TABS.map(x => `<button role="tab" data-t="${x[0]}" aria-selected="${x[0] === tab}">${T(x[1])}</button>`).join('')}</div><div class="scr"></div>`, { half: 1, extra: `<button class="pill" style="background:#ffe6ef;box-shadow:none" data-c>${ic('coin')}<b>${P.coins}</b></button>`, onclose() { if (tried) { const q = cur(); if (tried[0] === 'room') { q.st.room = orig[1]; setState(q.id, Object.assign({}, q.st, { room: orig[1] })) } else setState(q.id, Object.assign({}, q.st, { wear: orig[0] })) } } });
    $('[data-c]', s).onclick = () => petals(); s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { s.onclose && tried && s.onclose(); tried = null; tab = b.dataset.t; s.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-selected', x === b)); fill(); draw() });
    const box = $('.scr', s);
    function fill() {
      const cc = cur(), room = tab === 'room', src = room ? Art.ROOMS : Art.WEAR, list = Object.keys(src).filter(k => room || src[k].slot === tab).sort((a, b) => src[a].cost - src[b].cost), own = k => room ? P.rooms.includes(k) : P.items.includes(k), on = k => (room ? orig[1] : orig[0][tab]) === k;
      box.innerHTML = `<div class="grid ${room ? 'w3' : ''}">` + list.map(k => { const o = own(k), t_ = tried && tried[1] === k; return `<button class="it ${on(k) || t_ ? 'on' : ''}" data-k="${k}">${room ? Art.room(k, 'day') : Art.pet({ kind: cc.st.kind, stage: 3, mood: 'happy', l: 1, r: 1, wear: { [tab]: k }, box: '30 30 340 350' })}<span class="pr">${on(k) ? T('Надето') : o ? T('Моё') : t_ ? `<b style="color:var(--leafd)">${T('Купить')}</b> ${src[k].cost}` : price(src[k].cost)}</span></button>` }).join('') + '</div>' + (Monet.canBuy() ? sets() : '');
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k; if (own(k)) { const v = on(k) && !room ? null : k; tried = null; if (room) orig[1] = k; else if (v) orig[0][tab] = v; else delete orig[0][tab]; setState(cc.id, Object.assign({}, cur().st, { wear: Object.assign({}, orig[0]), room: orig[1] })); setKey(room ? 'room' : tab, v); Sfx('pop', 3); anim('hop'); fill(); return }
        if (tried && tried[1] === k) { if (P.coins < src[k].cost) { toast(T('Не хватает лепестков')); petals(); return } (room ? P.rooms : P.items).push(k); coins(-src[k].cost, 1); tried = null; if (room) orig[1] = k; else orig[0][tab] = k; log('item'); setKey(room ? 'room' : tab, k); confetti(); Sfx('bloom'); face('joy', 1500); $('[data-c] b', s).textContent = P.coins; fill(); return }
        // первое нажатие — примерка, второе — покупка
        tried = [tab, k]; const q = cur(); setState(q.id, Object.assign({}, q.st, room ? { room: k } : { wear: Object.assign({}, orig[0], { [tab]: k }) })); Sfx('pop', 1); draw(); fill();
      }); box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => buy(b.dataset.b, () => shop(tab)));
    }
    fill();
  }
  const SETN = { winter: 'Зимний набор', royal: 'Королевский набор', space: 'Космический набор' };
  const hasSet = n => Art.SETS[n].every(k => k.startsWith('r:') ? P.rooms.includes(k.slice(2)) : P.items.includes(k));
  function sets() {
    const l = Monet.PRODUCTS.filter(p => p.kind === 'set' && !hasSet(p.set)); return l.map(p => { const wear = {}; Art.SETS[p.set].forEach(k => { if (Art.WEAR[k]) wear[Art.WEAR[k].slot] = k }); return `<button class="row" data-b="${p.id}" style="background:#fff3d1"><svg class="pet" viewBox="0 0 400 400">${Art.pet({ kind: cur().st.kind, stage: 3, mood: 'joy', l: 1, r: 1, wear }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><span>${T(SETN[p.set])}<small>${T('Сразу всё вместе, навсегда')}</small></span><b class="btn sun" style="min-height:42px;padding:4px 14px">${esc(Monet.price(p))}</b></button>` }).join('');
  }
  function grant(p) { if (p.kind === 'coins') coins(p.coins); else { Art.SETS[p.set].forEach(k => { const r = k.startsWith('r:'), a = r ? P.rooms : P.items, v = r ? k.slice(2) : k; if (!a.includes(v)) a.push(v) }); save() } }
  async function buy(id, then) { const p = Monet.PRODUCTS.find(x => x.id === id); if (await Monet.buy(id)) { grant(p); log('buy'); confetti(); Sfx('bloom'); toast(T('Спасибо! Уже у тебя.')); then && then() } }
  function petals() {
    const g = P.gift !== today(), ad = Monet.canReward() && adsLeft() > 0; const s = sheet(T('Лепестки'), `<p>${T('За них покупают наряды, комнаты и вкусности. Играть можно и совсем без покупок.')}</p><div class="scr"><button class="row" data-gift ${g ? '' : 'disabled style="opacity:.6"'}>${ic('flower')}<span>${T('Подарок дня')}<small>${g ? T('Забери прямо сейчас') : T('Приходи завтра')}</small></span><em>${ic('coin')}+25</em></button>` +
      (ad ? `<button class="row" data-ad>${ic('ad')}<span>${T('Посмотреть рекламу')}<small>${T('Осталось сегодня: {n}', { n: adsLeft() })}</small></span><em>${ic('coin')}+40</em></button>` : '') +
      `<button class="row" data-w>${ic('heart')}<span>${T('Желания дня')}<small>${T('Три простых дела')}</small></span><em>${ic('coin')}+60</em></button><button class="row" data-p>${ic('play')}<span>${T('Мини-игры')}<small>${T('Чем лучше результат, тем больше')}</small></span><em>${ic('coin')}+40</em></button>` + (Monet.canBuy() ? Monet.PRODUCTS.filter(p => p.kind === 'coins').map(p => `<button class="row" data-b="${p.id}" style="background:#ffe6ef">${ic('coin')}<span>${p.coins}</span><b class="btn pk" style="min-height:42px;padding:4px 14px">${esc(Monet.price(p))}</b></button>`).join('') : '') + '</div>');
    $('[data-gift]', s).onclick = () => { if (P.gift === today()) return; P.gift = today(); coins(25); petals() }; const a = $('[data-ad]', s); if (a) a.onclick = async () => { a.disabled = true; if (await reward()) coins(40); petals() }; $('[data-w]', s).onclick = wishSheet; $('[data-p]', s).onclick = play; s.querySelectorAll('[data-b]').forEach(b => b.onclick = () => buy(b.dataset.b));
  }
  function wishSheet() { const w = wishes(), c = cur(); sheet(T('Желания дня'), w.list.map(k => `<div class="row ${w.done[k] ? 'done' : ''}">${k.startsWith('feed:') ? Art.food(k.slice(5)).replace('<svg ', '<svg class="fd" ') : ic({ wash: 'wash', pat: 'heart', draw: 'draw', sleep: 'sleep' }[k] || 'play')}<span>${T(WISH[k])}</span><em>${w.done[k] ? ic('ok') : ic('coin') + '+20'}</em></div>`).join('') + `<p>${T('Завтра {name} захочет чего-то нового.', { name: esc(c.st.name) })}</p>`) }
  function flowersInfo() { const c = cur(), s = c.st; sheet(T('Цветы: {n}', { n: s.flowers }), `<div style="width:170px;margin:-6px auto -10px">${Art.pet(petOpt(c, { l: 1, r: 1, mood: 'joy' }))}</div><p style="text-align:center">${c.mate ? T('Каждый лист — один хозяин. Когда за день позаботились оба, распускается цветок.') : T('Первая забота зажигает левый лист, три разных дела за день — правый. Горят оба — распускается цветок.')}</p><p style="text-align:center">${T('Пропустить день не страшно: цветы не сгорают, а {name} никуда не убежит.', { name: esc(s.name) })}</p>`) }

  // ---------- рисунки и приветы ----------
  const ACTS = { feed: 'кормит меня', wash: 'купает меня', play: 'играет со мной', pat: 'гладит меня', sleep: 'укладывает меня спать' };
  const TOUCH = [['🤗', 'Обнимаю'], ['😘', 'Целую'], ['☀️', 'Доброе утро'], ['🌙', 'Спокойной ночи'], ['🥺', 'Скучаю'], ['💪', 'Ты справишься']];
  function mail() {
    const c = cur(), n = (c.notes || []).filter(x => x.kind === 'draw'), got = n.find(x => x.slot !== c.me); P.seen['v' + c.id] = (c.notes[0] || {}).id || P.seen['v' + c.id] || 0; save();
    const s = sheet(c.mate ? T('Привет для {name}', { name: esc(c.mate.nick) }) : T('Рисунок на стену'), `<div class="scr">${got ? `<div style="position:relative"><svg class="cv" viewBox="0 0 256 256">${strokes(got.body, 0, 0, 256)}</svg></div><p style="text-align:center">${esc(c.mate ? c.mate.nick : '')} · ${new Date(got.at).toLocaleString(I18N.lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>` : ''}${c.mate ? `<div class="touch">${TOUCH.map((t, i) => `<button data-t="${i}"><i>${t[0]}</i>${T(t[1])}</button>`).join('')}</div>` : ''}<button class="btn go" data-d>${ic('draw')}${T('Нарисовать')}</button></div>`);
    $('[data-d]', s).onclick = drawSheet; s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const i = +b.dataset.t; close(); fly(TOUCH[i][0], 5); send('touch', i) });
  }
  async function send(kind, body) {
    const c = cur(); if (!c.cloud) { const l = P.pets.find(p => p.id === c.id); l.notes = [{ id: now(), slot: 0, kind, body, at: now() }]; save(); draw(); return true }
    try { gotView(await rpc('pet_note', { p_pet: c.id, p_kind: kind, p_body: body })); log(kind); draw(); toast(c.mate ? T('Отправлено!') : T('Готово!')); return true } catch (e) { toast(/too_many/.test(e.message) ? T('Слишком много за час, отдохни немного') : T('Нет связи, попробуй ещё раз')); return false }
  }
  function drawSheet() {
    const c = cur(), s = sheet(c.mate ? T('Рисунок для {name}', { name: esc(c.mate.nick) }) : T('Рисунок на стену'), `<canvas class="cv" width="768" height="768"></canvas><div class="pal">${PAL.map((p, i) => `<button style="background:${p}" data-c="${i}" aria-label="${i + 1}" aria-pressed="${i === 1}"></button>`).join('')}</div><div style="display:grid;grid-template-columns:52px 52px 52px 1fr;gap:8px"><button class="btn" data-w aria-label="${T('Толщина')}" style="padding:0"></button><button class="btn" data-u aria-label="${T('Отменить')}" style="padding:0">${ic('undo')}</button><button class="btn" data-x aria-label="${T('Очистить')}" style="padding:0">${ic('trash')}</button><button class="btn go" data-s>${c.mate ? T('Отправить') : T('Повесить')}</button></div>`);
    const cv = $('canvas', s), x = cv.getContext('2d'); let L = [], col = 1, W = 9, line = null, pts = 0; const ws = [5, 9, 18], wb = $('[data-w]', s), wi = () => { wb.innerHTML = `<i style="display:block;border-radius:50%;background:${PAL[col]};width:${W * 1.4 + 3}px;height:${W * 1.4 + 3}px"></i>` };
    const re = () => { x.setTransform(3, 0, 0, 3, 0, 0); x.clearRect(0, 0, 256, 256); x.lineCap = x.lineJoin = 'round'; for (const l of L) { x.strokeStyle = PAL[l[0]]; x.lineWidth = l[1]; x.beginPath(); x.moveTo(l[2], l[3]); if (l.length === 4) x.lineTo(l[2] + .1, l[3]); for (let i = 4; i < l.length; i += 2) x.lineTo(l[i], l[i + 1]); x.stroke() } }; wi();
    const at = e => { const r = cv.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(256, (e.clientX - r.left) / r.width * 256))), Math.round(Math.max(0, Math.min(256, (e.clientY - r.top) / r.height * 256)))] };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); if (L.length >= 380 || pts > 3300) return toast(T('Рисунок уже полный')); line = [col, W, ...at(e)]; L.push(line); pts++; re() }; cv.onpointermove = e => { if (!line || pts > 3400) return; const [a, b] = at(e), n = line.length; if (Math.hypot(a - line[n - 2], b - line[n - 1]) < 2.5) return; line.push(a, b); pts++; re() }; cv.onpointerup = cv.onpointercancel = () => line = null;
    s.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { col = +b.dataset.c; s.querySelectorAll('[data-c]').forEach(q => q.setAttribute('aria-pressed', q === b)); wi() }); wb.onclick = () => { W = ws[(ws.indexOf(W) + 1) % 3]; wi() }; $('[data-u]', s).onclick = () => { const l = L.pop(); if (l) pts -= (l.length - 2) / 2; re() }; $('[data-x]', s).onclick = () => { L = []; pts = 0; re() };
    $('[data-s]', s).onclick = async e => { if (!L.length) return toast(T('Сначала нарисуй что-нибудь')); const b = e.currentTarget; b.disabled = true; if (await send('draw', L)) { close(); wishDone('draw'); face('joy', 1500); hearts(5); Sfx('chirp') } else b.disabled = false };
  }

  // ---------- второй хозяин ----------
  function askNick(title, then) { const s = sheet(title, `<p>${T('Это имя увидит второй хозяин.')}</p><input class="inp" maxlength="16" placeholder="${T('Твоё имя')}" value="${esc(P.nick)}"><button class="btn go">${T('Дальше')}</button>`); const i = $('input', s), go = () => { const v = i.value.trim(); if (!v) return i.focus(); P.nick = v; save(); then() }; $('.btn', s).onclick = go; i.onkeydown = e => e.key === 'Enter' && go(); setTimeout(() => i.focus(), 200) }
  async function invite() {
    let c = cur(); if (!P.nick) return askNick(T('Как тебя зовут?'), invite);
    if (!c.cloud) { toast(T('Готовлю приглашение…')); try { const l = P.pets.find(p => p.id === c.id), v = await rpc('pet_share', { p_state: Core.settle(c.st, now()), p_nick: P.nick }); gotView(v); const pic = (l.notes || []).find(n => n.kind === 'draw'); if (pic) rpc('pet_note', { p_pet: v.id, p_kind: 'draw', p_body: pic.body }).then(gotView).catch(() => {}); ['g', 'v'].forEach(k => { if (P.seen[k + c.id] != null) P.seen[k + v.id] = P.seen[k + c.id] }); if (P.wish) { P.wish.k = P.wish.k.replace(c.id, v.id) } P.claim[v.id] = P.claim[c.id]; P.pets = P.pets.filter(p => p.id !== c.id); P.cur = v.id; save(); log('invite'); sync(); c = cur() } catch (e) { return toast(T('Не получилось создать приглашение, попробуй позже')) } }
    const url = SITE + '?j=' + c.code, text = T('{nick} зовёт тебя растить {name} вместе 🌱', { nick: P.nick, name: c.st.name });
    const s = sheet(T('Позови второго хозяина'), `<p>${T('Отправь ссылку тому, с кем хочешь растить питомца. Она откроется на любом телефоне, даже на iPhone, без установки.')}</p><div class="code">${c.code}</div><button class="btn go" data-s>${ic('share')}${T('Отправить ссылку')}</button><button class="btn" data-c>${T('Скопировать ссылку')}</button>`);
    const copy = async () => { try { await navigator.clipboard.writeText(text + '\n' + url); toast(T('Скопировано')) } catch (_) { toast(url) } }; $('[data-c]', s).onclick = copy;
    $('[data-s]', s).onclick = async () => { const S = Monet.plug('Share'); try { if (S) await S.share({ text, url }); else if (navigator.share) await navigator.share({ text, url }); else await copy() } catch (_) {} };
  }
  async function joinScreen(code) {
    joining = true;
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); let r = null, off = false; const w = el(`<div class="start"><div class="mid"><div class="big">${Art.seed('mint', 1)}</div></div></div>`); app.append(w); const bye = () => { joining = false; w.remove(); history.replaceState(null, '', location.pathname); if (!cur()) start() };
    try { r = await rpc('pet_invite', { p_code: code }) } catch (_) { off = true }
    if (!r || r.full || r.mine) { if (r && r.mine) { joining = false; await sync(1); w.remove(); history.replaceState(null, '', location.pathname); const c = cloud.find(c => c.code === code); if (c) P.cur = c.id; return draw() } w.innerHTML = `<h1>${off ? T('Нет связи') : r ? T('У этого питомца уже два хозяина') : T('Приглашение не найдено')}</h1><p>${off ? T('Проверь интернет и открой ссылку ещё раз.') : T('Попроси прислать новую ссылку или вырасти своего.')}</p><div class="mid"><div class="big">${Art.pet({ kind: 'mint', stage: 1, mood: 'sad', l: 0, r: 0 })}</div></div><div class="box"><button class="btn go">${off ? T('Ещё раз') : T('Вырастить своего')}</button></div>`; $('.btn', w).onclick = () => off ? location.reload() : bye(); return }
    const st = r.state, name = esc(st.name);
    w.innerHTML = `<h1>${T('{nick} зовёт тебя растить {name} вместе', { nick: esc(r.nick), name })}</h1><p>${T('Один лист твой, другой — {nick}. Когда заботятся оба, распускается цветок.', { nick: esc(r.nick) })}</p><div class="mid"><div class="big">${Art.pet({ kind: st.kind, stage: Core.stage(st), mood: 'joy', l: 1, r: 0, wear: st.wear })}</div></div><div class="box"><input class="inp" maxlength="16" placeholder="${T('Твоё имя')}" value="${esc(P.nick)}"><button class="btn go">${T('Растить вместе')}</button>${android && !native ? `<a class="link" style="display:grid;place-items:center" href="intent://j/${code}#Intent;scheme=petduo;package=uz.uyzo.petduo;end">${T('Открыть в приложении')}</a>` : ''}</div>`;
    const i = $('input', w); $('.btn', w).onclick = async e => { const v = i.value.trim(), b = e.currentTarget; if (!v) return i.focus(); P.nick = v; save(); b.disabled = true; try { const g = await rpc('pet_join', { p_code: code, p_nick: v }); if (g.err) { w.remove(); return joinScreen(code) } joining = false; gotView(g); P.cur = g.id; P.seen['g' + g.id] = Core.stage(g.state); save(); log('join'); w.remove(); history.replaceState(null, '', location.pathname); draw(); sync(); celebrate(T('Привет! Я {name}. Погладь меня!', { name }), 50); if (ios && !navigator.standalone) setTimeout(homeTip, 9000) } catch (_) { b.disabled = false; toast(T('Нет связи, попробуй ещё раз')) } };
  }
  // iPhone стирает данные сайтов, которые долго не открывали; значок на экране «Домой» это решает. Код переезда едет в адресе значка.
  async function homeTip() { let code = null; try { await rpc('pet_save', { p_data: P }); code = await rpc('pet_code') } catch (_) { return } history.replaceState(null, '', location.pathname + '?r=' + code); sheet(T('Поставь {name} на экран «Домой»', { name: esc(cur().st.name) }), `<p>${T('Нажми «Поделиться» внизу браузера, потом «На экран „Домой“». Так питомец не потеряется и откроется в одно касание.')}</p><button class="btn go">${T('Понятно')}</button>`).querySelector('.btn').onclick = close }

  // ---------- питомцы и сад ----------
  function pets() {
    const s = sheet(T('Мои питомцы'), `<div class="scr">${all().map(p => { const L = Core.leaves(Core.settle(p.st, now())); return `<button class="row" data-p="${p.id}" ${p.id === P.cur ? 'style="outline:3px solid var(--leaf)"' : ''}><svg class="pet" viewBox="0 0 400 400">${Art.pet({ kind: p.st.kind, stage: Core.stage(p.st), mood: Core.mood(Core.settle(p.st, now())), l: L[0], r: L[1], wear: p.st.wear }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><span>${esc(p.st.name)}<small>${p.mate ? T('вместе с {name}', { name: esc(p.mate.nick) }) : T('растёт у тебя')}</small></span><em>${ic('flower')}${p.st.flowers}</em></button>` }).join('')}<div class="two"><button class="btn" data-n>${ic('plus')}${T('Новое семечко')}</button><button class="btn" data-j>${T('У меня есть код')}</button></div><button class="btn" data-r>${ic('draw')}${T('Переименовать')}</button></div>`);
    s.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { P.cur = b.dataset.p; save(); sig = {}; close(); draw() }); $('[data-n]', s).onclick = () => { if (P.pets.length >= 4) return toast(T('Сначала вырасти тех, что есть')); close(); start(1) }; $('[data-j]', s).onclick = enterCode;
    $('[data-r]', s).onclick = () => { const q = sheet(T('Переименовать'), `<input class="inp" maxlength="14" value="${esc(cur().st.name)}"><button class="btn go">${T('Готово')}</button>`); $('.btn', q).onclick = () => { const v = $('input', q).value.trim(); if (v) setKey('name', v); close() } };
  }
  function enterCode() { const s = sheet(T('Код приглашения'), `<input class="inp" maxlength="10" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em"><button class="btn go">${T('Дальше')}</button>`); $('.btn', s).onclick = () => { const v = $('input', s).value.trim(); if (v.length < 8) return; close(); joinScreen(v) } }
  function garden() {
    const c = cur(), rd = Core.ready(c.st), s = sheet(T('Сад'), `<div class="scr"><div class="garden">${P.garden.map(g => `<div>${Art.pet({ kind: g.kind, stage: 3, mood: 'happy', l: 1, r: 1, wear: g.wear })}${esc(g.name)}<small>${ic('flower')}${g.flowers}</small></div>`).join('') || `<p style="color:#134a35;align-self:center;padding:0 20px">${T('Здесь будут жить твои взрослые питомцы.')}</p>`}</div>` +
      (rd ? `<p>${T('{name} уже взрослый питомец и может поселиться в саду. Тогда можно посадить новое семечко.', { name: esc(c.st.name) })}</p><button class="btn go" data-g>${T('Поселить в саду')}</button>` : `<p>${T('Когда {name} вырастет полностью, здесь будет новый дом.', { name: esc(c.st.name) })}</p><div class="bar" style="width:100%;height:12px;margin:0"><i style="width:${Math.min(100, c.st.xp / Core.XP[4] * 100)}%"></i></div>`) + `<h2 style="font-size:19px">${T('Семена')}</h2><div class="grid">${Object.keys(Art.KINDS).map(k => `<button class="it ${P.kinds.includes(k) ? 'on' : ''}" data-k="${k}">${Art.pet({ kind: k, stage: 3, mood: 'happy', l: 1, r: 1, box: '30 30 340 350' })}<span class="pr">${P.kinds.includes(k) ? ic('ok') : price(Art.KINDS[k].cost)}</span></button>`).join('')}</div></div>`);
    s.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k, K = Art.KINDS[k]; if (P.kinds.includes(k)) return; if (P.coins < K.cost) { toast(T('Не хватает лепестков')); return } if (!b.dataset.sure) { b.dataset.sure = 1; $('.pr', b).innerHTML = `<b style="color:var(--leafd)">${T('Купить')}</b>`; return } P.kinds.push(k); coins(-K.cost, 1); log('item'); Sfx('bloom'); garden() });
    const g = $('[data-g]', s); if (g) g.onclick = async () => { const q = cur(); g.disabled = true; if (q.cloud) { try { await rpc('pet_leave', { p_pet: q.id }) } catch (_) { g.disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } cloud = cloud.filter(x => x.id !== q.id); put('pet.cloud', cloud) } else P.pets = P.pets.filter(p => p.id !== q.id); P.garden.push({ kind: q.st.kind, name: q.st.name, flowers: q.st.flowers, wear: q.st.wear, born: q.st.born, with: q.mate ? q.mate.nick : '' }); P.cur = null; coins(200, 1); log('garden'); sig = {}; if (cur()) { draw(); garden() } else { close(); start() } };
  }

  // ---------- настройки ----------
  function settings() {
    const c = cur(), W = Monet.plug('PetWidget'), row = (d, i, t, sub, tail) => `<button class="row" ${d}>${ic(i)}<span>${t}${sub ? `<small>${sub}</small>` : ''}</span>${tail || ''}</button>`;
    const s = sheet(T('Настройки'), `<div class="scr">${W ? row('data-a="widget"', 'widget', T('Виджет на экран телефона'), T('Питомец и рисунки видны, не открывая игру')) : ''}${row(`data-a="sound" role="switch" aria-checked="${P.sound}"`, 'play', T('Звук'), '', '<i class="sw"></i>')}${native ? row(`data-a="rem" role="switch" aria-checked="${!!P.remind}"`, 'heart', T('Напоминать вечером'), T('Не чаще раза в день и только если питомец ждёт'), '<i class="sw"></i>') : ''}${row('data-a="nick"', 'draw', T('Твоё имя'), esc(P.nick))}${row('data-a="lang"', 'globe', T('Язык'), I18N.LANGS[I18N.lang])}${row('data-a="move"', 'share', T('Перенести на другой телефон'))}${ios && !native && c && c.cloud ? row('data-a="home"', 'widget', T('Поставить на экран «Домой»')) : ''}${row('data-a="fb"', 'heart', T('Написать разработчику'))}${Monet.canBuy() ? row('data-a="rest"', 'shop', T('Вернуть покупки')) : ''}${c && c.cloud ? row('data-a="leave"', 'back', c.mate ? T('Перестать растить с {name}', { name: esc(c.mate.nick) }) : T('Отменить приглашение')) : ''}${row('data-a="priv"', 'lock', T('Политика конфиденциальности'))}${row('data-a="del"', 'trash', T('Удалить мои данные'))}</div>`);
    const A = {
      widget: () => { log('widget'); W.pin().then(r => { if (r && r.ok === false) toast(T('Зажми пустое место на экране телефона и выбери «Виджеты»')) }).catch(() => {}) }, sound: () => { P.sound = !P.sound; save(); settings() }, rem: () => { P.remind = P.remind ? 0 : 19; save(); notifyPlan(1); settings() }, nick: () => askNick(T('Твоё имя'), close), lang: langs, move, home: homeTip, fb: () => { close(); KubikiFB.open(BRAND) },
      rest: async () => { const ids = await Monet.restore(); Monet.PRODUCTS.filter(p => p.kind === 'set' && ids.includes(p.id)).forEach(grant); toast(T('Готово!')) }, leave, priv: () => open(SITE + 'privacy.html', '_blank'), del
    }; s.querySelectorAll('[data-a]').forEach(b => b.onclick = () => A[b.dataset.a]());
  }
  function langs() { const s = sheet(T('Язык'), `<div class="scr"><div class="two">${Object.keys(I18N.LANGS).sort((a, b) => (b === I18N.lang) - (a === I18N.lang)).map(k => `<button class="btn ${k === I18N.lang ? 'go' : ''}" lang="${k}" data-l="${k}">${I18N.LANGS[k]}</button>`).join('')}</div></div>`); s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => I18N.set(b.dataset.l)) }
  async function move() {
    let code = '…'; const s = sheet(T('Перенести на другой телефон'), `<p>${T('Введи этот код на новом телефоне. Питомцы, лепестки и наряды переедут туда, а здесь исчезнут.')}</p><div class="code">…</div><p>${T('Или введи код со старого телефона:')}</p><input class="inp" maxlength="10" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em"><button class="btn go">${T('Перенести сюда')}</button>`);
    rpc('pet_save', { p_data: P }).then(() => rpc('pet_code')).then(c => { code = c; $('.code', s).textContent = c }).catch(() => { $('.code', s).textContent = '—' }); $('.btn', s).onclick = async e => { const v = $('input', s).value.trim(); if (v.length < 10) return; e.currentTarget.disabled = true; if (await restore(v)) { location.href = location.pathname } else { $('.btn', s).disabled = false; toast(T('Код не подошёл')) } };
  }
  async function restore(code) { try { const d = await rpc('pet_restore', { p_code: code }); if (!d) return false; P = Object.assign(fresh(), d); put(KEY, P); cloud = []; put('pet.cloud', cloud); queue = []; put('pet.queue', queue); return true } catch (_) { return false } }
  function leave() {
    const c = cur(), s = sheet(c.mate ? T('Перестать растить вместе?') : T('Отменить приглашение?'), `<p>${c.mate ? T('У тебя останется копия {name}, у второго хозяина — своя. Рисунки и приветы больше приходить не будут.', { name: esc(c.st.name) }) : T('Ссылка перестанет работать, а {name} останется с тобой.', { name: esc(c.st.name) })}</p><button class="btn go" data-l="0">${T('Да')}</button>${c.mate ? `<button class="btn bad" data-l="1">${T('Уйти и пожаловаться на рисунки')}</button>` : ''}`);
    s.querySelectorAll('[data-l]').forEach(b => b.onclick = async () => { b.disabled = true; try { await rpc('pet_leave', { p_pet: c.id, p_report: b.dataset.l === '1' }) } catch (_) { b.disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } const st = Object.assign({}, c.st, { duo: false, a: c.me ? c.st.b : c.st.a, b: [], best: Object.fromEntries(Object.entries(c.st.best).filter(e => e[0].endsWith(c.me)).map(e => [e[0].slice(0, -1) + '0', e[1]])) }); delete st.last; const id = 'l' + now(); P.pets.push({ id, st, notes: [] }); P.claim[id] = P.claim[c.id]; P.cur = id; cloud = cloud.filter(x => x.id !== c.id); put('pet.cloud', cloud); save(); sig = {}; close(); draw() });
  }
  function del() { const s = sheet(T('Удалить мои данные'), `<p>${T('Питомцы, лепестки, наряды и рисунки удалятся с сервера и с этого телефона. Вернуть их будет нельзя.')}</p><button class="btn bad">${T('Удалить навсегда')}</button>`); $('.btn', s).onclick = async e => { e.currentTarget.disabled = true; try { await rpc('pet_forget') } catch (x) { if (x.code !== 'PGRST202') { $('.btn', s).disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } } clearTimeout(saveT);['pet.v1', 'pet.cloud', 'pet.queue'].forEach(k => localStorage.removeItem(k)); location.href = location.pathname } }

  // ---------- первое семечко ----------
  let starting = null;
  function start(more) {
    if (starting) return; let kind = P.kinds[P.garden.length % P.kinds.length] || 'mint', taps = 0; const w = starting = el(`<div class="start"><h1>${T('Выбери семечко')}</h1><p>${T('Из него вырастет твой питомец')}</p><div class="mid"><div class="seeds"></div></div><div class="box"><button class="btn go">${T('Посадить')}</button>${more ? `<button class="link" data-x>${T('Закрыть')}</button>` : `<button class="link" data-j>${T('Меня пригласили')}</button>`}</div></div>`); app.append(w);
    const S = $('.seeds', w), fill = () => { S.innerHTML = P.kinds.map(k => `<button data-k="${k}" aria-pressed="${k === kind}">${Art.seed(k, k === kind ? 1 : 0)}</button>`).join(''); S.querySelectorAll('button').forEach(b => b.onclick = () => { kind = b.dataset.k; Sfx('pop', P.kinds.indexOf(kind)); fill() }) }; fill();
    const x = $('[data-x]', w); if (x) x.onclick = () => { w.remove(); starting = null }; const j = $('[data-j]', w); if (j) j.onclick = () => { const m = el(`<div class="start"><h1>${T('Код приглашения')}</h1><p>${T('Он есть в ссылке, которую тебе прислали')}</p><div class="mid"><div class="box"><input class="inp" maxlength="8" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em;font-size:24px"></div></div><div class="box"><button class="btn go">${T('Дальше')}</button><button class="link">${T('Назад')}</button></div></div>`); app.append(m); $('.link', m).onclick = () => m.remove(); $('.btn', m).onclick = () => { const v = $('input', m).value.trim(); if (v.length >= 8) { m.remove(); w.remove(); starting = null; joinScreen(v) } } };
    $('.btn', w).onclick = () => {
      w.innerHTML = `<h1>${T('Постучи по семечку')}</h1><p>${T('Кто-то хочет наружу')}</p><div class="mid"><button class="big" aria-label="${T('Постучи по семечку')}">${Art.seed(kind, 0)}</button></div><div class="box" style="min-height:62px"></div>`; const b = $('.big', w);
      b.onclick = () => { taps++; Sfx('crack'); buzz(15); if (taps < 4) { b.innerHTML = Art.seed(kind, taps); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return } b.onclick = null; b.innerHTML = Art.pet({ kind, stage: 0, mood: 'joy', l: 0, r: 0 }); b.classList.add('hatched'); Sfx('bloom'); setTimeout(() => Sfx('chirp'), 500); buzz([30, 40, 30]);
        const def = PETNAME; w.firstChild.textContent = T('Привет! Как меня зовут?'); w.children[1].textContent = T('Имя можно поменять потом'); $('.box', w).innerHTML = `<input class="inp" maxlength="14" value="${def}" style="text-align:center"><button class="btn go">${T('Вот твоё имя!')}</button>`; $('.btn', w).onclick = () => { const n = $('input', w).value.trim() || def, id = 'l' + now(); P.pets.push({ id, st: Core.create(kind, n, now(), tz()), notes: [] }); P.cur = id; P.seen['g' + id] = 0; save(); log('hatch'); w.remove(); starting = null; sig = {}; draw(); confetti(); face('joy', 1800); setTimeout(() => say(T('Погладь меня пальцем!'), 7000), 700) } };
    };
  }

  // ---------- пальцем по питомцу: гладим, моем, глаза следят ----------
  let stroke = 0, lastP = null, patT = 0;
  scene.addEventListener('pointerdown', e => { lastP = [e.clientX, e.clientY]; stroke = 0; if (washing) return; const r = petbox.getBoundingClientRect(); if (inPet(e, r)) { const c = cur(); if (c.st.sleep) { say(T('Тсс, я сплю…')); return } Sfx('chirp'); anim(Math.random() < .5 ? 'hop' : 'wig'); hearts(1); pat() } });
  const inPet = (e, r) => e.clientX > r.left + r.width * .12 && e.clientX < r.right - r.width * .12 && e.clientY > r.top + r.height * .3 && e.clientY < r.bottom;
  scene.addEventListener('pointermove', e => {
    const r = petbox.getBoundingClientRect(), ey = petbox.querySelector('.eyes'); if (ey) { const dx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 140)), dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height * .6) / 160)); ey.style.transform = `translate(${dx * 7}px,${dy * 6}px)` }
    if (!lastP || !e.buttons && e.pointerType === 'mouse') return; const d = Math.hypot(e.clientX - lastP[0], e.clientY - lastP[1]); lastP = [e.clientX, e.clientY]; const a = app.getBoundingClientRect();
    if (washing) { washing.sp.style.left = e.clientX - a.left + 'px'; washing.sp.style.top = e.clientY - a.top + 'px'; if (inPet(e, r)) { washing.acc = (washing.acc || 0) + d; if (washing.acc > 46) { washing.acc = 0; washAdd(4, e.clientX - a.left, e.clientY - a.top) } } return }
    if (inPet(e, r) && !cur().st.sleep) { stroke += d; if (stroke > 170) { stroke = 0; fxAt(`<span style="color:#ff5f86">${ic('heart')}</span>`, e.clientX - a.left - 12, e.clientY - a.top - 30, 'up'); if (faceNow !== 'joy') face('joy', 1200); pat() } }
  });
  addEventListener('pointerup', () => { lastP = null }); addEventListener('pointercancel', () => { lastP = null });
  function pat() { const t = now(); if (t - patT < 15000) return; patT = t; doAct('pat'); if (P.tut < 1) { P.tut = 1; save(); setTimeout(() => say(T('Как приятно! А теперь бы перекусить…'), 6000), 1500) } checkGrow() }

  // ---------- кнопки ----------
  care.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (washing && i !== 1) { washing.sp.remove(); washing.foam.forEach(f => f.remove()); washing = null; hush() } [feed, wash, play, sleep][i]() };
  app.addEventListener('click', e => { const b = e.target.closest('.sb'); if (b) ({ wish: wishSheet, garden, mail, shop: () => shop() })[b.dataset.a](); });
  $('.who').onclick = pets; $('.coins').onclick = petals; $('.set').onclick = settings;
  let idle = 0; setInterval(() => { const c = cur(); if (!c || document.hidden) return; draw(); checkGrow(); if (!sheetE && !starting && !washing && sayE.hidden && ++idle % 3 === 0) { const n = Core.need(c.st); if (c.st.sleep) return; if (n) say({ food: T('Хочу кушать!'), clean: T('Меня бы помыть…'), rest: T('Глазки слипаются…'), joy: T('Поиграем?') }[n]) } }, 9000);

  // ---------- виджет и напоминания (Android) ----------
  let wSig = '', wT = 0;
  function widgetPush(c) {
    const W = Monet.plug('PetWidget'); if (!W) return; const o = petOpt(c), sg = JSON.stringify([o.kind, o.stage, o.wear, o.l, o.r, c.id, c.st.name, c.st.sleep, Math.round(c.st.food / 10), c.mate && c.mate.nick, (c.notes[0] || {}).id]); if (sg === wSig) return; wSig = sg; clearTimeout(wT);
    wT = setTimeout(async () => { try { // три состояния листьев × настроения: виджет сам выберет нужную картинку
      const pics = {}; for (const [k, v] of [['happy', { mood: 'happy' }], ['hungry', { mood: 'hungry' }], ['sad', { mood: 'sad', dirty: .6 }], ['sleep', { mood: 'sleep' }]]) for (const lv of ['00', '10', '01', '11']) { const i = await Games.img(Art.pet(petOpt(c, Object.assign({ dirty: 0 }, v, { l: +lv[0], r: +lv[1] }))).replace(/<ellipse class="shadow"[^>]*>/, '')); const cv = document.createElement('canvas'); cv.width = cv.height = 320; cv.getContext('2d').drawImage(i, 0, 0, 320, 320); pics[k + lv] = cv.toDataURL('image/png').split(',')[1] }
      const nd = (c.notes || []).find(n => n.kind === 'draw' && (n.slot !== c.me || !c.mate));
      await W.save({ pics, info: JSON.stringify({ name: c.st.name, me: c.me, token: c.cloud ? c.token : '', state: c.st, nick: c.mate ? c.mate.nick : '', draw: nd ? { id: nd.id, body: nd.body } : null, touch: null, seen: (c.notes[0] || {}).id || 0, pal: PAL,
        txt: { hungry: T('Хочу кушать!'), dirty: T('Меня бы помыть…'), tired: T('Глазки слипаются…'), bored: T('Поиграем?'), sleep: T('Спокойной ночи…'), ok: T('Всё хорошо!'), wait: T('ждём сегодня'), drew: T('{name}: новый рисунок!'), acts: Object.fromEntries(Object.keys(ACTS).map(k => [k, T(ACTS[k])])), touch: TOUCH.map(t => t[0] + ' ' + T(t[1])) } }) }) } catch (_) {} }, 900);
  }
  let planT = 0;
  function notifyPlan(ask) { // одно тихое напоминание вечером, только если сегодня ещё не ухаживали
    const N = Monet.plug('LocalNotifications'); if (!N) return; clearTimeout(planT); planT = setTimeout(async () => { try {
      const p = await N.checkPermissions(); if (p.display !== 'granted') { if (!ask && (P.tut < 1 || P.asked)) return; P.asked = 1; save(); if ((await N.requestPermissions()).display !== 'granted') return }
      await N.cancel({ notifications: [1, 2, 3].map(id => ({ id })) }); if (!P.remind) return; const c = cur(), mine = Core.leaves(Core.settle(c.st, now()))[c.me], list = []; for (let i = 0; i < 3; i++) { const d = new Date(); d.setDate(d.getDate() + i); d.setHours(P.remind, 0, 0, 0); if (d <= new Date() || (i === 0 && mine)) continue; list.push({ id: i + 1, title: c.st.name + ' 🌱', body: c.mate ? T('Твой лист ещё не горит. Заглянешь?') : T('Скучаю без тебя. Заглянешь?'), schedule: { at: d }, smallIcon: 'ic_stat_leaf' }) } if (list.length) await N.schedule({ notifications: list }) } catch (_) {} }, 1500);
  }
  const A = Monet.plug('App'); if (A) { A.addListener('backButton', () => { const g = $('.game .rnd'); if (g) g.click(); else if (sheetE) close(); else A.exitApp() }); A.addListener('appUrlOpen', d => { const m = /j\/([A-Za-z0-9]{8})|[?&]j=([A-Za-z0-9]{8})/.exec(d.url || ''); if (m) joinScreen(m[1] || m[2]) }) }
  addEventListener('visibilitychange', () => { if (!document.hidden) { if (cur()) draw(); sync() } else if (cur()) put(KEY, P) }); addEventListener('resize', () => { if (cur()) place() });

  // ---------- запуск ----------
  (async function boot() {
    if (Q.get('r') && !P.pets.length && !cloud.length) await restore(Q.get('r')); // открыли значок с экрана «Домой»
    if (Q.get('j')) { if (cur()) draw(); joinScreen(Q.get('j')) } else if (!cur()) { sync(1).then(() => { if (cloud.length && starting) { starting.remove(); starting = null; draw() } }); start() } else {
      const c = cur(), s = Core.settle(c.st, now()); if (s.sleep && s.rest >= 100 && part() !== 'night') { setState(c.id, s); doAct('wake'); say(T('Доброе утро!')) } else draw(); checkGrow(); checkBloom(); }
    Monet.init(); log('open'); sync(1); setInterval(() => { if (!document.hidden && cur()) log('ping') }, 60000);
    if (!P.pets.length && !P.t) rpc('pet_load').then(d => { if (d && d.v && !P.pets.length && !cur()) { P = Object.assign(fresh(), d); put(KEY, P); if (cur() && starting) { starting.remove(); starting = null; draw() } } }).catch(() => {});
  })();
  window.__pet = { get P() { return P }, get cloud() { return cloud }, cur, draw, sync, doAct, setState, shop, play, mail, garden, runGame, petals, invite, drawSheet, start, settings, close, strokes };
})();
