// Каждый язык на узком экране: главные окна и начало партии. Пишет, где текст не влез, и собирает снимки → bamo/shots-langs
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), OUT = path.join(__dirname, '..', 'shots-langs'), sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(OUT, { recursive: true }); let bad = 0; const src = fs.readFileSync(path.join(__dirname, '..', 'i18n.js'), 'utf8'), LG = ['en', ...JSON.parse(/READY\*\/(.*?)\/\*END/.exec(src)[1].replace(/'/g, '"'))], ONLY = process.env.LG ? process.env.LG.split(',') : null, Q = LG.filter(l => !ONLY || ONLY.includes(l));
(async () => {
  const br = await chromium.launch(), one = async l => {
    const c = await br.newContext({ viewport: { width: 360, height: 700 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: l }), p = await c.newPage(); p.on('pageerror', e => { bad++; console.log(l, 'ОШИБКА', e.message) });
    await p.addInitScript(l => { sessionStorage.setItem('bamo.intro', '1'); localStorage.setItem('bamo.lang', l); localStorage.setItem('bamo.v1', JSON.stringify({ nick: 'Nova', coins: 12400, gems: 85, games: 9, wins: 4, seen: 9e15, hello: 1 })) }, l);
    await p.goto('http://localhost:8000/bamo/index.html'); await p.waitForFunction(() => window.APP && window.I18N, null, { timeout: 15000 }); await sleep(700); let n = 0; const got = await p.evaluate(() => I18N.lang); if (got !== l) { bad++; console.log(l, 'язык не включился', got) }
    const shot = async t => {
      await p.screenshot({ path: path.join(OUT, `${l}-${String(++n).padStart(2, '0')}-${t}.jpg`), type: 'jpeg', quality: 72 });
      const o = await p.evaluate(() => { const r0 = [], W = innerWidth, top = document.querySelector('#layer > :last-child') || document.body; for (const e of top.querySelectorAll('button,p,b,h2,h3,em,small,span,u')) { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') continue; const scr = e.closest('.scr,.tables,.logo,.fan'); const t = (e.innerText || '').trim().slice(0, 40); if (!t) continue; if (!scr && (r.left < -1 || r.right > W + 1)) r0.push('край ' + e.tagName + '.' + e.className + ':' + t); else if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && !e.querySelector('.x10,.pct,.dot1,.ex,.lk')) r0.push('шире ' + e.tagName + '.' + e.className + ':' + t) } return [...new Set(r0)].slice(0, 8) }); if (o.length) console.log(l, t, o.join(' | '));
    }, open = async (t, f, a) => { await p.evaluate(f, a); await sleep(300); await shot(t); await p.evaluate(() => { document.getElementById('layer').innerHTML = '' }) };
    try {
      await shot('home');
      await p.evaluate(() => { META.friday = () => true; LIVE.pass(APP.P, Date.now()).s = 700 });
      await open('pass', () => { PASS.pass(); document.querySelector('.ps').closest('.bd').scrollTop = 0 }); await open('buy', () => { PASS.pass(); document.querySelector('[data-buy]').click() });
      for (const s of ['', 'cards', 'look:hat', 'toss', 'money']) await open('shop' + s.replace(':', ''), s => APP.shop(s || undefined), s);
      await open('menu', () => document.getElementById('set').click()); await open('cards', () => APP.cards()); await open('mail', () => MORE.mail()); await open('tour', () => MORE.tour()); await open('bag', () => MORE.bag()); await open('league', () => document.getElementById('lg0').click()); await open('events', () => document.getElementById('ev0').click()); await open('friends', () => document.getElementById('fr').click()); await open('wheel', () => APP.wheel());
      await p.evaluate(() => { APP.P.pairs = 0; document.getElementById('layer').innerHTML = ''; document.getElementById('play').click() }); await p.waitForFunction(() => GAME.want, null, { timeout: 25000 }); await sleep(400); await shot('game'); await p.evaluate(() => document.querySelectorAll('.seat')[2].click()); await sleep(350); await shot('toss');
      await p.evaluate(() => { const g = GAME.g, me = g.players[0]; const id = me.hand.find(i => HOT.fits ? HOT.fits(g, i) : true); g.players[0].hand = [me.hand.find(i => HOT.DECK[i].k === 'n') || id]; const D = HOT.DECK[g.players[0].hand[0]]; g.suit = D.s; GAME.give({ a: 'drop', ids: [g.players[0].hand[0]] }) }); await p.waitForSelector('.end', { timeout: 15000 }).then(async () => { await sleep(1300); await shot('end') }, () => console.log(l, 'итогов нет'));
    } catch (e) { bad++; console.log(l, 'ОШИБКА', e.message.slice(0, 200)) }
    await c.close();
  };
  await Promise.all(Array.from({ length: 6 }, async () => { while (Q.length) await one(Q.shift()) })); await br.close(); console.log(bad ? 'ошибок: ' + bad : 'без ошибок'); process.exit(bad ? 1 : 0);
})();
