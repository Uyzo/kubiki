// Bamo: экран партии. Правила — engine.js, здесь показ, движение карт и ввод.
// Каждая карта — отдельный элемент, который едет сам (transform), поэтому стол не перерисовывается целиком.
(function (root) {
  'use strict';
  const E = root.HOT, A = root.ART, S = root.SND, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), num = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  let g = null, o = null, run = 0, ME = 0, fast = 1, el = {}, cards = new Map(), slots = [], sel = [], want = null, wild = null, W = 0, H = 0, cw = 0, ch = 0, z = 10, mood = [], net = null, st = null, shown = 1, uid = 0, clock = 0, left = 0, timeUp = false;
  const sleep = ms => new Promise(r => setTimeout(r, ms / fast)), POS = [null, [.133, .325], [.5, .105], [.867, .325]];
  const rel = i => (i - ME + 4) % 4, nm = i => i === ME ? T('You') : esc(o.players[i].name), prize = () => root.META.pay(o.table, 1, shown), pal = () => E.mate(g, ME), mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  // ---- карты на столе
  function node(face) {
    const d = document.createElement('div'); d.className = 'c'; d.innerHTML = `<i class="in"><i class="bk">${A.back(o.back)}</i><i class="fc"></i></i>`; if (face != null) setFace(d, face); el.cards.append(d); return d;
  }
  function setFace(d, id) { d.dataset.id = id; d.querySelector('.fc').innerHTML = A.face(E.DECK[id]) }
  function put(d, x, y, rot, k, zi, up) { d.style.zIndex = zi; d.style.transform = `translate3d(${(x - cw / 2).toFixed(1)}px,${(y - ch / 2).toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${k})`; d.classList.toggle('up', !!up) }
  const jump = (d, f) => { d.style.transition = 'none'; f(); void d.offsetWidth; d.style.transition = '' };
  const deckXY = () => [W / 2 - cw * .69, H * .452], pileXY = () => [W / 2 + cw * .57, H * .452];
  function handXY(k, n) {
    const rows = n > 9 ? 2 : 1, per = Math.ceil(n / rows), r = rows === 2 && k < n - per ? 0 : 1, m = r ? (rows === 2 ? per : n) : n - per, i = r && rows === 2 ? k - (n - per) : k;
    const gap = Math.min(cw * .84, (W - 18 - cw) / Math.max(1, m - 1)), t = m > 1 ? i / (m - 1) - .5 : 0;
    return [W / 2 + (i - (m - 1) / 2) * gap, H - el.pad - ch * .56 - (r ? 0 : ch * (H < 680 ? .42 : .56)) + Math.abs(t) * Math.abs(t) * 26, t * Math.min(16, m * 2.2)];
  }
  function seatXY(i) { const p = POS[rel(i)]; return p ? [W * p[0], H * p[1]] : [W * .12, H - el.pad - ch * 1.42] }
  const order = h => h.slice().sort((a, b) => { const x = E.DECK[a], y = E.DECK[b]; return (x.s < 0) - (y.s < 0) || x.s - y.s || (x.k !== 'n') - (y.k !== 'n') || x.n - y.n || (x.k < y.k ? -1 : 1) || a - b });
  function layout(open) {
    if (!g || !el.felt) return; const me = g.players[ME], hand = order(me.hand), L = want ? E.legal(g).play : [], my = !!want; el.felt.classList.toggle('two-row', hand.length > 9);
    hand.forEach((id, k) => {
      const d = cards.get(id); if (!d) return; const [x, y, a] = handXY(k, hand.length), s = sel.includes(id), can = my && L.includes(id), mate = my && !can && sel.length && E.mates(g, sel[0]).includes(id);
      put(d, x, y - (s ? ch * .3 : can ? ch * .1 : 0), a, 1, 200 + k, true); d.className = `c up mine ${s ? 'sel' : ''} ${can || mate ? 'can' : my ? 'dim' : ''}`; d.setAttribute('aria-label', label(id));
    });
    slots.forEach((L, i) => { if (i === ME) return; const [x, y] = seatXY(i), n = L.length, side = rel(i), m = Math.min(n, side === 2 ? 9 : 6), k = side === 2 ? .42 : .38, full = cw * (side === 2 ? 1.5 : .72); L.forEach((d, q) => { const j = Math.max(0, q - (n - m)), t = m > 1 ? j / (m - 1) - .5 : 0, sp = Math.min(cw * .24, full / m); put(d, x + (j - (m - 1) / 2) * sp, y + 60 + Math.abs(t) * 7, t * 34, k, 20 + q, !!open) }) });
  }
  const label = id => { const c = E.DECK[id], n = { ice: 'Freeze', turn: 'Reverse', p2: '+2', mix: 'Pick a suit', p3: '+3', heat: 'Heat ×2' }[c.k]; return (c.s >= 0 ? T(A.NAME[c.s]) + ' ' : '') + (n ? T(n) : c.n) };
  function size() {
    if (!el.felt) return; W = el.felt.clientWidth; H = el.felt.clientHeight; cw = Math.min(W * .215, H * .122, 108); ch = cw * 1.44; el.pad = Math.max(10, parseFloat(getComputedStyle(el.felt).paddingBottom) || 0);
    el.felt.style.setProperty('--cw', cw + 'px'); [1, 2, 3].forEach(r => { const s = el.seat[(ME + r) % 4]; s.style.left = POS[r][0] * 100 + '%'; s.style.top = POS[r][1] * 100 + '%' });
    const [dx, dy] = deckXY(), [px] = pileXY(); el.deck.style.transform = `translate(${dx - cw / 2}px,${dy - ch / 2}px)`; el.spot.style.transform = `translate(${px}px,${dy}px)`; el.mid.style.top = dy - ch / 2 + 'px'; el.low.style.top = dy + ch / 2 + 'px'; el.ring.style.top = dy + 'px';
    pileNodes().forEach((d, i, a) => put(d, px + (+d.dataset.dx || 0), dy, +d.dataset.r || 0, 1, +d.style.zIndex, true)); layout(); fire.size();
  }
  const pileNodes = () => [...el.cards.querySelectorAll('.pl')];

  // ---- искры: чем больше множитель, тем сильнее
  const fire = (() => {
    let cv, cx, P = [], raf = 0, lvl = 0, w = 0, h = 0, last = 0;
    const spark = burst => P.push({ x: burst ? w * (.3 + Math.random() * .4) : Math.random() * w, y: burst ? h * .45 : h + 6, vx: (Math.random() - .5) * (burst ? 5 : .5), vy: -(burst ? 2 + Math.random() * 6 : .5 + Math.random() * 1.3), s: 1.5 + Math.random() * (burst ? 5 : 2.8), a: 1, d: burst ? .016 : .004 + Math.random() * .004, c: ['#ffd95c', '#ff9d2e', '#ff5a36'][Math.random() * 3 | 0] });
    function tick(t) {
      raf = 0; if (!cv || !cv.isConnected) return; const k = Math.min(3, (t - last) / 16.7 || 1); last = t; cx.clearRect(0, 0, w, h);
      if (Math.random() < lvl * .09 * k && P.length < 46) spark();
      P = P.filter(p => p.a > 0); for (const p of P) { p.x += p.vx * k; p.y += p.vy * k; p.vx *= .985; p.a -= p.d * k; cx.globalAlpha = Math.max(0, p.a); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill() } cx.globalAlpha = 1;
      if (lvl || P.length) raf = requestAnimationFrame(tick);
    }
    const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } };
    return { mount(c) { cv = c; cx = c.getContext('2d'); P = []; lvl = 0 }, size() { if (!cv) return; w = cv.width = el.felt.clientWidth; h = cv.height = el.felt.clientHeight }, set(l) { lvl = l; go() }, burst(n) { while (n--) spark(true); go() } };
  })();

  // ---- каркас
  function build() {
    $('game').innerHTML = `<div class="felt ${/^s_/.test(o.felt) ? 'fs' : 'f-' + o.felt}" id="felt" style="${/^s_/.test(o.felt) ? root.DECKS.felt(o.felt.slice(2)) : ''}">${/^s_/.test(o.felt) ? `<svg class="mot" viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="0" stroke-linecap="round">${root.DECKS.motif(o.felt.slice(2))}</svg>` : ''}<div class="glow"></div><canvas class="fire"></canvas>
<div class="bar"><button class="rb" id="quit" aria-label="${T('Leave the match')}">${A.I.x}</button><span class="tm" id="tm">${A.I.clock}<b>${mmss(E.TIME)}</b></span><span class="sp"></span><button class="rb" id="help" aria-label="${T('Rules')}">${A.I.help}</button></div>
<div class="ring" id="ring"><svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M28 62A82 82 0 0 1 138 28M172 138A82 82 0 0 1 62 172"/><path d="M124 18l16 10-11 15M76 182l-16-10 11-15"/></g></svg></div>
<div class="spot" id="spot"><i></i></div><button class="deck" id="deck" aria-label="${T('Take a card')}">${A.back(o.back)}</button>
<div class="mid" id="mid"><div class="heat ${o.sub ? 'cup' : ''}" id="heat"><i id="hf" ${o.sub ? '' : 'hidden'}>${o.sub ? A.I.cup : A.I.flame}</i><b id="hx" ${o.sub ? 'hidden' : ''}></b><span><small>${o.sub || T(o.pairs ? 'Your pair wins' : '1st place')}</small><em><u id="bank"></u>${o.sub ? '' : A.I.coin}</em></span></div></div>
<div class="low" id="low"><div class="now" id="now"></div><div class="msg" id="msg" role="status"></div></div>
<div class="cards" id="cards"></div>
${o.players.map((p, i) => i === ME ? '' : `<button class="seat" data-s="${i}"><span class="av" style="background:${A.heroBg(p.hero)}"></span><b class="cnt"></b><em class="nick">${esc(p.name)}</em>${o.pairs && rel(i) === 2 ? `<u class="pal">${T('Partner')}</u>` : ''}</button>`).join('')}
<div class="mine-bar" id="mb"><span class="av" id="av" style="background:${A.heroBg(o.players[ME].hero)}"></span><span class="pill pts" id="pt"><small>${T('Points')}</small><b></b></span><button class="rb rxb" id="rx" aria-label="${T('Reactions')}">${A.I.smile}</button><span class="sp"></span><span id="acts"></span></div><div class="fx" id="fx"></div></div>`;
    el = { felt: $('felt'), cards: $('cards'), deck: $('deck'), spot: $('spot'), mid: $('mid'), low: $('low'), ring: $('ring'), msg: $('msg'), acts: $('acts'), heat: $('heat'), fx: $('fx'), tm: $('tm'), pt: $('pt').lastElementChild, seat: [], pad: 10 }; el.felt.classList.toggle('pairs', !!o.pairs);
    $('game').querySelectorAll('.seat').forEach(s => { el.seat[+s.dataset.s] = s; s.onclick = () => o.toss ? aim(+s.dataset.s) : o.onSeat(o.players[+s.dataset.s]) });
    fire.mount($('game').querySelector('canvas')); $('quit').onclick = () => o.onQuit(stop); $('help').onclick = () => root.APP.rules(); el.deck.onclick = () => take();
    el.cards.onclick = e => { const c = e.target.closest('.mine'); if (c) tap(+c.dataset.id) }; $('rx').onclick = panel;
  }
  function faces() { o.players.forEach((p, i) => { const a = i === ME ? $('av') : el.seat[i].querySelector('.av'), m = mood[i] || 'idle'; if (a.dataset.m !== m) { a.dataset.m = m; a.innerHTML = A.hero(p.hero, m) } }) }
  function counts() { el.pt.textContent = E.points(g.players[ME]); g.players.forEach((p, i) => { if (i === ME) return; const c = el.seat[i].querySelector('.cnt'), n = String(slots[i].length); if (c.textContent !== n) { c.textContent = n; c.classList.toggle('hot', slots[i].length <= 2) } }) }
  function who(i) { el.seat.forEach((s, k) => s && s.classList.toggle('on', k === i)); $('mb').classList.toggle('on', i === ME) }
  function say(t) { el.msg.textContent = t || '' }
  function suitNow() { const c = A.COL[g.suit]; $('now').innerHTML = A.suit(g.suit) + `<span>${T(A.NAME[g.suit])}</span>`; $('now').style.setProperty('--s', c[0]); el.spot.style.setProperty('--s', c[0]); $('now').classList.toggle('bump', true); setTimeout(() => $('now') && $('now').classList.remove('bump'), 260) }
  function heatNow() { $('hx').textContent = '×' + o.table.mult * shown; $('bank').textContent = o.sub ? T(o.table.cup === 3 ? 'The final' : 'Two move on') : '+' + num(prize()); if (!o.sub) $('hf').hidden = shown < 2; const l = Math.min(1, Math.log2(shown) / 3.4); el.felt.style.setProperty('--h', l.toFixed(2)); fire.set(l * 6) }
  function mark(i, html, cls) { const [x, y] = seatXY(i), d = document.createElement('div'); d.className = 'mk ' + (cls || ''); d.style.left = (i === ME ? W / 2 : Math.max(80, Math.min(W - 80, x))) + 'px'; d.style.top = y + (i === ME ? -14 : 0) + 'px'; d.innerHTML = html; el.fx.append(d); setTimeout(() => d.remove(), 1250 / Math.min(fast, 3)) }
  function big(t, cls) { const d = document.createElement('div'); d.className = 'big1 ' + (cls || ''); d.innerHTML = t; el.fx.append(d); setTimeout(() => d.remove(), 1150 / Math.min(fast, 3)) }

  // «плюс» вылетает из стопки: в меня — прямо в экран, крупно, с хвостом из последних карт; в соседа — дугой в аватар.
  // Только transform и opacity, карта сразу нарисована в полный размер, поэтому не мылится; игру показ не держит
  function volley(cid, to) {
    if (!el.fx || !el.fx.animate || to == null || !o.players[to] || (root.matchMedia && root.matchMedia('(prefers-reduced-motion:reduce)').matches)) return 0;
    const [px, py] = pileXY(), mine = to === ME, me = run, t = (mine ? 820 : 520) / Math.min(fast, 3), w = cw * (mine ? 2.9 : 1.5), h = w * 1.44, k0 = cw / w, add = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html || ''; d.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px`; el.fx.append(d); return d };
    const end = d => setTimeout(() => d.remove(), t + 160), at = (x, y, a, k) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${a}deg) scale(${k.toFixed(3)})`;
    const tail = pileNodes().slice(-4, -1).map(d => +d.dataset.id).filter(i => i !== cid).map(i => A.face(E.DECK[i])), top = add('vol', A.face(E.DECK[cid]));
    if (mine) {
      const x = W / 2, y = H * .47, gl = add('volg'); gl.style.cssText = `left:${x - W}px;top:${y - W}px;width:${W * 2}px;height:${W * 2}px`; gl.animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: .95, transform: 'scale(.8)', offset: .4 }, { opacity: .7, transform: 'scale(.9)', offset: .7 }, { opacity: 0, transform: 'scale(1.1)' }], { duration: t, fill: 'both' }); end(gl); el.fx.prepend(gl);
      while (tail.length < 3) tail.unshift(A.back(o.back)); tail.reverse().forEach((i, n) => { const d = add('vol', i), q = n + 1, a = -1.1 - n * .95, R = W * (.3 + n * .02); el.fx.insertBefore(d, top); d.animate([{ transform: at(px, py, 0, k0), opacity: 0 }, { transform: at((px + x) / 2 + Math.cos(a) * R * .5, (py + y) / 2 + Math.sin(a) * R * .5, 30 + q * 25, .42), opacity: 1, offset: .25 }, { transform: at(x + Math.cos(a) * R, y + Math.sin(a) * R * 1.15, 14 + q * 22, .74 - n * .1), opacity: 1, offset: .5 }, { transform: at(x + Math.cos(a) * R * 1.1, y + Math.sin(a) * R * 1.25, 18 + q * 23, .78 - n * .1), opacity: 1, offset: .7 }, { transform: at(x + Math.cos(a) * W * .95, y + Math.sin(a) * W * 1.1, 60 + q * 30, 1), opacity: 0 }], { duration: t, delay: 30 * q, fill: 'both', easing: 'ease-out' }); end(d) });
      top.animate([{ transform: at(px, py, 0, k0), opacity: 1, easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: at(x, y, -16, 1.08), offset: .4 }, { transform: at(x, y, -10, 1), offset: .5 }, { transform: at(x, y + 4, -8, 1.02), opacity: 1, offset: .74, easing: 'ease-in' }, { transform: at(x, y + H * .12, 4, 1.75), opacity: 0 }], { duration: t, fill: 'both' }); end(top);
      setTimeout(() => { if (me !== run || !el.felt) return; S.buzz([20, 20, 50]); fire.burst(18); el.felt.animate([{ transform: 'none' }, { transform: 'translate(-6px,4px)' }, { transform: 'translate(5px,-4px)' }, { transform: 'translate(-3px,2px)' }, { transform: 'none' }], { duration: 230 }) }, t * .38);
      return 430;
    }
    const [x, y] = seatXY(to), mx = (px + x) / 2 + (rel(to) === 2 ? W * .16 : 0), my = Math.min(py, y) + Math.abs(py - y) * .35 - (rel(to) === 2 ? 0 : H * .07), K = [{ transform: at(px, py, 0, k0), opacity: 1 }, { transform: at(mx, my, -160, 1), opacity: 1, offset: .5, easing: 'ease-in' }, { transform: at(x, y, -350, .42), opacity: 1, offset: .92 }, { transform: at(x, y, -360, .3), opacity: 0 }];
    [.5, .25].forEach((q, n) => { const d = add('vol', A.face(E.DECK[cid])); el.fx.insertBefore(d, top); d.animate(K.map(f => ({ ...f, opacity: f.opacity * q })), { duration: t, delay: 45 * (n + 1), fill: 'both', easing: 'ease-out' }); end(d) });
    top.animate(K, { duration: t, fill: 'both', easing: 'ease-out' }); setTimeout(() => top.remove(), t);
    setTimeout(() => { if (me !== run || !el.felt) return; const a = avOf(to); a.classList.remove('bonk'); void a.offsetWidth; a.classList.add('bonk'); const g1 = document.createElement('div'); g1.className = 'volr'; g1.style.cssText = `left:${x}px;top:${y}px`; el.fx.append(g1); setTimeout(() => g1.remove(), 420) }, t * .86);
    return 160;
  }

  // ---- показ событий
  async function show(ev, id) {
    for (const e of ev || []) {
      if (id !== run) return;
      if (e.t === 'drop') {
        want = null; const [px, py] = pileXY(); let n = 0;
        for (const cid of e.ids) {
          let d; if (e.who === ME) d = cards.get(cid); else { d = slots[e.who].pop(); setFace(d, cid); d.style.zIndex = 400 }
          cards.delete(cid); d.className = 'c pl'; d.dataset.r = (Math.random() * 22 - 11).toFixed(1); d.dataset.dx = (Math.random() * 8 - 4).toFixed(1); put(d, px + +d.dataset.dx, py, +d.dataset.r, 1, ++z, true); S.play('drop', n++); await sleep(e.ids.length > 1 ? 170 : 60); if (id !== run) return;
        }
        sel = []; layout(); counts(); if (e.ids.length > 1) mark(e.who, `<b>${T('Combo')} ×${e.ids.length}</b>`, 'cb'); mood = mood.map((m, i) => i === e.who ? (e.left <= 2 ? 'sly' : 'idle') : m); await sleep(230); if (id !== run) return; suitNow(); trim();
        const c = E.DECK[e.ids[0]]; if (E.PLUS[c.k]) { S.play('plus'); say(T('+{n} for the next player', { n: g.pend || E.PLUS[c.k] })); const nx = ev.slice(ev.indexOf(e) + 1).find(x => x.t === 'turn'); if (nx) await sleep(volley(e.ids[e.ids.length - 1], nx.who)); if (id !== run) return } else say('');
      } else if (e.t === 'heat') {
        if (e.up) { shown = e.x; S.play('heat', e.x); S.buzz([30, 30, 60]); heatNow(); fire.burst(26); el.felt.classList.remove('flash'); void el.felt.offsetWidth; el.felt.classList.add('flash'); big(`<small>${T({ card: 'Heat!', combo: 'Hot combo!', chain: 'Overheat!' }[e.why])}</small>×${e.x * o.table.mult}`, 'ht'); await sleep(900) }
        else if (!o.sub) { say(T('Maximum heat for this table')); await sleep(350) }
      } else if (e.t === 'dir') { S.play('turn'); el.ring.classList.toggle('rev', e.dir < 0); el.ring.classList.add('bump'); setTimeout(() => el.ring && el.ring.classList.remove('bump'), 400); await sleep(260) }
      else if (e.t === 'ice') { S.play('ice'); mood[e.who] = 'sad'; faces(); mark(e.who, `<svg viewBox="0 0 100 100" color="#bff3ff"><g fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M50 10v80M38 18l12 11 12-11M38 82l12-11 12 11" transform="rotate(${a} 50 50)"/>`).join('')}</g></svg>`, 'ic1'); say(T('{p}: turn skipped', { p: nm(e.who) })); await sleep(620) }
      else if (e.t === 'draw') {
        const many = e.ids.length > 2; if (e.why === 'plus') { mood[e.who] = many ? 'wow' : 'sad'; mark(e.who, `<b>+${e.ids.length}</b>`, 'hit pz') } else if (e.why === 'caught') mood[e.who] = 'wow'; faces();
        for (const cid of e.ids) { deal1(e.who, cid); S.play('draw'); layout(); counts(); await sleep(many ? 95 : 150); if (id !== run) return }
        if (e.why === 'plus') { say(e.who === ME ? T('You take {n}', { n: e.ids.length }) : T('{p} takes {n}', { p: nm(e.who), n: e.ids.length })); await sleep(430) } else await sleep(140);
      } else if (e.t === 'turn') { who(e.who); if (mood[e.who] === 'sad' || mood[e.who] === 'wow') mood[e.who] = 'idle' }
      else if (e.t === 'shout') { S.play('last'); mark(e.who, `<b>${T('BAMO!')}</b>`, 'ls'); lastBtns(); await sleep(300) }
      else if (e.t === 'caught') { S.play('caught'); S.buzz(60); lastBtns(); mark(e.who, `<b>${T('Caught!')}</b>`, 'hit'); say(e.who === ME ? T('You forgot to say BAMO! +2 cards') : T('{p} forgot to say BAMO! +2 cards', { p: nm(e.who) })); await sleep(500) }
      else if (e.t === 'over') {
        say(''); who(-1); clearInterval(clock); mood = mood.map((_, i) => e.share[i] > 0 ? 'happy' : 'sad'); faces(); el.felt.classList.add('fin');
        if (e.time) { S.play('bell'); big(T('Time!'), 'tu'); await sleep(900); if (id !== run) return }
        g.players.forEach((p, i) => { if (i !== ME) slots[i].forEach((d, k) => { setFace(d, p.hand[k]); d.classList.add('up') }) }); layout(true); g.players.forEach((p, i) => mark(i, `<b>${T('{n} points', { n: e.pts[i] })}</b>`, 'pp')); S.play('deal'); await sleep(e.time ? 1500 : 1000);
      }
      faces(); chat(e);
    }
  }
  function deal1(i, cid) {
    const [x, y] = deckXY(), d = node(i === ME ? cid : null); jump(d, () => put(d, x, y, 0, 1, 300 + (++uid % 50), false));
    if (i === ME) cards.set(cid, d); else slots[i].push(d);
  }
  function trim() { const p = pileNodes().sort((a, b) => a.style.zIndex - b.style.zIndex); while (p.length > 4) p.shift().remove() }

  // ---- ввод
  function acts() {
    if (!el.acts) return; let h = '';
    if (want) {
      const L = E.legal(g);
      if (sel.length > 1) h = `<button class="go" data-a="drop">${T('Drop {n}', { n: sel.length })}</button>`;
      else if (L.pass) h = `<button class="soft" data-a="keep">${T('Keep it')}</button>`;
      else if (g.pend) h = `<button class="bad" data-a="take">${T('Take {n}', { n: g.pend })}</button>`;
      else if (!L.play.length) h = `<button class="go" data-a="take">${T('Take a card')}</button>`;
    }
    el.acts.innerHTML = h; el.acts.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'drop') fling(); else if (b.dataset.a === 'keep') give({ a: 'keep' }); else take() };
    el.deck.classList.toggle('call', !!want && !E.legal(g).play.length && !E.legal(g).pass);
  }
  // время вышло: против компьютера партию закрывает телефон, за живым столом — запись на сервере, одна на всех
  function tick(id) {
    if (id !== run || !g || g.over) return clearInterval(clock); const now = performance.now(), dt = now - tick.at; tick.at = now;
    if (net) left = Math.max(0, net.clock()); else left = Math.max(0, left - (root.document.hidden ? 0 : Math.min(dt, 1000)));
    const s = Math.ceil(left / 1000), t = mmss(s), b = el.tm.lastElementChild; if (b.textContent !== t) { b.textContent = t; el.tm.classList.toggle('low1', s <= 20); if (s <= 10 && s > 0) S.play('hurry') }
    if (left > 0) return; if (net) return net.finish(ME); if (timeUp) return; timeUp = true; if (win) { const w = win; win = null; w() } if (want) give({ a: 'stop' });
  }

  // ---- реакции: игрок выбирает из своих, компьютерные игроки отвечают на то, что случилось за столом
  let said = 0, botAt = 0, box = null;
  function pop(i, r, h) { const d = document.createElement('div'), [x, y] = seatXY(i); d.className = 'rxn'; d.innerHTML = A.react(r, h || o.players[i].hero); d.style.left = (i === ME ? W * .17 : Math.max(46, Math.min(W - 46, x + (rel(i) === 2 ? 74 : 0)))) + 'px'; d.style.top = y + (i === ME ? -76 : rel(i) === 2 ? 4 : -66) + 'px'; el.fx.append(d); S.play('react'); setTimeout(() => d.remove(), 2300) }
  function panel() {
    if (box) { box.remove(); box = null; return } S.play('tap'); box = document.createElement('div'); box.className = 'rxp'; box.innerHTML = A.REACTS.filter(r => (o.reacts || ['happy', 'wow', 'sad', 'sly', 'like', 'bamo']).includes(r)).map(r => `<button data-r="${r}">${A.react(r, o.players[ME].hero)}</button>`).join('');
    box.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; box.remove(); box = null; react(b.dataset.r) }; el.felt.append(box);
  }
  // ---- предметы: нажатие на игрока открывает выбор, предмет летит от моего аватара. Пауза между бросками, свои броски видят все за столом
  const TS = root.TOSS, avOf = i => i === ME ? $('av') : el.seat[i].querySelector('.av'); let threw = 0, botThrew = 0;
  function aim(i) {
    if (box) { const s = box.dataset.i; box.remove(); box = null; if (s === String(i)) return } S.play('tap'); const p = o.players[i]; box = document.createElement('div'); box.className = 'rxp tsp'; box.dataset.i = i;
    box.innerHTML = `<header><span class="av" style="background:${A.heroBg(p.hero)}">${A.hero(p.hero, 'idle')}</span><b>${esc(p.name)}</b><button class="rb" data-c aria-label="${T('Player card')}">i</button></header>` + TS.ids.map(id => { const n = o.toss.n(id); return `<button data-o="${id}" class="${n > 0 ? '' : 'nil'}">${TS.pic(id)}<small>${n === Infinity ? '∞' : n}</small></button>` }).join('');
    box.onclick = e => { const b = e.target.closest('[data-o]'); if (e.target.closest('[data-c]')) { box.remove(); box = null; return o.onSeat(p) } if (!b) return; const id = b.dataset.o, t = performance.now(); if (!(o.toss.n(id) > 0)) { S.play('no'); return root.UI.toast(T('None left. Get more from bonuses, the pass and the shop.')) } if (t - threw < 2500) return S.play('no'); if (!g || g.over || !o.toss.use(id)) return; threw = t; box.remove(); box = null; st.toss = (st.toss || 0) + 1; hurl(ME, i, id); if (net) net.react(id + '@' + i); reply(i, id) }; el.felt.append(box);
  }
  function hurl(from, to, id) {
    if (!el.felt || !o.toss || !TS.pic(id) || from === to || !o.players[to]) return; const f = el.fx.getBoundingClientRect(), mid = e => { const r = e.getBoundingClientRect(); return [r.left - f.left + r.width / 2, r.top - f.top + r.height / 2, r.width] }, me = run, a = mid(avOf(from)), b = mid(avOf(to)); S.play('fling');
    TS.fly(el.fx, id, a, b, () => { if (me !== run || !el.felt) return; TS.stick(el.fx, avOf(to), b, b[2] * 1.15, id); S.play(TS.nice(id) ? 'love' : id === 'water' ? 'splash' : 'splat'); if (to === ME) S.buzz(TS.nice(id) ? 20 : [30, 20, 40]); if (g && !g.over) { mood[to] = TS.nice(id) ? 'happy' : 'wow'; faces(); setTimeout(() => { if (me === run && el.felt && g && !g.over && (mood[to] === 'happy' || mood[to] === 'wow')) { mood[to] = 'idle'; faces() } }, 2400) } }, Math.min(fast, 3));
  }
  const FUN = ['poop', 'tomato', 'egg', 'pie', 'slipper', 'water'], SWEET = ['rose', 'coffee', 'star', 'cake'], one = a => a[Math.floor(Math.random() * a.length)];
  function botHurl(from, to, list, p, wait) { const t = performance.now(), id = run; if (!o.toss || fast > 1 || t - botThrew < 9000 || Math.random() > p || !o.players[from] || !o.players[from].bot || from === to) return; botThrew = t; setTimeout(() => { if (id === run && el.felt && !g.over) hurl(from, to, one(list)) }, wait) }
  function reply(i, id) { if (!o.players[i].bot) return; const nice = TS.nice(id), me = run; if (Math.random() < .4) { botThrew = 0; return botHurl(i, ME, nice ? SWEET : FUN, 1, 1700 + Math.random() * 900) } if (Math.random() < .6) setTimeout(() => { if (me === run && el.felt) botSay(i, nice ? ['heart', 'happy', 'like'] : ['angry', 'sad', 'wow', 'sly'], 1) }, 1500 + Math.random() * 700) }
  function react(r) { const t = performance.now(); if (t - said < 1500) return; said = t; pop(ME, r); if (net) net.react(r); const b = g && !g.over ? g.players.filter(p => p.bot) : []; if (b.length && Math.random() < .45) { const w = b[Math.floor(Math.random() * b.length)].i, id = run; setTimeout(() => { if (id === run && el.felt) botSay(w, { sad: ['happy', 'sly', 'like'], happy: ['happy', 'sly', 'angry'], wow: ['wow', 'like'], sly: ['wow', 'sly'], like: ['like', 'happy', 'heart'] }[r] || ['happy', 'wow', 'like', 'sly'], 1) }, 900 + Math.random() * 1400) } }
  function botSay(i, list, sure) { const t = performance.now(); if (!sure && t - botAt < 5000) return; botAt = t; pop(i, list[Math.floor(Math.random() * list.length)]) }
  function chat(e) { // кто из компьютерных игроков и чем ответит на событие
    if (fast > 1 || !g) return; const say1 = (i, list, p) => { if (o.players[i] && o.players[i].bot && Math.random() < p) { const id = run; setTimeout(() => { if (id === run && el.felt) botSay(i, list) }, 250 + Math.random() * 500) } }, prev = i => E.next(g, i, -1); if (e.t === 'draw' && e.why === 'plus' && e.ids.length > 2) botHurl(e.who, prev(e.who), FUN, .3, 700); else if (e.t === 'caught') botHurl(e.by, e.who, FUN, .3, 600); else if (e.t === 'heat' && e.up) botHurl(one(g.players.filter(p => p.bot).map(p => p.i)), ME, FUN.concat(SWEET), .1, 900);
    if (e.t === 'draw' && e.why === 'plus') { say1(e.who, ['sad', 'angry', 'wow'], e.ids.length > 2 ? .6 : .3); if (!(o.players[e.who] || {}).bot) say1(prev(e.who), ['happy', 'sly'], .35) } else if (e.t === 'caught') { say1(e.who, ['wow', 'sad'], .5); say1(e.by, ['happy', 'sly'], .5) } else if (e.t === 'ice') say1(e.who, ['sad', 'angry', 'snow'], .3) ; else if (e.t === 'heat' && e.up) g.players.forEach(p => say1(p.i, ['wow', 'fire', 'happy'], .2)); else if (e.t === 'shout') say1(e.who, ['bamo', 'sly', 'happy'], .45); else if (e.t === 'over') e.order.forEach((i, k) => say1(i, e.share[i] > 0 ? ['happy', 'like', 'sly'] : ['sad', 'angry', 'like'], k ? .25 : .8));
  }
  function give(m) { if (!want) return; const w = want; want = null; sel = []; w(m); acts(); layout() }
  function take() { if (want && E.legal(g).draw) give({ a: 'draw' }) }
  function tap(id) {
    if (!want || wild) return; const L = E.legal(g).play;
    if (sel.includes(id)) { // повторное касание: у комбо снимает карту, одиночную бросает
      if (sel.length === 1) return fling(); if (sel[0] === id) { sel = []; } else sel = sel.filter(x => x !== id); S.play('tap'); acts(); return layout();
    }
    if (sel.length && E.mates(g, sel[0]).includes(id)) { sel.push(id); S.play('pick'); acts(); return layout() }
    if (!L.includes(id)) { S.play('no'); const d = cards.get(id); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); say(g.pend ? T('Answer with + or take the cards') : T('Match the suit or the number')); return }
    const m = E.mates(g, id); sel = [id].concat(order(m)); if (!m.length) return fling();
    S.play('pick'); say(T('Same numbers drop together')); acts(); layout();
  }
  async function fling() {
    const ids = sel.slice(), c = E.DECK[ids[0]]; if (!ids.length) return; let suit;
    if (c.k === 'mix' || c.k === 'p3') { layout(); suit = await ask(); if (suit == null) { sel = []; acts(); return layout() } }
    give({ a: 'drop', ids, suit });
  }
  function ask() {
    return new Promise(res => {
      const n = [0, 0, 0, 0]; g.players[ME].hand.forEach(id => { const c = E.DECK[id]; if (c.s >= 0) n[c.s]++ });
      const d = wild = document.createElement('div'); d.className = 'veil light'; d.innerHTML = `<div class="suits"><h3>${T('Pick a suit')}</h3><div>${[0, 1, 2, 3].map(s => `<button data-s="${s}" style="--a:${A.COL[s][0]};--b:${A.COL[s][1]}" aria-label="${T(A.NAME[s])}"><svg viewBox="0 0 100 100" fill="#fff">${A.SHAPE[s]}</svg><small>${n[s]}</small></button>`).join('')}</div></div>`;
      d.onclick = e => { const b = e.target.closest('[data-s]'); if (!b && e.target !== d) return; d.remove(); wild = null; S.play('tap'); res(b ? +b.dataset.s : null) }; $('layer').append(d);
    });
  }

  // ---- последняя карта: кричит тот, у кого она осталась; остальные могут поймать
  let win = null;
  function lastBtns() { document.querySelectorAll('.lastb').forEach(b => b.remove()); if (win) { const w = win; win = null; w() } }
  const live = i => !o.players[i].bot;
  function lastBtn(i, hit) {
    const mine = i === ME, b = document.createElement('button'); b.className = 'lastb ' + (mine ? 'my' : 'th'); b.innerHTML = mine ? T('BAMO!') : T('Catch!');
    if (!mine) { const [x, y] = seatXY(i); b.style.left = Math.max(78, Math.min(W - 78, x)) + 'px'; b.style.top = y + 104 + 'px' } b.onclick = hit; el.felt.append(b); return b;
  }
  async function lastWindow(i, id) {
    const p = g.players[i]; if (g.over || !p.open) return; const mine = i === ME;
    if (!mine && i === pal() && live(i) === false && !net) { if (E.says(p, Math.random)) { await sleep(300); await show(E.act(g, { a: 'shout', who: i }), id) } return } // напарника не ловим
    if (net) { // за живым столом окно закрывает только запись на сервере, поэтому у всех оно кончается одинаково
      if (!live(i) && E.says(p, g.br)) { await sleep(300); return show(E.act(g, { a: 'shout', who: i }), id) }
      const N = net, b = !mine && i === pal() ? document.createElement('i') : lastBtn(i, () => { b.disabled = true; N.send(ME, mine ? { a: 'shout' } : { a: 'snitch', on: i }) });
      const x = await N.next(q => (q.m.a === 'shout' && q.s === i) || (q.m.a === 'snitch' && q.s !== i && q.m.on === i) || q.m.a === 'time' || q.m.a === 'stop', dt => { if (dt > 2600 + ME * 300) N.send(ME, { a: 'time' }, 1) }); b.remove(); if (id !== run) return;
      if (x.m.a === 'stop') return show(E.act(g, { a: 'stop' }), id); if (x.m.a === 'shout') return show(E.act(g, { a: 'shout', who: i }), id); if (x.m.a === 'snitch') return show(E.act(g, { a: 'snitch', who: x.s, on: i }), id);
      const spy = g.players.find(q => !live(q.i) && q.i !== i && q.i !== E.mate(g, i) && E.sees(q, g.br)); if (spy) return show(E.act(g, { a: 'snitch', who: spy.i, on: i }), id); return;
    }
    const says = !mine && E.says(p, Math.random), spy = g.players.find(q => q.bot && q.i !== i && q.i !== E.mate(g, i) && E.sees(q, Math.random)); if (says) { await sleep(250 + Math.random() * 350); if (id === run) await show(E.act(g, { a: 'shout', who: i }), id); return }
    let hit = false; const b = lastBtn(i, () => { hit = true; if (win) { const w = win; win = null; w() } });
    await new Promise(r => { win = r; setTimeout(() => { if (win === r) { win = null; r() } }, (mine ? 2400 : 1700) / fast) }); b.remove(); if (id !== run) return;
    if (hit) return show(E.act(g, mine ? { a: 'shout', who: ME } : { a: 'snitch', who: ME, on: i }), id); if (spy) return show(E.act(g, { a: 'snitch', who: spy.i, on: i }), id);
  }

  async function start(opt) {
    o = opt; ME = o.me || 0; net = o.net || null; st = root.LIVE ? root.LIVE.tally() : {}; const id = ++run; fast = 1; sel = []; want = null; wild = null; win = null; shown = 1; z = 10; cards = new Map(); $('layer').innerHTML = '';
    g = E.create({ seed: o.seed, cap: o.cap, players: o.players, pairs: !!o.pairs }); clearInterval(clock); left = (root.HOT_TIME || E.TIME) * 1000; timeUp = false; box = null; S.music('match'); mood = o.players.map(() => 'idle'); slots = o.players.map(() => []); $('home').hidden = true; $('game').hidden = false; build(); size(); faces(); heatNow(); who(-1); $('now').style.visibility = 'hidden';
    const hands = g.players.map(p => p.hand.slice()); g.players.forEach(p => p.hand = []); // раздача по одной
    for (let k = 0; k < E.HAND; k++) for (let j = 0; j < 4; j++) { const i = (ME + j) % 4; if (hands[i][k] == null) continue; g.players[i].hand.push(hands[i][k]); deal1(i, hands[i][k]); layout(); counts(); if (j % 2) S.play('deal'); await sleep(38); if (id !== run) return }
    const first = g.pile[0], d = node(first), [x, y] = deckXY(), [px] = pileXY(); jump(d, () => put(d, x, y, 0, 1, 15, false)); d.className = 'c pl'; d.dataset.r = 4; put(d, px, y, 4, 1, ++z, true); S.play('drop'); await sleep(420); if (id !== run) return;
    $('now').style.visibility = ''; suitNow(); who(g.turn); tick.at = performance.now(); clock = setInterval(() => tick(id), 250); if (net) net.onReact = (s, r, h) => { if (id !== run || !el.felt) return; const x = /^([a-z]+)@([0-3])$/.exec(r || ''); if (x) hurl(s, +x[2], x[1]); else if (A.REACTS.includes(r)) pop(s, r, h) }; let taught = o.teach ? 0 : 9;
    while (!g.over && id === run) {
      if (timeUp && !net) { await show(E.act(g, { a: 'stop' }), id); break }
      const a = g.turn; let m; if (net) fast = net.behind() > 1 ? 14 : 1;
      if (a === ME) {
        S.play('mine'); const p = new Promise(r => want = r), L = E.legal(g); acts(); layout();
        say(L.pass ? T('Play it or keep it') : g.pend ? T('Answer with + or take {n}', { n: g.pend }) : !L.play.length ? T('No match: take a card') : T('Your turn'));
        if (taught < 3) tip([T('Match the suit or the number. Glowing cards fit.'), T('Same numbers can drop together. Three or more turn up the heat!'), T('Heat ×2 doubles wins and losses. Play it when you are ahead.')][taught++]);
        if (net) { const N = net, w = N.turn(a), tock = setInterval(() => { const l = Math.ceil(N.left()); if (want && l <= 9) say(T('Your turn') + ' · ' + Math.max(0, l)) }, 500); p.then(q => N.send(ME, q)); m = (await w).m; clearInterval(tock); want = null; if (wild) { wild.remove(); wild = null } } else m = await p; if (id !== run) return; tip(''); acts();
      } else if (net && live(a)) { who(a); m = (await net.turn(a)).m; if (id !== run) return } else { who(a); await sleep(g.drawn >= 0 ? 380 : 620 + Math.random() * 640); if (id !== run) return; m = E.think(E.view(g, a), g.br) }
      if (m.a === 'auto') m = E.think(E.view(g, a), g.br); if (m.a === 'stop' && wild) { wild.remove(); wild = null } const ev = E.act(g, m); if (!ev) continue; if (a === ME && root.LIVE) root.LIVE.note(st, ev, E.DECK); await show(ev, id); if (id !== run) return; layout(); await lastWindow(a, id); if (id !== run) return;
    }
    if (id !== run) return; await sleep(600); if (id === run) o.onEnd(g.result, g, st);
  }
  function tip(t) { const q = el.felt.querySelector('.tip'); if (q) q.remove(); if (!t) return; const d = document.createElement('div'); d.className = 'tip'; d.textContent = t; el.felt.append(d) }
  function stop() { run++; clearInterval(clock); S.music('menu'); if (net) net.close(); net = null; want = null; win = null; wild = null; fire.set(0); $('layer').innerHTML = ''; $('game').hidden = true; $('game').innerHTML = ''; el = {}; $('home').hidden = false }
  addEventListener('resize', () => { if (!$('game').hidden) size() });
  root.GAME = { start, stop, esc, num, tap, give, take, aim, hurl, volley, get g() { return g }, get want() { return want }, get sel() { return sel }, react, get left() { return left }, set left(x) { left = x }, speed(x) { fast = x } };
})(window);
