// Hot Four: экран партии. Правила — engine.js, здесь показ, движение карт и ввод.
// Каждая карта — отдельный элемент, который едет сам (transform), поэтому стол не перерисовывается целиком.
(function (root) {
  'use strict';
  const E = root.HOT, A = root.ART, S = root.SND, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), num = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  let g = null, o = null, run = 0, ME = 0, fast = 1, el = {}, cards = new Map(), slots = [], sel = [], want = null, wild = null, W = 0, H = 0, cw = 0, ch = 0, z = 10, mood = [], net = null, st = null, shown = 1, uid = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms / fast)), POS = [null, [.133, .325], [.5, .105], [.867, .325]];
  const rel = i => (i - ME + 4) % 4, nm = i => i === ME ? T('You') : esc(o.players[i].name), pot = () => o.table.stake ? 3 * o.table.stake * shown : 3 * o.table.free * shown;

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
  function layout() {
    if (!g || !el.felt) return; const me = g.players[ME], hand = order(me.hand), L = want ? E.legal(g).play : [], my = !!want; el.felt.classList.toggle('two-row', hand.length > 9);
    hand.forEach((id, k) => {
      const d = cards.get(id); if (!d) return; const [x, y, a] = handXY(k, hand.length), s = sel.includes(id), can = my && L.includes(id), mate = my && !can && sel.length && E.mates(g, sel[0]).includes(id);
      put(d, x, y - (s ? ch * .3 : can ? ch * .1 : 0), a, 1, 200 + k, true); d.className = `c up mine ${s ? 'sel' : ''} ${can || mate ? 'can' : my ? 'dim' : ''}`; d.setAttribute('aria-label', label(id));
    });
    slots.forEach((L, i) => { if (i === ME) return; const [x, y] = seatXY(i), n = L.length, side = rel(i), m = Math.min(n, side === 2 ? 9 : 6), k = side === 2 ? .42 : .38, full = cw * (side === 2 ? 1.5 : .72); L.forEach((d, q) => { const j = Math.max(0, q - (n - m)), t = m > 1 ? j / (m - 1) - .5 : 0, sp = Math.min(cw * .24, full / m); put(d, x + (j - (m - 1) / 2) * sp, y + 60 + Math.abs(t) * 7, t * 34, k, 20 + q, false) }) });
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
    $('game').innerHTML = `<div class="felt f-${o.felt}" id="felt"><div class="glow"></div><canvas class="fire"></canvas>
<div class="bar"><button class="rb" id="quit" aria-label="${T('Leave the match')}">${A.I.x}</button><span class="pill tb">${A.I.flame}<b>${T(o.table.name)}</b><small>${o.table.stake ? T('stake {n}', { n: num(o.table.stake) }) : T('free')}</small></span><button class="rb" id="help" aria-label="${T('Rules')}">${A.I.help}</button></div>
<div class="ring" id="ring"><svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M28 62A82 82 0 0 1 138 28M172 138A82 82 0 0 1 62 172"/><path d="M124 18l16 10-11 15M76 182l-16-10 11-15"/></g></svg></div>
<div class="spot" id="spot"><i></i></div><button class="deck" id="deck" aria-label="${T('Take a card')}">${A.back(o.back)}</button>
<div class="mid" id="mid"><div class="heat" id="heat">${A.I.flame}<b id="hx">×1</b><span><small>${T('Bank')}</small><em id="bank"></em></span></div></div>
<div class="low" id="low"><div class="now" id="now"></div><div class="msg" id="msg" role="status"></div></div>
<div class="cards" id="cards"></div>
${o.players.map((p, i) => i === ME ? '' : `<button class="seat" data-s="${i}"><span class="av" style="background:${A.heroBg(p.hero)}"></span><b class="cnt"></b><em class="nick">${esc(p.name)}</em></button>`).join('')}
<div class="mine-bar" id="mb"><span class="av" id="av" style="background:${A.heroBg(o.players[ME].hero)}"></span><span class="pill">${A.I.coin}<b id="wal"></b></span><span class="sp"></span><span id="acts"></span></div><div class="fx" id="fx"></div></div>`;
    el = { felt: $('felt'), cards: $('cards'), deck: $('deck'), spot: $('spot'), mid: $('mid'), low: $('low'), ring: $('ring'), msg: $('msg'), acts: $('acts'), heat: $('heat'), fx: $('fx'), seat: [], pad: 10 };
    $('game').querySelectorAll('.seat').forEach(s => { el.seat[+s.dataset.s] = s; s.onclick = () => o.onSeat(o.players[+s.dataset.s]) });
    fire.mount($('game').querySelector('canvas')); $('quit').onclick = () => o.onQuit(stop); $('help').onclick = () => root.APP.rules(); el.deck.onclick = () => take();
    el.cards.onclick = e => { const c = e.target.closest('.mine'); if (c) tap(+c.dataset.id) }; $('wal').textContent = num(o.wallet); if (!o.table.stake) $('wal').parentNode.hidden = false;
  }
  function faces() { o.players.forEach((p, i) => { const a = i === ME ? $('av') : el.seat[i].querySelector('.av'), m = mood[i] || 'idle'; if (a.dataset.m !== m) { a.dataset.m = m; a.innerHTML = A.hero(p.hero, m) } }) }
  function counts() { g.players.forEach((p, i) => { if (i === ME) return; const c = el.seat[i].querySelector('.cnt'), n = String(slots[i].length); if (c.textContent !== n) { c.textContent = n; c.classList.toggle('hot', slots[i].length <= 2) } }) }
  function who(i) { el.seat.forEach((s, k) => s && s.classList.toggle('on', k === i)); $('mb').classList.toggle('on', i === ME) }
  function say(t) { el.msg.textContent = t || '' }
  function suitNow() { const c = A.COL[g.suit]; $('now').innerHTML = A.suit(g.suit) + `<span>${T(A.NAME[g.suit])}</span>`; $('now').style.setProperty('--s', c[0]); el.spot.style.setProperty('--s', c[0]); $('now').classList.toggle('bump', true); setTimeout(() => $('now') && $('now').classList.remove('bump'), 260) }
  function heatNow() { $('hx').textContent = '×' + shown; $('bank').textContent = num(pot()); const l = Math.min(1, Math.log2(shown) / 5); el.felt.style.setProperty('--h', l.toFixed(2)); fire.set(l * 6) }
  function mark(i, html, cls) { const [x, y] = seatXY(i), d = document.createElement('div'); d.className = 'mk ' + (cls || ''); d.style.left = (i === ME ? W / 2 : Math.max(80, Math.min(W - 80, x))) + 'px'; d.style.top = y + (i === ME ? -14 : 0) + 'px'; d.innerHTML = html; el.fx.append(d); setTimeout(() => d.remove(), 1250 / Math.min(fast, 3)) }
  function big(t, cls) { const d = document.createElement('div'); d.className = 'big1 ' + (cls || ''); d.innerHTML = t; el.fx.append(d); setTimeout(() => d.remove(), 1150 / Math.min(fast, 3)) }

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
        const c = E.DECK[e.ids[0]]; if (E.PLUS[c.k]) { S.play('plus'); say(T('+{n} for the next player', { n: g.pend || E.PLUS[c.k] })) } else say('');
      } else if (e.t === 'heat') {
        if (e.up) { shown = e.x; S.play('heat', e.x); S.buzz([30, 30, 60]); heatNow(); fire.burst(26); el.felt.classList.remove('flash'); void el.felt.offsetWidth; el.felt.classList.add('flash'); big(`<small>${T({ card: 'Heat!', combo: 'Hot combo!', chain: 'Overheat!' }[e.why])}</small>×${e.x}`, 'ht'); await sleep(900) }
        else { say(T('Maximum heat for this table')); await sleep(350) }
      } else if (e.t === 'dir') { S.play('turn'); el.ring.classList.toggle('rev', e.dir < 0); el.ring.classList.add('bump'); setTimeout(() => el.ring && el.ring.classList.remove('bump'), 400); await sleep(260) }
      else if (e.t === 'ice') { S.play('ice'); mood[e.who] = 'sad'; faces(); mark(e.who, `<svg viewBox="0 0 100 100" color="#bff3ff"><g fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M50 10v80M38 18l12 11 12-11M38 82l12-11 12 11" transform="rotate(${a} 50 50)"/>`).join('')}</g></svg>`, 'ic1'); say(T('{p}: turn skipped', { p: nm(e.who) })); await sleep(620) }
      else if (e.t === 'draw') {
        const many = e.ids.length > 2; if (e.why === 'plus') { mood[e.who] = many ? 'wow' : 'sad'; mark(e.who, `<b>+${e.ids.length}</b>`, 'hit') } else if (e.why === 'caught') mood[e.who] = 'wow'; faces();
        for (const cid of e.ids) { deal1(e.who, cid); S.play('draw'); layout(); counts(); await sleep(many ? 95 : 150); if (id !== run) return }
        if (e.why === 'plus') { say(e.who === ME ? T('You take {n}', { n: e.ids.length }) : T('{p} takes {n}', { p: nm(e.who), n: e.ids.length })); await sleep(430) } else await sleep(140);
      } else if (e.t === 'turn') { who(e.who); if (mood[e.who] === 'sad' || mood[e.who] === 'wow') mood[e.who] = 'idle' }
      else if (e.t === 'shout') { S.play('last'); mark(e.who, `<b>${T('LAST!')}</b>`, 'ls'); lastBtns(); await sleep(300) }
      else if (e.t === 'caught') { S.play('caught'); S.buzz(60); lastBtns(); mark(e.who, `<b>${T('Caught!')}</b>`, 'hit'); say(e.who === ME ? T('You forgot to say LAST! +2 cards') : T('{p} forgot to say LAST! +2 cards', { p: nm(e.who) })); await sleep(500) }
      else if (e.t === 'over') { say(''); who(-1); mood = mood.map((_, i) => i === e.winner ? 'happy' : 'sad'); faces(); await sleep(500) }
      faces();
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
    const mine = i === ME, b = document.createElement('button'); b.className = 'lastb ' + (mine ? 'my' : 'th'); b.innerHTML = mine ? T('LAST!') : T('Catch!');
    if (!mine) { const [x, y] = seatXY(i); b.style.left = Math.max(78, Math.min(W - 78, x)) + 'px'; b.style.top = y + 104 + 'px' } b.onclick = hit; el.felt.append(b); return b;
  }
  async function lastWindow(i, id) {
    const p = g.players[i]; if (g.over || !p.open) return; const mine = i === ME;
    if (net) { // за живым столом окно закрывает только запись на сервере, поэтому у всех оно кончается одинаково
      if (!live(i) && E.says(p, g.br)) { await sleep(300); return show(E.act(g, { a: 'shout', who: i }), id) }
      const N = net, b = lastBtn(i, () => { b.disabled = true; N.send(ME, mine ? { a: 'shout' } : { a: 'snitch', on: i }) });
      const x = await N.next(q => (q.m.a === 'shout' && q.s === i) || (q.m.a === 'snitch' && q.s !== i && q.m.on === i) || q.m.a === 'time', dt => { if (dt > 2600 + ME * 300) N.send(ME, { a: 'time' }, 1) }); b.remove(); if (id !== run) return;
      if (x.m.a === 'shout') return show(E.act(g, { a: 'shout', who: i }), id); if (x.m.a === 'snitch') return show(E.act(g, { a: 'snitch', who: x.s, on: i }), id);
      const spy = g.players.find(q => !live(q.i) && q.i !== i && E.sees(q, g.br)); if (spy) return show(E.act(g, { a: 'snitch', who: spy.i, on: i }), id); return;
    }
    const says = !mine && E.says(p, Math.random), spy = g.players.find(q => q.bot && q.i !== i && E.sees(q, Math.random)); if (says) { await sleep(250 + Math.random() * 350); if (id === run) await show(E.act(g, { a: 'shout', who: i }), id); return }
    let hit = false; const b = lastBtn(i, () => { hit = true; if (win) { const w = win; win = null; w() } });
    await new Promise(r => { win = r; setTimeout(() => { if (win === r) { win = null; r() } }, (mine ? 2400 : 1700) / fast) }); b.remove(); if (id !== run) return;
    if (hit) return show(E.act(g, mine ? { a: 'shout', who: ME } : { a: 'snitch', who: ME, on: i }), id); if (spy) return show(E.act(g, { a: 'snitch', who: spy.i, on: i }), id);
  }

  async function start(opt) {
    o = opt; ME = o.me || 0; net = o.net || null; st = root.LIVE ? root.LIVE.tally() : {}; const id = ++run; fast = 1; sel = []; want = null; wild = null; win = null; shown = 1; z = 10; cards = new Map(); $('layer').innerHTML = '';
    g = E.create({ seed: o.seed, cap: o.cap, players: o.players }); mood = o.players.map(() => 'idle'); slots = o.players.map(() => []); $('home').hidden = true; $('game').hidden = false; build(); size(); faces(); heatNow(); who(-1); $('now').style.visibility = 'hidden';
    const hands = g.players.map(p => p.hand.slice()); g.players.forEach(p => p.hand = []); // раздача по одной
    for (let k = 0; k < E.HAND; k++) for (let j = 0; j < 4; j++) { const i = (ME + j) % 4; if (hands[i][k] == null) continue; g.players[i].hand.push(hands[i][k]); deal1(i, hands[i][k]); layout(); counts(); if (j % 2) S.play('deal'); await sleep(38); if (id !== run) return }
    const first = g.pile[0], d = node(first), [x, y] = deckXY(), [px] = pileXY(); jump(d, () => put(d, x, y, 0, 1, 15, false)); d.className = 'c pl'; d.dataset.r = 4; put(d, px, y, 4, 1, ++z, true); S.play('drop'); await sleep(420); if (id !== run) return;
    $('now').style.visibility = ''; suitNow(); who(g.turn); let taught = o.teach ? 0 : 9;
    while (!g.over && id === run) {
      const a = g.turn; let m; if (net) fast = net.behind() > 1 ? 14 : 1;
      if (a === ME) {
        S.play('mine'); const p = new Promise(r => want = r), L = E.legal(g); acts(); layout();
        say(L.pass ? T('Play it or keep it') : g.pend ? T('Answer with + or take {n}', { n: g.pend }) : !L.play.length ? T('No match: take a card') : T('Your turn'));
        if (taught < 3) tip([T('Match the suit or the number. Glowing cards fit.'), T('Same numbers can drop together. Three or more turn up the heat!'), T('Heat ×2 doubles the bank. Play it when you are ahead.')][taught++]);
        if (net) { const N = net, w = N.turn(a), clock = setInterval(() => { const l = Math.ceil(N.left()); if (want && l <= 9) say(T('Your turn') + ' · ' + Math.max(0, l)) }, 500); p.then(q => N.send(ME, q)); m = (await w).m; clearInterval(clock); want = null; if (wild) { wild.remove(); wild = null } } else m = await p; if (id !== run) return; tip(''); acts();
      } else if (net && live(a)) { who(a); m = (await net.turn(a)).m; if (id !== run) return } else { who(a); await sleep(g.drawn >= 0 ? 380 : 620 + Math.random() * 640); if (id !== run) return; m = E.think(E.view(g, a), g.br) }
      if (m.a === 'auto') m = E.think(E.view(g, a), g.br); const ev = E.act(g, m); if (!ev) continue; if (a === ME && root.LIVE) root.LIVE.note(st, ev, E.DECK); await show(ev, id); if (id !== run) return; layout(); await lastWindow(a, id); if (id !== run) return;
    }
    if (id !== run) return; await sleep(500); if (id === run) o.onEnd(g.result, g, st);
  }
  function tip(t) { const q = el.felt.querySelector('.tip'); if (q) q.remove(); if (!t) return; const d = document.createElement('div'); d.className = 'tip'; d.textContent = t; el.felt.append(d) }
  function stop() { run++; if (net) net.close(); net = null; want = null; win = null; wild = null; fire.set(0); $('layer').innerHTML = ''; $('game').hidden = true; $('game').innerHTML = ''; el = {}; $('home').hidden = false }
  addEventListener('resize', () => { if (!$('game').hidden) size() });
  root.GAME = { start, stop, esc, num, tap, give, take, get g() { return g }, get want() { return want }, get sel() { return sel }, speed(x) { fast = x } };
})(window);
