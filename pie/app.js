// Pie or Lie: главный экран, правила, итог партии, сохранение
(function (root) {
  'use strict';
  const A = root.ART, G = root.GAME, S = root.SND, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id), esc = G.esc, KEY = 'pie.v1';
  let P = { hero: 'crumb', thr: 'pie', level: 1, games: 0, wins: 0, snd: 1 };
  try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (_) {} };
  S.set(!!P.snd); addEventListener('pointerdown', () => S.wake(), { once: true });
  const LV = ['', 'Easy bots', 'Clever bots', 'Sharp bots'];
  const logo = '<h1 class="logo" aria-label="Pie or Lie"><u>PIE</u> <span style="font-size:.5em">or</span> <i>LIE</i></h1>';

  function home() {
    const ids = Object.keys(A.HERO), k = ids.indexOf(P.hero), at = d => ids[(k + d + ids.length) % ids.length];
    $('home').innerHTML = `<div class="awn"></div>${logo}<div class="crowd">${A.hero(at(1), 'smug')}${A.hero(P.hero, 'happy')}${A.hero(at(2), 'worry', '#fff6e6')}</div>
<div class="stack"><button class="big red" id="play">${T('Play')}</button><div class="two"><button id="lv">${T(LV[P.level])}</button><button id="hero">${T('Character')}</button></div>
<div class="two"><button id="rul">${T('Rules')}</button><button id="snd">${P.snd ? T('Sound on') : T('Sound off')}</button></div><button id="lng">${root.I18N.LANGS[root.I18N.lang]}</button></div>`;
    $('play').onclick = play; $('rul').onclick = rules; $('lng').onclick = langs;
    $('lv').onclick = () => { P.level = P.level % 3 + 1; save(); S.play('tap'); home() };
    $('snd').onclick = () => { P.snd = P.snd ? 0 : 1; S.set(!!P.snd); save(); S.play('tap'); home() };
    $('hero').onclick = pickHero;
  }
  function sheet(html, lock) {
    const v = document.createElement('div'); v.className = 'veil'; v.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`;
    v.addEventListener('click', e => { if ((!lock && e.target === v) || e.target.closest('[data-x]')) v.remove() }); $('layer').append(v); return v;
  }
  const close = () => `<button data-x>${T('Close')}</button>`;
  function rules() {
    const li = (i, t) => `<li>${i}<span>${t}</span></li>`;
    sheet(`<h2>${T('Rules')}</h2><ul class="rules">${li(A.icon('cherry'), T('The round has an order, for example Cherry. Serve 1–3 cards face down and say they all match.'))}${li(A.hero('dill', 'worry'), T('Next player: serve too, or shout LIE! Watch the faces.'))}${li(A.thr('pie'), T('Caught lying? Push one button for each wrong card. Accused for nothing? Push one yourself.'))}${li('<span class="dome" style="--c:#ff5d7f;border:3px solid #2a1330;display:block"></span>', T('One of your six buttons hides a pie. Get pied and you are out. The last clean face wins.'))}${li(A.icon('gold'), T('The star fits any order.'))}${li(A.icon('flip'), T('Reverse: the turn goes back.'))}${li(A.icon('peek'), T('Peek: secretly see the last served cards.'))}${li(A.icon('swap'), T('New order: pick another filling.'))}</ul><p>${T('Serve your whole hand and be believed: one pushed button is fresh again. From round 4 every penalty is one button more.')}</p>${close()}`);
  }
  function langs() {
    const I = root.I18N, v = sheet(`<h2>${T('Language')}</h2><div class="two">${Object.keys(I.LANGS).filter(I.has).map(c => `<button data-l="${c}" lang="${c}" class="${c === I.lang ? 'sun' : ''}">${I.LANGS[c]}</button>`).join('')}</div>${close()}`);
    v.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) I.set(b.dataset.l, () => { v.remove(); home() }) });
  }
  function pickHero() {
    const v = sheet(`<h2>${T('Character')}</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${Object.keys(A.HERO).map(h => `<button data-h="${h}" class="${h === P.hero ? 'sun' : ''}" style="padding:8px 4px;font-size:14px">${A.hero(h, 'idle')}${A.HERO[h].name}</button>`).join('')}</div><h2>${T('Your throw')}</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${Object.keys(A.THROW).map(h => `<button data-t="${h}" class="${h === P.thr ? 'sun' : ''}" style="padding:8px 4px;font-size:13px">${A.thr(h)}${A.THROW[h].name}</button>`).join('')}</div>${close()}`);
    v.addEventListener('click', e => { const b = e.target.closest('[data-h],[data-t]'); if (!b) return; if (b.dataset.h) P.hero = b.dataset.h; else P.thr = b.dataset.t; save(); S.play('tap'); const k = b.dataset.h ? '[data-h]' : '[data-t]'; v.querySelectorAll(k).forEach(x => x.classList.toggle('sun', x === b)); home() });
  }
  function play() {
    S.play('tap'); const ids = Object.keys(A.HERO).filter(h => h !== P.hero), thr = Object.keys(A.THROW), pick = a => a.splice(Math.floor(Math.random() * a.length), 1)[0];
    const bots = [0, 1, 2].map(i => { const h = pick(ids), lv = Math.max(1, Math.min(3, P.level + (i === 2 && P.level === 1 ? 1 : i === 0 && P.level === 3 ? -1 : 0))); return { name: A.HERO[h].name, hero: h, thr: thr[Math.floor(Math.random() * thr.length)], bot: true, level: lv } });
    G.start({ seed: Math.floor(Math.random() * 4294967296), teach: P.games < 2, players: [{ name: T('You'), hero: P.hero, thr: P.thr }].concat(bots), onEnd: end, onQuit: q => { const v = sheet(`<h2>${T('Leave the match?')}</h2><div class="two"><button data-x>${T('Stay')}</button><button class="red" data-q>${T('Leave')}</button></div>`); v.querySelector('[data-q]').onclick = () => { q(); home() } } });
  }
  function end(r) {
    P.games++; if (r.place === 1) P.wins++; save(); S.play(r.place === 1 ? 'win' : 'lose');
    const w = r.place === 1; sheet(`<div style="height:150px;display:flex;justify-content:center">${A.hero(P.hero, w ? 'happy' : 'worry', w ? '' : '#fff6e6').replace('class="hero"', 'class="hero" style="width:auto;height:150px"')}</div><h2>${w ? T('Clean face! You win') : T('Place {n} of 4', { n: r.place })}</h2><p>${w ? T('Everyone else is covered in pie.') : T('Pie suits you. Take revenge?')}</p><button class="big red" id="again">${w ? T('Play again') : T('Revenge!')}</button><button id="toHome">${T('Home')}</button>`, true);
    $('again').onclick = play; $('toHome').onclick = () => { G.stop(); home() };
  }
  root.APP = { rules, home, play, get P() { return P } };
  home();
})(window);
