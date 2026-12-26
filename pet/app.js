// Petwo: экран игры. Правила — core.js, графика — art.js, мини-игры — games.js, реклама и покупки — monet.js.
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
  const KEY = 'pet.v2';
  const fresh = () => ({ v: 1, nick: '', coins: 80, coats: ['cat-ginger', 'dog-golden', 'giraffe-classic'], rooms: ['cozy'], pets: [], garden: [], cur: null, claim: {}, wish: null, ads: { d: '', n: 0 }, gift: '', seen: {}, sound: true, remind: 19, tut: 0, inv: 0, t: 0 });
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
      const sc = [523, 587, 659, 784, 880, 1047, 1175, 1319]; if (n === 'chirp' && (i || ((cur() || {}).st || {}).kind) === 'dog') n = 'woof'; // у собаки свой голос
      if (n === 'pop') tone(sc[i || 0], 0, .14, 'triangle', .1); else if (n === 'chirp') { const b = 620 + Math.random() * 160; tone(b, 0, .1, 'sine', .11, b * 1.5); tone(b * 1.3, .1, .13, 'sine', .1, b * 1.1) }
      else if (n === 'woof') { const b = 1 + Math.random() * .12; [0, .17].forEach((t, k) => { const q = b * (1 + k * .08); tone(330 * q, t, .1, 'triangle', .15, 175 * q); tone(205 * q, t + .008, .12, 'sine', .13, 105 * q) }) }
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
    const n = (c.notes || []).filter(x => x.slot !== c.me), last = P.seen[c.id] || 0, fresh_ = n.filter(x => x.id > last); if (fresh_.length) { P.seen[c.id] = n[0].id; save(); const f = fresh_[0]; if (f.kind === 'touch') { const t = TOUCH[f.body] || TOUCH[0]; say(`${esc(mate.nick)}: ${ic(t[0])} ${T(t[1])}`, 6000); fly(t[0], 7); face('kiss', 1800); Sfx('chirp') } else { say(T('{name}: новый рисунок!', { name: esc(mate.nick) }), 6000); Sfx('coin') } buzz(30); return }
    const l = c.state.last, ol = o && o.state.last; if (l && l.slot !== c.me && (!ol || l.at > ol.at) && now() - l.at < 60000) { const w = ACTS[l.kind]; if (w) { say(`${esc(mate.nick)}: ${T(w)} 💚`, 4500); anim('hop'); hearts(3); if (live() && !washing && !c.state.sleep) { if (l.kind === 'feed') { stage.feed({}) } else if (l.kind === 'play') stage.play({}); else if (l.kind === 'wash') stage.wash({}); else stage.happy() } } }
  }

  // ---------- главный экран ----------
  app.innerHTML = `<div class="scene"><div class="pan"><div class="rm"></div><div class="life back"></div><div class="life front"></div></div><div class="petbox"></div><div class="dark"></div></div>
<div class="top"><button class="pill who"></button><div class="grow"></div><button class="pill coins"></button><button class="rnd set" aria-label="${T('Настройки')}">${ic('gear')}</button></div>
<div class="duo"></div><div class="say" hidden></div><div class="side l"></div><div class="side r"></div><div class="care"></div>`;
  const scene = $('.scene'), pan = $('.pan'), petbox = $('.petbox'), sayE = $('.say'), care = $('.care');
  // живой зверь (actor.js) — для тех, у кого есть новые кадры; остальные пока показываются прежними картинками
  let lost = false, sayHalf = 0; const stage = new Actor(pan, $('.life.front'), {
    ready() { place() }, fail() { lost = true; sig.pet = 0; if (cur()) draw() }, sound: n => { if (!document.hidden) Sfx(n) }, hi() { hearts(2) }, cam(v) { pan.style.transform = v ? `translate3d(${-v.toFixed(2)}px,0,0)` : '' },
    move(x, top) { if (lift || sayE.hidden) return void (stage.at = [x, top]); stage.at = [x, top]; sayAt() },
    z(on, x, y) { document.querySelectorAll('.zzz').forEach(z => z.remove()); if (on) [0, 1.2, 2.4].forEach((d, i) => pan.append(el(`<div class="zzz soft" style="left:${x + i * 5}px;top:${y - 14}px;--s:${.7 + i * .2};animation-delay:${d}s"></div>`))) }
  });
  const acts = c => { const s = (c || cur() || {}).st; return !!s && !lost && Actor.has(s.kind, Art.coatOf(s.kind, s.wear.coat)) }, live = () => stage.live && acts();
  const sayAt = () => { const [x, top] = stage.at || [0, 0], W = app.clientWidth, h = sayHalf + 10, l = Math.max(h, Math.min(W - h, x)); sayE.style.left = l + 'px'; sayE.style.top = top - 13 + 'px'; sayE.style.setProperty('--tx', Math.max(-sayHalf + 24, Math.min(sayHalf - 24, x - l)) + 'px') };
  let pend = null; const pay = () => { if (pend) pend() }, owe = f => { pay(); const p = () => { if (pend === p) { pend = null; f() } }; pend = p; setTimeout(p, 9000); return p }; // забота засчитается, даже если сценку прервали или игру закрыли
  let sig = {}, faceNow = null, faceT = 0, washing = null, clean = 0, lift = 0;
  const part = () => { const h = new Date().getHours(); return h < 6 || h >= 21 ? 'night' : h >= 18 ? 'dusk' : 'day' };
  const set = (k, v, f) => { if (sig[k] !== v) { sig[k] = v; f() } };

  function strokes(list, x, y, s) { // рисунок из линий внутри квадрата
    const k = s / 256; return `<g transform="translate(${x} ${y}) scale(${k.toFixed(4)})" fill="none" stroke-linecap="round" stroke-linejoin="round">` + list.map(l => { let d = ''; for (let i = 2; i < l.length; i += 2) d += (i > 2 ? 'L' : 'M') + l[i] + ' ' + l[i + 1]; if (l.length === 4) d += 'l.1 0'; return `<path d="${d}" stroke="${PAL[l[0]] || PAL[0]}" stroke-width="${l[1]}"/>` }).join('') + '</g>';
  }
  const PAL = ['#2b2140', '#ff4f64', '#ff9d2e', '#ffd21f', '#35b56a', '#2f9bff', '#9a6bff', '#ff8fc0'];
  function frame(c) { // рамка на стене: последний рисунок второго (или свой, если питомец один)
    const R = Art.ROOMS[c.st.room] || Art.ROOMS.cozy, [x0, y, s] = R.note, vis = Math.min(400, app.clientWidth / Math.max(app.clientWidth / 400, app.clientHeight / 700)), x = Math.round(Math.min(Math.max(x0, 200 - vis / 2 + 15), 200 + vis / 2 - (app.clientHeight < 720 && !R.sign ? 88 : 15) - s)), n = (c.notes || []).filter(q => q.kind === 'draw'), d = n.find(q => q.slot !== c.me) || n[0]; if (!d) return '';
    return (R.sign ? `<svg x="${x + s / 2 - 13}" y="${y + s}" width="26" height="${494 - y - s}" viewBox="200 0 60 200" preserveAspectRatio="none"><image href="props/frame.webp" width="260" height="200"/></svg>` : `<path d="M${x + s * .3} ${y - 6}L${x + s / 2} ${y - 24}L${x + s * .7} ${y - 6}" stroke="#ffffffaa" stroke-width="3" fill="none"/>`) +
      `<g class="note"><svg x="${x - s * .16}" y="${y - s * .16}" width="${s * 1.32}" height="${s * 1.32}" viewBox="0 0 200 200"><image href="props/frame.webp" width="260" height="200"/></svg>${strokes(d.body, x + 3, y + 3, s - 6)}</g>`;
  }
  function petOpt(c, extra) {
    const s = c.st, [l, r] = Core.leaves(s); return Object.assign({ kind: s.kind, coat: s.wear.coat, stage: Core.stage(s), mood: Core.mood(s), l, r, dirty: Math.max(0, 1 - s.clean / 45) }, extra);
  }
  let joining = false;
  // смена клипа без мигания: новый кадр показываем, когда он загрузился
  let petReq = 0;
  function showPet(o) { const n = ++petReq, d = el(Art.pet(o)), i = $('img', d), put = () => { if (n === petReq) { petbox.textContent = ''; petbox.append(d) } }; if (!petbox.firstChild) return put(); (i.decode ? i.decode() : Promise.resolve()).then(put, put) }
  function draw() {
    const c = cur(); if (!c) return joining ? null : start(); const s = c.st = Core.settle(c.st, now()); const st = Core.stage(s), t = part(), L = Core.leaves(s);
    const nt = frame(c), tt = s.sleep ? 'night' : t; if (R0 !== s.room + tt) { R0 = s.room + tt; life() } set('room', s.room + tt + nt, () => { // спит — в комнате плавно темнеет и горит лампа
      const R = $('.rm'), old = [...R.children], soft = old.length && R.dataset.r === s.room, l = el(`<div class="rl">${Art.room(s.room, tt).replace(/<\/svg>$/, nt + '</svg>')}${s.room === 'cozy' && tt === 'day' ? '<i class="sunp"></i>' : ''}</div>`), g = $('.note', l), n = R._n = (R._n || 0) + 1; R.dataset.r = s.room; if (g) { g.style.cursor = 'pointer'; g.addEventListener('click', () => mail()) }
      const go = () => { if (n !== R._n) return; R.append(l); if (!soft) return old.forEach(x => x.remove()); l.style.opacity = 0; void l.offsetWidth; l.style.transition = 'opacity 2.2s ease-in-out'; l.style.opacity = 1; setTimeout(() => old.forEach(x => x.remove()), 2300) }; if (!old.length) return go(); const im = new Image(); im.src = Art.roomSrc(s.room, tt); (im.decode ? im.decode() : Promise.resolve()).then(go, go) });
    const o = petOpt(c, faceNow ? { mood: faceNow } : {}); if (washing) o.dirty *= 1 - washing.v / 100; else if (now() < clean) o.dirty = 0; /* домыли, а забота засчитается через миг: грязь не возвращается */ const alive = acts(c); app.classList.toggle('alive', alive);
    if (alive) { set('pet', 'live', () => { petReq++; petbox.textContent = '' }); stage.show(o.kind + '-' + Art.coatOf(o.kind, o.coat), c.id); const m = Core.mood(s), R1 = Art.ROOMS[s.room] || Art.ROOMS.cozy; stage.set({ sleep: s.sleep, sad: m === 'hungry' || m === 'sad', tired: s.rest < 35, night: tt === 'night', dusk: tt === 'dusk', dirty: Math.max(0, o.dirty), room: s.room, tuft: R1.tuft, tuftN: R1.tuftN, blade: R1.blade || 'wool', light: R1.light, bug: tt === 'night' && R1.bug === 'fly' ? '' : R1.bug }) }
    else { if (stage.key) { stage.off(); pan.style.transform = '' } set('pet', JSON.stringify([o.kind, o.coat, o.stage, o.mood, o.l, o.r, Math.round(o.dirty * 5)]), () => showPet(o)) }
    scene.classList.toggle('asleep', s.sleep); scene.classList.toggle('night', tt === 'night'); scene.classList.toggle('dusk', tt === 'dusk'); set('zz', s.sleep + '' + alive, () => { if (alive) return; document.querySelectorAll('.zzz').forEach(z => z.remove()); if (s.sleep) [0, .9, 1.8].forEach((d, i) => { const z = el(`<div class="zzz" style="left:${56 + i * 5}%;top:${46 - i * 3}%;animation-delay:${d}s">z</div>`); scene.append(z) }) });
    place();
    set('who', [s.name, s.kind, s.wear.coat, st, s.xp, all().length, alive && L].join(), () => { $('.who').innerHTML = `<span class="face">${Art.face(s.kind, s.wear.coat)}</span><span><b>${esc(s.name)}${alive ? Art.pair(L[0], L[1]) : ''}</b><span class="bar"><i style="width:${Core.progress(s) * 100}%"></i></span></span>`; $('.who').setAttribute('aria-label', T('Мои питомцы')) });
    set('coins', P.coins, () => { $('.coins').innerHTML = `${ic('coin')}<b>${P.coins}</b><span class="pl">${ic('plus')}</span>`; $('.coins').setAttribute('aria-label', T('Монеты')) });
    const own = (i, name, sub, on) => `<div class="own ${on ? 'on' : ''}">${Art.half(on, i)}<span>${name}<small>${sub}</small></span></div>`;
    const mine = L[c.me], done = T('половинка горит'), wait = T('ждём сегодня');
    let h; if (c.mate) { const a = own(0, T('Ты'), mine ? done : wait, mine), b = own(1, esc(c.mate.nick), c.mate.ago < 40 ? T('сейчас здесь') : L[1 - c.me] ? done : wait, L[1 - c.me]); h = c.me ? [b, a] : [a, b] } else { const n = new Set(s.a).size; h = [own(0, T('Забота'), L[0] ? done : T('сделай любое дело'), L[0]).replace('own ', 'own '), `<button class="own inv">${ic('plus')}<span>${c.cloud ? T('Ждём второго') : T('Позвать второго')}</span></button>`]; void n }
    set('duo', h.join() + s.flowers, () => { $('.duo').innerHTML = h[0] + `<button class="flw" aria-label="${T('Сердца')}">${ic('heart')}${s.flowers}</button>` + h[1]; const b = $('.duo .inv'); if (b) b.onclick = invite; $('.flw').onclick = flowersInfo });
    const btn = [['feed', 'food', '#dd8a4a', T('Еда')], ['wash', 'clean', '#5aa6bd', T('Мытьё')], ['play', 'joy', '#dc6f66', T('Игра')], [s.sleep ? 'sun' : 'sleep', 'rest', '#8c7cba', s.sleep ? T('Будить') : T('Сон')]];
    set('care', btn.map(b => b[0] + Math.round(s[b[1]])).join() + (washing ? washing.v : ''), () => { care.innerHTML = btn.map((b, i) => { const v = Math.round(washing && i === 1 ? washing.v : s[b[1]]); return `<button class="${v < 25 && !s.sleep ? 'low' : ''} ${washing && i === 1 ? 'act' : ''}" data-i="${i}" aria-label="${b[3]} ${v}%"><span class="ring" style="--c:${b[2]};--v:${v}"><span>${ic(b[0])}</span></span>${b[3]}</button>` }).join('') });
    const w = wishes(), wl = w.list.filter(x => !w.done[x]).length, draws = c.mate ? (c.notes || []).filter(n => n.slot !== c.me && n.kind === 'draw' && n.id > (P.seen['v' + c.id] || 0)).length : 0;
    set('side', [wl, draws, native, Core.ready(s)].join(), () => {
      $('.side.l').innerHTML = `<button class="sb" data-a="wish" aria-label="${T('Желания дня')}">${ic('gold')}${wl ? `<span class="dot gd">${wl}</span>` : ''}</button><button class="sb" data-a="garden" aria-label="${T('Сад')}">${ic('album')}${Core.ready(s) ? '<span class="dot">!</span>' : ''}</button>`;
      $('.side.r').innerHTML = `<button class="sb" data-a="mail" aria-label="${T('Рисунки и приветы')}">${ic('draw')}${draws ? `<span class="dot">${draws}</span>` : ''}</button><button class="sb" data-a="shop" aria-label="${T('Магазин')}">${ic('shop')}</button>` });
    widgetPush(c);
  }
  let R0 = '', lifeK = 0, wide = 0; // wide — на сколько комната шире экрана с каждой стороны: туда ходит камера
  function life() { // снег, лепестки, огоньки: пересобираем, когда сменились комната, время дня или размер экрана
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const k = Math.max((app.clientWidth + 12) / 400, (app.clientHeight + 12) / 700), c = cur(); if (!c) return; lifeK = k; const t = c.st.sleep ? 'night' : part(); ['back', 'front'].forEach(q => { const o = $('.life.' + q), n = el(`<div class="life ${q}" style="width:${400 * k}px;height:${700 * k}px;margin-left:${-200 * k}px">${Life.html(c.st.room, t === 'night' ? 'night' : 'day', q, k)}</div>`); o.replaceWith(n) });
  }
  const TALL = [.86, .91, .955, 1], HIGH = { cat: 493, dog: 540, giraffe: 740 }, BIG = { dog: 1.1, giraffe: .87 }; // малыш → взрослый, доля взрослого роста; рост взрослого в точках кадра; BIG — жирафёнок в полтора раза выше кошки не нужен, хватит в 1,3; щенок ретривера — в 1,2
  function place() {
    const W = app.clientWidth, H = app.clientHeight, on = acts(), cr = cur(); scene.style.transform = ''; ['.side.l', '.side.r'].forEach(q => $(q).style.bottom = ''); if (!cr) return;
    // зверь ходит по полу комнаты: боковые кнопки выше, чтобы не закрывали пол; в магазине поднимается вся сцена. Масштаб у всех зверей один: жираф и правда выше кошки
    const q = Math.max((W + 12) / 400, (H + 12) / 700), M = Math.max(0, Math.floor((400 * q - 12 - W) / 2)), floor = Math.round(Math.min(H + 6 - 128 * q, care.offsetTop - 26)), big = BIG[cr.st.kind] || 1, high = (HIGH[cr.st.kind] || 493) * big, full = Math.floor(Math.min(W * .511, H * .36, (floor - 168) * 493 / high)), z = TALL[Core.stage(cr.st)], u = full * z * big / 493, tall = full * z * high / 493;
    if (wide !== M || !pan.style.getPropertyValue('--m')) { wide = M; pan.style.setProperty('--m', -M + 'px') } if (R0 && Math.abs(lifeK - q) > .001) life();
    if (lift) scene.style.transform = `translateY(${Math.min(0, H - lift - 22 - floor)}px)`; else { const d = $('.duo'), up = H - (d.offsetTop + d.offsetHeight || 80) - 12; ['.side.l', '.side.r'].forEach(b => { const e = $(b); e.style.bottom = Math.round(Math.max(H - floor + 40, Math.min(up - e.offsetHeight, H - floor + Math.max(full, tall) + 58))) + 'px' }) };
    if (on) { stage.layout(W + 2 * M, H, floor, u, M); if (!stage.live) sayE.style.top = floor - tall - 14 + 'px'; return } // дальше — звери, у которых пока только портрет
    const w = tall / .9; petbox.style.width = petbox.style.height = w + 'px'; petbox.style.bottom = H - floor - w * .05 + 'px'; sayE.style.left = ''; sayE.style.setProperty('--tx', '0px'); sayE.style.top = floor - tall - 14 + (lift ? Math.min(0, H - lift - 22 - floor) : 0) + 'px';
  }
  let sayT = 0; function say(h, ms) { if (washing && ms !== 1) return; sayE.innerHTML = String(h).replace(/\s*(❤️|💚)/g, ' ' + ic('heart')); sayE.hidden = false; clearTimeout(sayT); if (live()) { sayHalf = sayE.offsetWidth / 2; sayAt() } if (ms !== 1) sayT = setTimeout(() => sayE.hidden = true, ms || 3500) }
  const hush = () => { sayE.hidden = true };
  function face(m, ms) { if (acts()) { if (m === 'joy' || m === 'kiss') stage.happy(); return } faceNow = m; clearTimeout(faceT); draw(); faceT = setTimeout(() => { faceNow = null; draw() }, ms) }
  function anim(n) { scene.classList.remove(n); void scene.offsetWidth; scene.classList.add(n); setTimeout(() => scene.classList.remove(n), 520) }
  function fxAt(h, x, y, cls, st) { const f = el(`<div class="fx ${cls}" style="left:${x}px;top:${y}px;${st || ''}">${h}</div>`); app.append(f); setTimeout(() => f.remove(), 1900) }
  const box = () => live() ? stage.rect() : petbox.getBoundingClientRect();
  function mid() { const r = box(), a = app.getBoundingClientRect(); return [r.left - a.left + r.width / 2, r.top - a.top + r.height * .6, r.width] }
  let hT = 0; function hearts(n) { // сердечки всплывают над головой; не чаще раза в полсекунды
    if (now() - hT < 500) return; hT = now(); const al = live(), [mx, my, w] = mid(), h = al && stage.head(), x = al ? h[0] : mx - w * .2, y = al ? h[1] + 2 : my - w * .5, r = al ? stage.tall * .34 : w * .5; for (let i = 0; i < n; i++) setTimeout(() => fxAt(ic('heart'), x + (n < 2 ? .3 : (i + .5) / n - .5 + (Math.random() - .5) * .2) * r * 1.5 - 15, y - Math.random() * 14, 'up hrt', `--s:${(.7 + Math.random() * .45).toFixed(2)};--w:${i % 2 ? -1 : 1}`), i * 170) }
  function fly(n1, n) { const [x, y, w] = mid(); for (let i = 0; i < n; i++) setTimeout(() => fxAt(ic(n1, 'big'), x + (Math.random() - .5) * w * .9 - 16, y, 'up'), i * 110) }
  function confetti() { const [x, y] = mid(), col = ['#e78690', '#f2bd4e', '#69b0d4', '#6fae72', '#b59ad2', '#fff3da']; for (let i = 0; i < 34; i++) { const a = Math.random() * 6.28, r = 90 + Math.random() * 190; fxAt(`<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 22C4 17 3 8 9 3C15 3 20 14 12 22Z" fill="${col[i % 6]}"/></svg>`, x, y, 'burst', `--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 60}px;--r:${Math.random() * 720}deg`) } }
  function toast(t) { document.querySelectorAll('.toast').forEach(x => x.remove()); const d = el(`<div class="toast" role="status">${esc(t)}</div>`); app.append(d); setTimeout(() => d.remove(), 2600) }
  function coins(n, quiet) { P.coins += n; save(); draw(); if (n > 0 && !quiet) { Sfx('coin'); const c = $('.coins').getBoundingClientRect(), a = app.getBoundingClientRect(); fxAt(`<b style="color:#d94876;font-size:20px;text-shadow:0 0 4px #fff,0 0 4px #fff">+${n}</b>`, c.left - a.left + 20, 100, 'up') } }
  function celebrate(title, n) { confetti(); Sfx('bloom'); buzz([20, 40, 40]); anim('hop'); face('joy', 2200); say(title, 5200); if (n) setTimeout(() => coins(n), 500) }

  function checkBloom() { // оба листа горят — раз в день каждому хозяину награда
    const c = cur(); if (!c) return; const L = Core.leaves(c.st), k = c.id; if (!(L[0] && L[1]) || P.claim[k] === c.st.day) return; P.claim[k] = c.st.day; save(); log('bloom');
    setTimeout(() => { celebrate(c.mate ? T('Сердце целое! Вы оба позаботились ❤️') : T('Сердце целое! Полная забота за день ❤️'), Core.BLOOM_COINS); if (!c.mate && !P.inv) { P.inv = 1; save(); setTimeout(() => say(T('А вдвоём веселее. Позови второго хозяина!'), 6000), 5600) } }, 500);
  }
  let lastStage = {};
  function checkGrow() { const c = cur(); if (!c) return; const st = Core.stage(c.st), k = 'g' + c.id; if (P.seen[k] == null) { P.seen[k] = st; save() } else if (st > P.seen[k]) { P.seen[k] = st; save(); setTimeout(() => celebrate(T('{name} становится больше!', { name: esc(c.st.name) }), 40), 1600) } void lastStage }

  // ---------- желания дня: три простых дела, одни и те же у обоих ----------
  const WISH = { 'feed:berry': 'Угости клубникой', 'feed:soup': 'Угости супом', 'feed:pear': 'Угости грушей', 'game:catch': 'Сыграй в «Ягоды»', 'game:hop': 'Сыграй в «Прыжки»', 'game:pairs': 'Сыграй в «Пары»', wash: 'Искупай меня', pat: 'Погладь меня', draw: 'Нарисуй что-нибудь', sleep: 'Уложи меня спать' };
  function wishes() {
    const c = cur(), d = today(), k = d + c.id; if (!P.wish || P.wish.k !== k || !P.wish.list.every(Boolean)) { let h = 7; for (const ch of d + c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const a = ['feed:berry', 'feed:soup', 'feed:pear'], b = ['game:catch', 'game:hop', 'game:pairs'], o = ['draw', 'pat', 'wash', 'sleep']; P.wish = { k, list: [a[h % 3], b[(h >>> 3) % 3], o[(h >>> 6) % 4]], done: {} } } return P.wish;
  }
  function wishDone(k) { const w = wishes(); if (w.list.includes(k) && !w.done[k]) { w.done[k] = 1; save(); setTimeout(() => { toast(T('Желание исполнено: +{n}', { n: 20 })); coins(20) }, 900) } }

  // ---------- листы ----------
  let sheetE = null;
  function sheet(title, body, o) {
    pay(); close(); o = o || {}; const s = el(`<div class="sheet ${o.half ? 'half' : 'dim'}"><div class="bg"></div><div class="card" role="dialog" aria-label="${esc(title)}"><div class="hd"><h2>${title}</h2>${o.extra || ''}<button class="rnd x" aria-label="${T('Закрыть')}">${ic('x')}</button></div>${body}</div></div>`);
    $('.bg', s).onclick = close; $('.x', s).onclick = close; app.append(s); sheetE = s; s.onclose = o.onclose; hush(); if (o.half) { lift = $('.card', s).offsetHeight; app.classList.add('lifted'); ['.duo', '.side.l', '.side.r', '.care'].forEach(q => $(q).style.visibility = 'hidden'); place() } return s;
  }
  function close() { if (!sheetE) return; const s = sheetE; sheetE = null; s.remove(); lift = 0;['.duo', '.side.l', '.side.r', '.care'].forEach(q => $(q).style.visibility = ''); if (s.onclose) s.onclose(); if (cur()) draw() }
  const price = n => n ? `${ic('coin')}${n}` : T('Даром');

  function feed() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…'));
    const s = sheet(T('Чем угостим?'), `<div class="foods">${Object.keys(Art.FOOD).map(f => `<button class="it" data-f="${f}">${Art.snack(f)}<span class="pr">${price(Art.FOOD[f].cost)}</span></button>`).join('')}</div>`, { half: 0 });
    s.classList.remove('dim'); s.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const f = b.dataset.f, F = Art.FOOD[f]; if (P.coins < F.cost) { toast(T('Не хватает монет')); return } if (c.st.food > 97) { close(); say(T('Ух, больше не влезет!')); return }
      const a = b.getBoundingClientRect(), o = app.getBoundingClientRect(); close(); if (F.cost) coins(-F.cost, 1); if (live()) { const p = owe(() => doAct('feed', { food: F.food, joy: F.joy, id: f })); if (!stage.feed({ food: f, bite: p, done() { Sfx('chirp') }, glad() { hearts(3) } })) p(); return } // корм сыплется в миску, зверь сам к ней идёт
      const [x, y, w] = mid(), e = el(`<div class="fx" style="width:64px;left:${a.left - o.left}px;top:${a.top - o.top}px;transition:all .55s cubic-bezier(.3,-.2,.4,1);z-index:30">${Art.snack(f)}</div>`); app.append(e); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.left = x - 32 + 'px'; e.style.top = y - w * .1 + 'px' }));
      setTimeout(() => { e.style.transform = 'scale(.15)'; e.style.opacity = 0; face('eat', 1300); Sfx('munch'); setTimeout(() => e.remove(), 500) }, 560); setTimeout(() => { doAct('feed', { food: F.food, joy: F.joy, id: f }); face('joy', 1100); hearts(4); Sfx('chirp'); anim('hop') }, 1850);
    });
  }
  function wash() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…')); if (washing) { washAdd(34); return }
    if (c.st.clean > 97) return say(T('На мне ни пылинки!')); washing = { v: 0, last: null, sp: el('<div class="sponge"></div>'), foam: [] }; const [x, y] = mid(); washing.sp.style.left = x + 70 + 'px'; washing.sp.style.top = y - 60 + 'px'; scene.append(washing.sp); if (live()) stage.soap(true); say(T('Потри меня губкой!'), 1); draw();
  }
  function washAdd(n, x, y) {
    const w = washing; w.v = Math.min(100, w.v + n); const [cx, cy, s] = mid(); if (x == null) { x = cx + (Math.random() - .5) * s * .5; y = cy + (Math.random() - .3) * s * .3 }
    if (live()) { const a = app.getBoundingClientRect(); for (let i = 0; i < 2; i++) stage.lather(x + a.left, y + a.top) } else if (w.foam.length < 34) { const r = 30 + Math.random() * 34, f = el(`<div class="foam ${Math.random() < .5 ? 'b' : ''}" style="width:${r}px;height:${r}px;left:${x - r / 2 + (Math.random() - .5) * 16}px;top:${y - r / 2 + (Math.random() - .5) * 16}px"></div>`); scene.insertBefore(f, w.sp); w.foam.push(f) } Sfx('splash'); if (live()) stage.rub();
    if (w.v >= 100) { washing = null; clean = now() + 700; w.sp.remove(); hush(); w.foam.forEach((f, i) => { f.style.transition = 'transform .6s ease-in,opacity .6s'; setTimeout(() => { f.style.transform = 'translateY(160px) scale(.5)'; f.style.opacity = 0 }, i * 12); setTimeout(() => f.remove(), 900 + i * 12) }); const al = live(); if (al) stage.wash({ done: () => hearts(4) }); setTimeout(() => { doAct('wash'); face('joy', 1400); if (!al) hearts(4); anim('wig'); Sfx('chirp') }, 420) } else draw();
  }
  function sleep() { const c = cur(); if (c.st.sleep) { doAct('wake'); Sfx('chirp'); anim('hop'); say(T('Доброе утро!')) } else { Sfx('night'); doAct('sleep'); say(T('Спокойной ночи…'), 2500) } }

  const GAMES = [['catch', 'Ягоды', 'Лови еду, не трогай колючки', '#dfe8c8'], ['hop', 'Прыжки', 'Прыгай по облакам всё выше', '#d3e6ea'], ['pairs', 'Пары', 'Открой все одинаковые карточки', '#f3dcd8']];
  function play() {
    const c = cur(); if (c.st.sleep) return say(T('Тсс, я сплю…')); const best = (g, i) => c.st.best[g + i] || 0;
    const s = sheet(T('Во что играем?'), (live() ? `<button class="row" data-ball style="background:#f7dcc8"><i class="ballp"></i><span>${T('Мячик')}<small>${T('Поиграем?')}</small></span></button>` : '') + GAMES.map(g => `<button class="row" data-g="${g[0]}" style="background:${g[3]}">${ic('g' + g[0], 'gi')}<span>${T(g[1])}<small>${T(g[2])}</small><small>${T('Рекорд')}: ${best(g[0], c.me)}${c.mate ? ` · ${esc(c.mate.nick)}: ${best(g[0], 1 - c.me)}` : ''}</small></span></button>`).join(''));
    const bl = $('[data-ball]', s); if (bl) bl.onclick = () => { close(); ball() }; s.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; close(); runGame(g) });
  }
  function ball() { if (!live() || stage.busy()) return; const p = owe(() => doAct('play', { score: 0, id: 'ball' })); if (!stage.play({ done() { p(); hearts(3); Sfx('chirp') } })) p() }
  function runGame(g) {
    pay(); const c = cur(); scene.style.display = 'none'; stage.pause(true); Games.run(g, { pack: live() ? stage.pack : null, pet: Art.src(c.st.kind, c.st.wear.coat), still: Art.still(c.st.kind, c.st.wear.coat), onEnd(score) {
      scene.style.display = ''; stage.pause(false);
      const old = c.st.best[g + c.me] || 0, pay = Math.min(40, Math.round(g === 'hop' ? score / 5 : g === 'pairs' ? score / 2 : score / 1.6)); const joy = Math.min(35, pay); log('game', score);
      doAct('play', { score: joy, id: g }); if (score > old) setKey('best:' + g, score);
      const can = Monet.canReward() && pay > 4 && adsLeft() > 0, s = sheet(score > old && old ? T('Новый рекорд!') : T('Отлично сыграли!'), `<div style="display:grid;justify-items:center;gap:6px"><div style="width:150px;height:150px">${Art.pet(petOpt(cur(), { mood: 'joy', stage: 3, dirty: 0 }))}</div><div style="display:flex;gap:14px;font-weight:900;font-size:26px;align-items:center"><span>${score}</span><span style="display:flex;direction:ltr;align-items:center;color:#c9485c">${ic('coin')}+${pay}</span></div></div><div class="${can ? 'two' : 'one'}">${can ? `<button class="btn sun" data-x2>${ic('tv')} ×2</button>` : ''}<button class="btn go" data-again>${T('Ещё раз')}</button></div>`);
      coins(pay); if (score > old) { confetti(); Sfx('bloom') } $('[data-again]', s).onclick = () => { close(); runGame(g) }; if (can) $('[data-x2]', s).onclick = async e => { e.currentTarget.disabled = true; if (await reward()) coins(pay); close() };
    } });
  }
  const adsLeft = () => { if (P.ads.d !== today()) P.ads = { d: today(), n: 0 }; return 6 - P.ads.n };
  async function reward() { const ok = await Monet.rewarded(); if (ok) { adsLeft(); P.ads.n++; save(); log('ad') } else toast(T('Сейчас рекламы нет, попробуй позже')); return ok }

  // ---------- магазин: всё только для красоты ----------
  let tab = 'coat';
  const TABS = [['coat', 'Окрасы'], ['room', 'Комнаты']];
  function shop(t) {
    if (t) tab = t; let tried = null; const c0 = cur(), was = { coat: Art.coatOf(c0.st.kind, c0.st.wear.coat), room: c0.st.room };
    const paint = (kind, v) => { const q = cur(); setState(q.id, Object.assign({}, q.st, kind === 'room' ? { room: v } : { wear: Object.assign({}, q.st.wear, { coat: v }) })); draw() }, undo = () => { if (tried) { paint(tried[0], was[tried[0]]); tried = null } };
    const s = sheet(T('Магазин'), `<div class="tabs" role="tablist">${TABS.map(x => `<button role="tab" data-t="${x[0]}" aria-selected="${x[0] === tab}">${T(x[1])}</button>`).join('')}</div><div class="scr"></div>`, { half: 1, onclose: undo, extra: `<button class="pill" style="background:#fbe8bd;box-shadow:none" data-c>${ic('coin')}<b>${P.coins}</b></button>` });
    $('[data-c]', s).onclick = () => coinShop(); s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { undo(); tab = b.dataset.t; s.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-selected', x === b)); fill() });
    const box = $('.scr', s);
    function fill() {
      const kind = cur().st.kind, room = tab === 'room', cost = k => room ? Art.ROOMS[k].cost : Art.KINDS[kind].coats[k], list = Object.keys(room ? Art.ROOMS : Art.KINDS[kind].coats).sort((a, b) => cost(a) - cost(b)), id = k => kind + '-' + k, own = k => room ? P.rooms.includes(k) : P.coats.includes(id(k)), on = k => was[tab] === k;
      box.innerHTML = `<div class="grid w3">` + list.map(k => { const t_ = tried && tried[1] === k; return `<button class="it ${on(k) || t_ ? 'on' : ''}" data-k="${k}">${room ? `<img class="still rmt" src="${Art.thumb(k)}" alt="">` : Art.still(kind, k)}<span class="pr">${on(k) ? T('Выбрано') : own(k) ? T('Моё') : t_ ? `<b style="color:var(--leafd)">${T('Купить')}</b> ${cost(k)}` : price(cost(k))}</span></button>` }).join('') + '</div>';
      box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k; if (own(k)) { tried = null; was[tab] = k; paint(tab, k); setKey(tab, k); Sfx('pop', 3); anim('hop'); fill(); return }
        if (tried && tried[1] === k) { if (P.coins < cost(k)) { toast(T('Не хватает монет')); coinShop(); return } (room ? P.rooms : P.coats).push(room ? k : id(k)); coins(-cost(k), 1); tried = null; was[tab] = k; log('item'); setKey(tab, k); confetti(); Sfx('bloom'); face('joy', 1500); $('[data-c] b', s).textContent = P.coins; fill(); return }
        tried = [tab, k]; paint(tab, k); Sfx('pop', 1); fill(); // первое нажатие — примерка, второе — покупка
      });
    }
    fill();
  }
  function grant(p) { if (p.kind === 'coins') coins(p.coins) }
  async function buy(id, then) { const p = Monet.PRODUCTS.find(x => x.id === id); if (await Monet.buy(id)) { grant(p); log('buy'); confetti(); Sfx('bloom'); toast(T('Спасибо! Уже у тебя.')); then && then() } }
  function coinShop() {
    const g = P.gift !== today(), ad = Monet.canReward() && adsLeft() > 0; const s = sheet(T('Монеты'), `<p>${T('На них покупают окрасы, комнаты и вкусности. Играть можно и совсем без покупок.')}</p><div class="scr"><button class="row" data-gift ${g ? '' : 'disabled style="opacity:.6"'}>${ic('gift')}<span>${T('Подарок дня')}<small>${g ? T('Забери прямо сейчас') : T('Приходи завтра')}</small></span><em>${ic('coin')}+25</em></button>` +
      (ad ? `<button class="row" data-ad>${ic('tv')}<span>${T('Посмотреть рекламу')}<small>${T('Осталось сегодня: {n}', { n: adsLeft() })}</small></span><em>${ic('coin')}+40</em></button>` : '') +
      `<button class="row" data-w>${ic('gold')}<span>${T('Желания дня')}<small>${T('Три простых дела')}</small></span><em>${ic('coin')}+60</em></button><button class="row" data-p>${ic('gcatch')}<span>${T('Мини-игры')}<small>${T('Чем лучше результат, тем больше')}</small></span><em>${ic('coin')}+40</em></button>` + (Monet.canBuy() ? Monet.PRODUCTS.filter(p => p.kind === 'coins').map(p => `<button class="row" data-b="${p.id}" style="background:#fbe8bd">${ic('coin')}<span>${p.coins}</span><b class="btn pk" style="min-height:42px;padding:4px 14px">${esc(Monet.price(p))}</b></button>`).join('') : '') + '</div>');
    $('[data-gift]', s).onclick = () => { if (P.gift === today()) return; P.gift = today(); coins(25); coinShop() }; const a = $('[data-ad]', s); if (a) a.onclick = async () => { a.disabled = true; if (await reward()) coins(40); coinShop() }; $('[data-w]', s).onclick = wishSheet; $('[data-p]', s).onclick = play; s.querySelectorAll('[data-b]').forEach(b => b.onclick = () => buy(b.dataset.b));
  }
  function wishSheet() { const w = wishes(), c = cur(); sheet(T('Желания дня'), w.list.map(k => `<div class="row ${w.done[k] ? 'done' : ''}">${k.startsWith('feed:') ? Art.snack(k.slice(5)) : ic({ wash: 'wash', pat: 'heart', draw: 'draw', sleep: 'sleep' }[k] || 'g' + k.slice(5), 'mi')}<span>${T(WISH[k])}</span><em>${w.done[k] ? ic('ok') : ic('coin') + '+20'}</em></div>`).join('') + `<p>${T('Завтра {name} захочет чего-то нового.', { name: esc(c.st.name) })}</p>`) }
  function flowersInfo() { const c = cur(), s = c.st; sheet(T('Сердца: {n}', { n: s.flowers }), `<div style="margin:0 auto">${Art.hh(1, 1, 'big')}</div><p style="text-align:center">${c.mate ? T('Каждая половинка сердца — один хозяин. Когда за день позаботились оба, сердце становится целым.') : T('Первая забота зажигает левую половинку, три разных дела за день — правую. Горят обе — сердце целое.')}</p><p style="text-align:center">${T('Пропустить день не страшно: сердца не сгорают, а {name} никуда не убежит.', { name: esc(s.name) })}</p>`) }

  // ---------- рисунки и приветы ----------
  const ACTS = { feed: 'кормит меня', wash: 'купает меня', play: 'играет со мной', pat: 'гладит меня', sleep: 'укладывает меня спать' };
  const TOUCH = [['hug', 'Обнимаю'], ['kiss', 'Целую'], ['sun', 'Доброе утро'], ['sleep', 'Спокойной ночи'], ['miss', 'Скучаю'], ['strong', 'Ты справишься']];
  function mail() {
    const c = cur(), n = (c.notes || []).filter(x => x.kind === 'draw'), got = n.find(x => x.slot !== c.me); P.seen['v' + c.id] = (c.notes[0] || {}).id || P.seen['v' + c.id] || 0; save();
    const s = sheet(c.mate ? T('Привет для {name}', { name: esc(c.mate.nick) }) : T('Рисунок на стену'), `<div class="scr">${got ? `<div style="position:relative"><svg class="cv" viewBox="0 0 256 256">${strokes(got.body, 0, 0, 256)}</svg></div><p style="text-align:center">${esc(c.mate ? c.mate.nick : '')} · ${new Date(got.at).toLocaleString(I18N.lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>` : ''}${c.mate ? `<div class="touch">${TOUCH.map((t, i) => `<button data-t="${i}">${ic(t[0])}${T(t[1])}</button>`).join('')}</div>` : ''}<button class="btn go" data-d>${ic('draw')}${T('Нарисовать')}</button></div>`);
    $('[data-d]', s).onclick = drawSheet; s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const i = +b.dataset.t; close(); fly(TOUCH[i][0], 5); send('touch', i) });
  }
  async function send(kind, body) {
    const c = cur(); if (!c.cloud) { const l = P.pets.find(p => p.id === c.id); l.notes = [{ id: now(), slot: 0, kind, body, at: now() }]; save(); draw(); return true }
    try { gotView(await rpc('pet_note', { p_pet: c.id, p_kind: kind, p_body: body })); log(kind); draw(); toast(c.mate ? T('Отправлено!') : T('Готово!')); return true } catch (e) { toast(/too_many/.test(e.message) ? T('Слишком много за час, отдохни немного') : T('Нет связи, попробуй ещё раз')); return false }
  }
  function drawSheet() {
    const c = cur(), s = sheet(c.mate ? T('Рисунок для {name}', { name: esc(c.mate.nick) }) : T('Рисунок на стену'), `<canvas class="cv" width="768" height="768"></canvas><div class="pal">${PAL.map((p, i) => `<button style="background:${p}" data-c="${i}" aria-label="${i + 1}" aria-pressed="${i === 1}"></button>`).join('')}</div><div style="display:grid;grid-template-columns:52px 52px 52px 1fr;gap:8px"><button class="btn" data-w aria-label="${T('Толщина')}" style="padding:0"></button><button class="btn" data-u aria-label="${T('Отменить')}" style="padding:0">${ic('undo')}</button><button class="btn" data-x aria-label="${T('Очистить')}" style="padding:0">${ic('bin')}</button><button class="btn go" data-s>${c.mate ? T('Отправить') : T('Повесить')}</button></div>`);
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
    const url = SITE + '?j=' + c.code, text = T('{nick} зовёт тебя растить {name} вместе 🐾', { nick: P.nick, name: c.st.name });
    const s = sheet(T('Позови второго хозяина'), `<p>${T('Отправь ссылку тому, с кем хочешь растить питомца. Она откроется на любом телефоне, даже на iPhone, без установки.')}</p><div class="code">${c.code}</div><button class="btn go" data-s>${ic('share')}${T('Отправить ссылку')}</button><button class="btn" data-c>${T('Скопировать ссылку')}</button>`);
    const copy = async () => { try { await navigator.clipboard.writeText(text + '\n' + url); toast(T('Скопировано')) } catch (_) { toast(url) } }; $('[data-c]', s).onclick = copy;
    $('[data-s]', s).onclick = async () => { const S = Monet.plug('Share'); try { if (S) await S.share({ text, url }); else if (navigator.share) await navigator.share({ text, url }); else await copy() } catch (_) {} };
  }
  async function joinScreen(code) {
    joining = true;
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); let r = null, off = false; const w = el(`<div class="start"><div class="mid"></div></div>`); app.append(w); const bye = () => { joining = false; w.remove(); history.replaceState(null, '', location.pathname); if (!cur()) start() };
    try { r = await rpc('pet_invite', { p_code: code }) } catch (_) { off = true }
    if (!r || r.full || r.mine) { if (r && r.mine) { joining = false; await sync(1); w.remove(); history.replaceState(null, '', location.pathname); const c = cloud.find(c => c.code === code); if (c) P.cur = c.id; return draw() } w.innerHTML = `<h1>${off ? T('Нет связи') : r ? T('У этого питомца уже два хозяина') : T('Приглашение не найдено')}</h1><p>${off ? T('Проверь интернет и открой ссылку ещё раз.') : T('Попроси прислать новую ссылку или вырасти своего.')}</p><div class="mid"><div class="big">${Art.pet({ kind: 'dog' })}</div></div><div class="box"><button class="btn go">${off ? T('Ещё раз') : T('Вырастить своего')}</button></div>`; stand(w, 'garden'); $('.btn', w).onclick = () => off ? location.reload() : bye(); return }
    const st = r.state, name = esc(st.name);
    w.innerHTML = `<h1>${T('{nick} зовёт тебя растить {name} вместе', { nick: esc(r.nick), name })}</h1><p>${T('Одна половинка сердца твоя, другая — {nick}. Когда заботятся оба, сердце целое.', { nick: esc(r.nick) })}</p><div class="mid"><div class="big">${Art.pet({ kind: st.kind, coat: (st.wear || {}).coat, stage: 3, mood: 'joy' })}</div></div><div class="box"><input class="inp" maxlength="16" placeholder="${T('Твоё имя')}" value="${esc(P.nick)}"><button class="btn go">${T('Растить вместе')}</button>${android && !native ? `<a class="link" style="display:grid;place-items:center" href="intent://j/${code}#Intent;scheme=petduo;package=uz.uyzo.petduo;end">${T('Открыть в приложении')}</a>` : ''}</div>`;
    stand(w, st.room, st.kind); const i = $('input', w); $('.btn', w).onclick = async e => { const v = i.value.trim(), b = e.currentTarget; if (!v) return i.focus(); P.nick = v; save(); b.disabled = true; try { const g = await rpc('pet_join', { p_code: code, p_nick: v }); if (g.err) { w.remove(); return joinScreen(code) } joining = false; gotView(g); P.cur = g.id; P.seen['g' + g.id] = Core.stage(g.state); save(); log('join'); w.remove(); history.replaceState(null, '', location.pathname); draw(); sync(); celebrate(T('Привет! Я {name}. Погладь меня!', { name }), 50); if (ios && !navigator.standalone) setTimeout(homeTip, 9000) } catch (_) { b.disabled = false; toast(T('Нет связи, попробуй ещё раз')) } };
  }
  // iPhone стирает данные сайтов, которые долго не открывали; значок на экране «Домой» это решает. Код переезда едет в адресе значка.
  async function homeTip() { let code = null; try { await rpc('pet_save', { p_data: P }); code = await rpc('pet_code') } catch (_) { return } history.replaceState(null, '', location.pathname + '?r=' + code); sheet(T('Поставь {name} на экран «Домой»', { name: esc(cur().st.name) }), `<p>${T('Нажми «Поделиться» внизу браузера, потом «На экран „Домой“». Так питомец не потеряется и откроется в одно касание.')}</p><button class="btn go">${T('Понятно')}</button>`).querySelector('.btn').onclick = close }

  // ---------- питомцы и сад ----------
  function pets() {
    const s = sheet(T('Мои питомцы'), `<div class="scr">${all().map(p => { return `<button class="row" data-p="${p.id}" ${p.id === P.cur ? 'style="outline:3px solid var(--leaf)"' : ''}>${Art.still(p.st.kind, p.st.wear.coat)}<span>${esc(p.st.name)}<small>${p.mate ? T('вместе с {name}', { name: esc(p.mate.nick) }) : T('растёт у тебя')}</small></span><em>${ic('heart')}${p.st.flowers}</em></button>` }).join('')}<div class="two"><button class="btn" data-n>${ic('plus')}${T('Новый питомец')}</button><button class="btn" data-j>${T('У меня есть код')}</button></div><button class="btn" data-r>${ic('tag')}${T('Переименовать')}</button></div>`);
    s.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { P.cur = b.dataset.p; save(); sig = {}; close(); draw() }); $('[data-n]', s).onclick = () => { if (P.pets.length >= 4) return toast(T('Сначала вырасти тех, что есть')); close(); start(1) }; $('[data-j]', s).onclick = enterCode;
    $('[data-r]', s).onclick = () => { const q = sheet(T('Переименовать'), `<input class="inp" maxlength="14" value="${esc(cur().st.name)}"><button class="btn go">${T('Готово')}</button>`); $('.btn', q).onclick = () => { const v = $('input', q).value.trim(); if (v) setKey('name', v); close() } };
  }
  function enterCode() { const s = sheet(T('Код приглашения'), `<input class="inp" maxlength="10" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em"><button class="btn go">${T('Дальше')}</button>`); $('.btn', s).onclick = () => { const v = $('input', s).value.trim(); if (v.length < 8) return; close(); joinScreen(v) } }
  function garden() {
    const c = cur(), rd = Core.ready(c.st), s = sheet(T('Сад'), `<div class="scr"><div class="garden">${P.garden.map(g => `<div>${Art.still(g.kind, (g.wear || {}).coat)}${esc(g.name)}<small>${ic('heart')}${g.flowers}</small></div>`).join('') || `<p style="color:#fff;text-shadow:0 1px 5px #000c;font-weight:800;align-self:center;padding:0 20px">${T('Здесь будут жить твои взрослые питомцы.')}</p>`}</div>` +
      (rd ? `<p>${T('{name} уже взрослый питомец и может поселиться в саду. Тогда можно взять нового питомца.', { name: esc(c.st.name) })}</p><button class="btn go" data-g>${T('Поселить в саду')}</button>` : `<p>${T('Когда {name} вырастет полностью, здесь будет новый дом.', { name: esc(c.st.name) })}</p><div class="bar" style="width:100%;height:12px;margin:0"><i style="width:${Math.min(100, c.st.xp / Core.XP[4] * 100)}%"></i></div>`) + `</div>`);
    const g = $('[data-g]', s); if (g) g.onclick = async () => { const q = cur(); g.disabled = true; if (q.cloud) { try { await rpc('pet_leave', { p_pet: q.id }) } catch (_) { g.disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } cloud = cloud.filter(x => x.id !== q.id); put('pet.cloud', cloud) } else P.pets = P.pets.filter(p => p.id !== q.id); P.garden.push({ kind: q.st.kind, name: q.st.name, flowers: q.st.flowers, wear: q.st.wear, born: q.st.born, with: q.mate ? q.mate.nick : '' }); P.cur = null; coins(200, 1); log('garden'); sig = {}; if (cur()) { draw(); garden() } else { close(); start() } };
  }

  // ---------- настройки ----------
  function settings() {
    const c = cur(), W = Monet.plug('PetWidget'), row = (d, i, t, sub, tail) => `<button class="row" ${d}>${ic(i)}<span>${t}${sub ? `<small>${sub}</small>` : ''}</span>${tail || ''}</button>`;
    const s = sheet(T('Настройки'), `<div class="scr">${W ? row('data-a="widget"', 'widget', T('Виджет на экран телефона'), T('Питомец и рисунки видны, не открывая игру')) : ''}${row(`data-a="sound" role="switch" aria-checked="${P.sound}"`, 'sound', T('Звук'), '', '<i class="sw"></i>')}${native ? row(`data-a="rem" role="switch" aria-checked="${!!P.remind}"`, 'bell', T('Напоминать вечером'), T('Не чаще раза в день и только если питомец ждёт'), '<i class="sw"></i>') : ''}${row('data-a="nick"', 'tag', T('Твоё имя'), esc(P.nick))}${row('data-a="lang"', 'globe', T('Язык'), I18N.LANGS[I18N.lang])}${row('data-a="move"', 'phone', T('Перенести на другой телефон'))}${ios && !native && c && c.cloud ? row('data-a="home"', 'home', T('Поставить на экран «Домой»')) : ''}${row('data-a="fb"', 'mail', T('Написать разработчику'))}${c && c.cloud ? row('data-a="leave"', 'door', c.mate ? T('Перестать растить с {name}', { name: esc(c.mate.nick) }) : T('Отменить приглашение')) : ''}${row('data-a="priv"', 'lock', T('Политика конфиденциальности'))}${row('data-a="del"', 'bin', T('Удалить мои данные'))}<p class="cred">${T('Модель кошки: {cat}, Vr-cvantorium (Sketchfab), {lic}, изменена', { cat: '<a target="_blank" rel="noopener" href="https://sketchfab.com/3d-models/cat-a503ae2a7bdd43ada7f3bea3ae0a523f">"Cat"</a>', lic: '<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>' })}</p></div>`);
    const A = {
      widget: () => { log('widget'); W.pin().then(r => { if (r && r.ok === false) toast(T('Зажми пустое место на экране телефона и выбери «Виджеты»')) }).catch(() => {}) }, sound: () => { P.sound = !P.sound; save(); settings() }, rem: () => { P.remind = P.remind ? 0 : 19; save(); notifyPlan(1); settings() }, nick: () => askNick(T('Твоё имя'), close), lang: langs, move, home: homeTip, fb: () => { close(); KubikiFB.open(BRAND) },
      leave, priv: () => open(SITE + 'privacy.html', '_blank'), del
    }; s.querySelectorAll('[data-a]').forEach(b => b.onclick = () => A[b.dataset.a]());
  }
  function langs() { const s = sheet(T('Язык'), `<div class="scr"><div class="two">${Object.keys(I18N.LANGS).sort((a, b) => (b === I18N.lang) - (a === I18N.lang)).map(k => `<button class="btn ${k === I18N.lang ? 'go' : ''}" lang="${k}" data-l="${k}">${I18N.LANGS[k]}</button>`).join('')}</div></div>`); s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => I18N.set(b.dataset.l)) }
  async function move() {
    let code = '…'; const s = sheet(T('Перенести на другой телефон'), `<p>${T('Введи этот код на новом телефоне. Питомцы, монеты и покупки переедут туда, а здесь исчезнут.')}</p><div class="code">…</div><p>${T('Или введи код со старого телефона:')}</p><input class="inp" maxlength="10" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em"><button class="btn go">${T('Перенести сюда')}</button>`);
    rpc('pet_save', { p_data: P }).then(() => rpc('pet_code')).then(c => { code = c; $('.code', s).textContent = c }).catch(() => { $('.code', s).textContent = '—' }); $('.btn', s).onclick = async e => { const v = $('input', s).value.trim(); if (v.length < 10) return; e.currentTarget.disabled = true; if (await restore(v)) { location.href = location.pathname } else { $('.btn', s).disabled = false; toast(T('Код не подошёл')) } };
  }
  async function restore(code) { try { const d = await rpc('pet_restore', { p_code: code }); if (!d) return false; P = Object.assign(fresh(), d); put(KEY, P); cloud = []; put('pet.cloud', cloud); queue = []; put('pet.queue', queue); return true } catch (_) { return false } }
  function leave() {
    const c = cur(), s = sheet(c.mate ? T('Перестать растить вместе?') : T('Отменить приглашение?'), `<p>${c.mate ? T('У тебя останется копия {name}, у второго хозяина — своя. Рисунки и приветы больше приходить не будут.', { name: esc(c.st.name) }) : T('Ссылка перестанет работать, а {name} останется с тобой.', { name: esc(c.st.name) })}</p><button class="btn go" data-l="0">${T('Да')}</button>${c.mate ? `<button class="btn bad" data-l="1">${T('Уйти и пожаловаться на рисунки')}</button>` : ''}`);
    s.querySelectorAll('[data-l]').forEach(b => b.onclick = async () => { b.disabled = true; try { await rpc('pet_leave', { p_pet: c.id, p_report: b.dataset.l === '1' }) } catch (_) { b.disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } const st = Object.assign({}, c.st, { duo: false, a: c.me ? c.st.b : c.st.a, b: [], best: Object.fromEntries(Object.entries(c.st.best).filter(e => e[0].endsWith(c.me)).map(e => [e[0].slice(0, -1) + '0', e[1]])) }); delete st.last; const id = 'l' + now(); P.pets.push({ id, st, notes: [] }); P.claim[id] = P.claim[c.id]; P.cur = id; cloud = cloud.filter(x => x.id !== c.id); put('pet.cloud', cloud); save(); sig = {}; close(); draw() });
  }
  function del() { const s = sheet(T('Удалить мои данные'), `<p>${T('Питомцы, монеты, покупки и рисунки удалятся с сервера и с этого телефона. Вернуть их будет нельзя.')}</p><button class="btn bad">${T('Удалить навсегда')}</button>`); $('.btn', s).onclick = async e => { e.currentTarget.disabled = true; try { await rpc('pet_forget') } catch (x) { if (x.code !== 'PGRST202') { $('.btn', s).disabled = false; return toast(T('Нет связи, попробуй ещё раз')) } } clearTimeout(saveT);['pet.v2', 'pet.cloud', 'pet.queue'].forEach(k => localStorage.removeItem(k)); location.href = location.pathname } }

  // ---------- первый питомец: зверь, окрас, имя ----------
  let starting = null;
  // за зверем — его комната: пол картинки ровно под лапами
  function stand(w, room, kind) {
    const mid = $('.mid', w), big = $('.big', w), H = w.clientHeight, W = w.clientWidth, top = mid.offsetTop, h = mid.clientHeight, R = Art.ROOMS[room] ? room : 'cozy', old = $('.sbg', w); if (big) { const s = Math.min(h - 6, W * .92, 420) * ({ giraffe: 1, dog: .93 }[kind] || .88); big.style.width = big.style.height = s + 'px' }
    const fl = top + h - (big ? big.offsetHeight * .05 : 30) - 6, k = Math.max(fl / .852, W * 1.75, (H * .62 + 60)), b = el(`<div class="sbg"><img src="${Art.roomSrc(R, part())}" alt="" style="height:${k}px;top:${fl - k * .852}px"></div>`); b.dataset.r = R; if (old && old.dataset.r === R) return void ($('img', old).style.cssText = $('img', b).style.cssText); w.classList.toggle('moon', part() === 'night'); b.style.setProperty('--g', top + 58 + 'px'); w.prepend(b); if (old) { $('img', b).onload = () => { b.style.opacity = 1; setTimeout(() => old.remove(), 600) }; b.style.opacity = 0 }
  }
  function start(more) {
    if (starting) return; const kinds = Object.keys(Art.KINDS); let kind = kinds[P.garden.length % kinds.length], coat = ''; const w = starting = el(`<div class="start"><h1>${T('Кого возьмёшь домой?')}</h1><p>${T('Выбери зверя и окрас')}</p><div class="mid"><div class="big"></div></div><div class="box"><div class="tabs">${kinds.map(k => `<button data-k="${k}">${T(Art.KINDS[k].name)}</button>`).join('')}</div><div class="coats"></div><button class="btn go">${T('Взять домой')}</button>${more ? `<button class="link" data-x>${T('Закрыть')}</button>` : `<button class="link" data-j>${T('Меня пригласили')}</button>`}</div></div>`); app.append(w);
    const has = k => P.coats.includes(kind + '-' + k), fill = () => {
      const K = Art.KINDS[kind], cs = Object.keys(K.coats); if (!cs.includes(coat)) coat = cs[0]; $('.big', w).innerHTML = Art.pet({ kind, coat, stage: 3, mood: 'happy' }); stand(w, K.home, kind); w.querySelectorAll('.tabs button').forEach(b => { b.setAttribute('aria-selected', b.dataset.k === kind); b.onclick = () => { kind = b.dataset.k; coat = ''; Sfx('pop', kinds.indexOf(kind) * 2); fill() } });
      $('.coats', w).innerHTML = cs.map(k => `<button data-c="${k}" aria-pressed="${k === coat}">${Art.face(kind, k)}${has(k) ? '' : `<small>${ic('coin')}${K.coats[k]}</small>`}</button>`).join(''); w.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { coat = b.dataset.c; Sfx('pop', 4); fill() });
      const b = $('.btn', w); b.innerHTML = has(coat) ? T('Взять домой') : `${T('Купить')} ${ic('coin')}${K.coats[coat]}`;
    }; fill(); requestAnimationFrame(() => stand(w, Art.KINDS[kind].home, kind));
    const x = $('[data-x]', w); if (x) x.onclick = () => { w.remove(); starting = null }; const j = $('[data-j]', w); if (j) j.onclick = () => { const m = el(`<div class="start"><h1>${T('Код приглашения')}</h1><p>${T('Он есть в ссылке, которую тебе прислали')}</p><div class="mid"><div class="box"><input class="inp" maxlength="8" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:.12em;font-size:24px"></div></div><div class="box"><button class="btn go">${T('Дальше')}</button><button class="link">${T('Назад')}</button></div></div>`); app.append(m); stand(m, 'garden'); $('.link', m).onclick = () => m.remove(); $('.btn', m).onclick = () => { const v = $('input', m).value.trim(); if (v.length >= 8) { m.remove(); w.remove(); starting = null; joinScreen(v) } } };
    $('.btn', w).onclick = () => {
      if (!has(coat)) { const n = Art.KINDS[kind].coats[coat]; if (P.coins < n) return toast(T('Не хватает монет')); P.coats.push(kind + '-' + coat); P.coins -= n; save(); log('item'); Sfx('coin'); return fill() }
      Sfx('bloom'); setTimeout(() => Sfx('chirp', kind), 500); buzz(30); w.innerHTML = `<h1>${T('Привет! Как меня зовут?')}</h1><p>${T('Имя можно поменять потом')}</p><div class="mid"><div class="big">${Art.pet({ kind, coat, stage: 3, mood: 'joy' })}</div></div><div class="box"><input class="inp" maxlength="14" value="${PETNAME[kind]}" style="text-align:center"><button class="btn go">${T('Вот твоё имя!')}</button></div>`;
      stand(w, Art.KINDS[kind].home, kind); $('.btn', w).onclick = () => { const n = $('input', w).value.trim() || PETNAME[kind], id = 'l' + now(), st = Core.create(kind, n, now(), tz()); st.wear = { coat }; P.pets.push({ id, st, notes: [] }); P.cur = id; P.seen['g' + id] = 0; save(); log('hatch'); w.remove(); starting = null; sig = {}; draw(); confetti(); face('joy', 1800); setTimeout(() => say(T('Погладь меня пальцем!'), 7000), 700) };
    };
  }

  // ---------- пальцем по питомцу: гладим, моем, глаза следят ----------
  let stroke = 0, lastP = null, patT = 0;
  scene.addEventListener('pointerdown', e => { lastP = [e.clientX, e.clientY]; stroke = 0; if (washing) return; const r = petbox.getBoundingClientRect(), al = live(), h = al && stage.hit(e.clientX, e.clientY); if (h === 'ball' && !cur().st.sleep) return ball(); if (h === 'floor') return stage.stroll(e.clientX - app.getBoundingClientRect().left); if (al ? h === 'pet' : inPet(e, r)) { const c = cur(); if (c.st.sleep) { say(T('Тсс, я сплю…')); return } Sfx('chirp'); if (al) stage.happy(); else anim(Math.random() < .5 ? 'hop' : 'wig'); hearts(1); pat() } });
  const inPet = (e, r) => live() ? stage.hit(e.clientX, e.clientY) === 'pet' : e.clientX > r.left + r.width * .2 && e.clientX < r.right - r.width * .2 && e.clientY > r.top + r.height * .1 && e.clientY < r.bottom;
  scene.addEventListener('pointermove', e => {
    const r = petbox.getBoundingClientRect();
    if (!lastP || !e.buttons && e.pointerType === 'mouse') return; const d = Math.hypot(e.clientX - lastP[0], e.clientY - lastP[1]); lastP = [e.clientX, e.clientY]; const a = app.getBoundingClientRect();
    if (washing) { washing.sp.style.left = e.clientX - a.left + 'px'; washing.sp.style.top = e.clientY - a.top + 'px'; if (inPet(e, r)) { washing.acc = (washing.acc || 0) + d; if (washing.acc > 46) { washing.acc = 0; washAdd(6, e.clientX - a.left, e.clientY - a.top) } } return }
    if (inPet(e, r) && !cur().st.sleep) { stroke += d; if (stroke > 170) { stroke = 0; if (now() - hT > 500) { hT = now(); fxAt(ic('heart'), e.clientX - a.left - 14, e.clientY - a.top - 34, 'up hrt', '--s:.9;--w:1') }; if (faceNow !== 'joy') face('joy', 1200); pat() } }
  });
  addEventListener('pointerup', () => { lastP = null }); addEventListener('pointercancel', () => { lastP = null });
  function pat() { const t = now(); if (t - patT < 15000) return; patT = t; doAct('pat'); if (P.tut < 1) { P.tut = 1; save(); setTimeout(() => say(T('Как приятно! А теперь бы перекусить…'), 6000), 1500) } checkGrow() }

  // ---------- кнопки ----------
  care.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (washing && i !== 1) { washing.sp.remove(); washing.foam.forEach(f => f.remove()); washing = null; hush(); if (live()) stage.soap(false) } [feed, wash, play, sleep][i]() };
  app.addEventListener('click', e => { const b = e.target.closest('.sb'); if (b) ({ wish: wishSheet, garden, mail, shop: () => shop() })[b.dataset.a](); });
  $('.who').onclick = pets; $('.coins').onclick = coinShop; $('.set').onclick = settings;
  let idle = 0; setInterval(() => { const c = cur(); if (!c || document.hidden) return; draw(); checkGrow(); if (!sheetE && !starting && !washing && sayE.hidden && ++idle % 3 === 0) { const n = Core.need(c.st); if (c.st.sleep) return; if (n) say({ food: T('Хочу кушать!'), clean: T('Меня бы помыть…'), rest: T('Глазки слипаются…'), joy: T('Поиграем?') }[n]) } }, 9000);

  // ---------- виджет и напоминания (Android) ----------
  let wSig = '', wT = 0;
  function widgetPush(c) {
    const W = Monet.plug('PetWidget'); if (!W) return; const o = petOpt(c), sg = JSON.stringify([o.kind, o.coat, o.l, o.r, c.id, c.st.name, c.st.sleep, Math.round(c.st.food / 10), c.mate && c.mate.nick, (c.notes[0] || {}).id]); if (sg === wSig) return; wSig = sg; clearTimeout(wT);
    wT = setTimeout(async () => { try { // картинка зверя; сердце, подпись и рисунок виджет рисует сам
      const img = await Games.img(Art.src(o.kind, o.coat)), pics = { pet: img.toDataURL('image/png').split(',')[1] };
      const nd = (c.notes || []).find(n => n.kind === 'draw' && (n.slot !== c.me || !c.mate));
      await W.save({ pics, info: JSON.stringify({ name: c.st.name, me: c.me, token: c.cloud ? c.token : '', state: c.st, nick: c.mate ? c.mate.nick : '', draw: nd ? { id: nd.id, body: nd.body } : null, touch: null, seen: (c.notes[0] || {}).id || 0, pal: PAL,
        txt: { hungry: T('Хочу кушать!'), dirty: T('Меня бы помыть…'), tired: T('Глазки слипаются…'), bored: T('Поиграем?'), sleep: T('Спокойной ночи…'), ok: T('Всё хорошо!'),  drew: T('{name}: новый рисунок!'), acts: Object.fromEntries(Object.keys(ACTS).map(k => [k, T(ACTS[k])])), touch: TOUCH.map(t => t[0] + ' ' + T(t[1])) } }) }) } catch (_) {} }, 900);
  }
  let planT = 0;
  function notifyPlan(ask) { // одно тихое напоминание вечером, только если сегодня ещё не ухаживали
    const N = Monet.plug('LocalNotifications'); if (!N) return; clearTimeout(planT); planT = setTimeout(async () => { try {
      const p = await N.checkPermissions(); if (p.display !== 'granted') { if (!ask && (P.tut < 1 || P.asked)) return; P.asked = 1; save(); if ((await N.requestPermissions()).display !== 'granted') return }
      await N.cancel({ notifications: [1, 2, 3].map(id => ({ id })) }); if (!P.remind) return; const c = cur(), mine = Core.leaves(Core.settle(c.st, now()))[c.me], list = []; for (let i = 0; i < 3; i++) { const d = new Date(); d.setDate(d.getDate() + i); d.setHours(P.remind, 0, 0, 0); if (d <= new Date() || (i === 0 && mine)) continue; list.push({ id: i + 1, title: c.st.name + ' 🐾', body: c.mate ? T('Твоя половинка ещё не горит. Заглянешь?') : T('Скучаю без тебя. Заглянешь?'), schedule: { at: d }, smallIcon: 'ic_stat_paw', isExactNotification: false }) } if (list.length) await N.schedule({ notifications: list }) } catch (_) {} }, 1500);
  }
  const A = Monet.plug('App'); if (A) { A.addListener('backButton', () => { const g = $('.game .rnd'); if (g) g.click(); else if (sheetE) close(); else A.exitApp() }); A.addListener('appUrlOpen', d => { const m = /j\/([A-Za-z0-9]{8})|[?&]j=([A-Za-z0-9]{8})/.exec(d.url || ''); if (m) joinScreen(m[1] || m[2]) }) }
  addEventListener('visibilitychange', () => { if (!document.hidden) { if (cur()) draw(); sync() } else { pay(); if (cur()) put(KEY, P) } }); addEventListener('resize', () => { if (cur()) place() });

  // ---------- запуск ----------
  (async function boot() {
    if (Q.get('r') && !P.pets.length && !cloud.length) await restore(Q.get('r')); // открыли значок с экрана «Домой»
    if (Q.get('j')) { if (cur()) draw(); joinScreen(Q.get('j')) } else if (!cur()) { sync(1).then(() => { if (cloud.length && starting) { starting.remove(); starting = null; draw() } }); start() } else {
      const c = cur(), s = Core.settle(c.st, now()); if (s.sleep && s.rest >= 100 && part() !== 'night') { setState(c.id, s); doAct('wake'); say(T('Доброе утро!')) } else draw(); checkGrow(); checkBloom(); }
    Monet.init(); log('open'); sync(1); setInterval(() => { if (!document.hidden && cur()) log('ping') }, 60000);
    if (!P.pets.length && !P.t) rpc('pet_load').then(d => { if (d && d.v && !P.pets.length && !cur()) { P = Object.assign(fresh(), d); put(KEY, P); if (cur() && starting) { starting.remove(); starting = null; draw() } } }).catch(() => {});
  })();
  window.__pet = { get P() { return P }, get cloud() { return cloud }, cur, draw, sync, doAct, setState, shop, play, mail, garden, runGame, coinShop, invite, drawSheet, start, settings, close, strokes, stage, feed, wash, sleep, ball };
})();
