// Снимки экранов Hot Four (Playwright): python3 -m http.server 8000 в корне, node hot/tools/shots.js → hot/shots/*.jpg и log.txt
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), OUT = path.join(__dirname, '..', 'shots'), sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(OUT, { recursive: true }); let bad = 0;
const SIZES = process.env.QUICK ? [['r', 393, 800]] : [['r', 393, 800], ['s', 360, 600], ['t', 412, 892]];
(async () => {
  const br = await chromium.launch();
  await Promise.all(SIZES.map(async ([nm, w, h]) => {
    const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'ru' }), p = await c.newPage(), err = e => { bad++; console.log(nm, 'ОШИБКА', e) };
    p.on('pageerror', e => err(e.stack.slice(0, 400))); p.on('console', m => m.type() === 'error' && !/favicon|ERR_|404/.test(m.text()) && err(m.text()));
    let n = 0; const shot = async t => { await p.screenshot({ path: path.join(OUT, `${nm}-${String(++n).padStart(2, '0')}-${t}.jpg`), type: 'jpeg', quality: 82 }) };
    const wide = async t => { const o = await p.evaluate(() => [...document.querySelectorAll('button,p,b,h2,em,small')].filter(e => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.tables') && (r.left < -1 || r.right > innerWidth + 1 || (e.scrollWidth > e.clientWidth + 2 && !/hidden/.test(getComputedStyle(e).overflowX) && e.clientWidth)) }).map(e => e.tagName + '.' + e.className + ':' + e.textContent.slice(0, 30)).slice(0, 6)); if (o.length) console.log(nm, t, 'не влезло:', o.join(' | ')) };
    await p.goto('http://localhost:8000/hot/index.html'); await p.waitForFunction(() => window.APP); await p.evaluate(() => { const P = APP.P, a = LIVE.got(P, LIVE.themeId(Date.now())); [0, 1, 2, 3, 4, 6].forEach((i, k) => a[i] = 1 + k % 3); P.dust = 14; P.games = 9; P.sup = { id: 'item', end: Date.now() + 2.4 * 36e5, left: 4 }; LIVE.ev(P, Date.now()).n = 17; APP.home() }); await sleep(900); await shot('home'); await wide('home');
    for (const s of ['rules', 'wheel', 'earn', 'settings', 'profile', 'looks', 'shop', 'album', 'events', 'league', 'friends', 'terms']) { await p.evaluate(s => { APP[s](s === 'looks' ? 'hero' : undefined) }, s); await sleep(350); await shot(s); await wide(s); await p.evaluate(() => document.querySelector('.veil').close()) }
    // партия: за меня ходит тот же расчёт, что у соперников
    await p.evaluate(() => { APP.P.coins = 3000; APP.P.games = 0; APP.P.sup.left = 9; document.getElementById('play').click() }); await sleep(1500); await shot('seek'); const seen = {}, T0 = Date.now(); let auto = 0;
    while (Date.now() - T0 < 120000) {
      const s = await p.evaluate(() => { const q = x => !!document.querySelector(x); return { want: !!GAME.want, big: q('.big1'), my: q('.lastb.my'), th: q('.lastb.th'), end: q('.end'), ice: q('.mk.ic1'), cb: q('.mk.cb'), bad: q('.mk.bad') } });
      for (const k of ['big', 'my', 'th', 'ice', 'cb', 'bad']) if (s[k] && !seen[k]) { seen[k] = 1; await sleep(k === 'big' ? 220 : 120); await shot(k) }
      if (s.my) await p.evaluate(() => { const b = document.querySelector('.lastb.my'); if (b) b.click() });
      if (s.end) { await sleep(1300); await shot('end'); await wide('end'); break }
      if (s.want) { await sleep(300); if (auto++ < 2) { await shot('turn'); await wide('turn') } await p.evaluate(() => { if (GAME.want) GAME.give(HOT.think(HOT.view(GAME.g, 0), Math.random)) }) }
      await sleep(60);
    }
    // большая рука, комбо и выбор масти: рука подложена
    await p.evaluate(() => { const C = HOT.create; HOT.create = o => { const g = C(o), D = HOT.DECK, all = D.map(c => c.id), top = all.find(i => D[i].s === 0 && D[i].n === 3); const pick = f => all.filter(i => i !== top && f(D[i])); const mine = [...pick(c => c.n === 5 && c.k === 'n').slice(0, 5), pick(c => c.k === 'mix')[0], pick(c => c.k === 'heat')[0], ...pick(c => c.k === 'p2').slice(0, 2), ...pick(c => c.n === 1 && c.k === 'n').slice(0, 3)]; const rest = all.filter(i => i !== top && !mine.includes(i)); g.players[0].hand = mine; [1, 2, 3].forEach((p, k) => g.players[p].hand = rest.splice(0, [2, 14, 7][k])); g.pile = [top]; g.deck = rest; g.suit = 0; g.turn = 0; window.MIX = mine[5]; return g }; HOT.create._ = 1; const H = HOT.HAND; APP.P.felt = 'ocean'; APP.P.back = 'wave'; document.getElementById('layer').innerHTML = ''; try { HOT.HAND = 14 } catch (_) {} APP.play(true, true) });
    await p.waitForFunction(() => GAME.want, null, { timeout: 20000 }).catch(() => err('нет хода с большой рукой')); await sleep(500); await shot('many'); await wide('many');
    const id = await p.evaluate(() => { const g = GAME.g; return g.players[0].hand.find(i => HOT.DECK[i].n === 5 && HOT.DECK[i].s === 0) }); if (id != null) { await p.evaluate(i => { GAME.tap(i) }, id); await sleep(400); await shot('combo') ; await p.evaluate(i => { GAME.tap(i) }, id) }
    await p.evaluate(() => { GAME.tap(MIX) }); await sleep(400); await shot('suits'); await wide('suits'); await c.close();
  }));
  await br.close(); console.log(bad ? 'ошибок: ' + bad : 'без ошибок'); process.exit(bad ? 1 : 0);
})();
