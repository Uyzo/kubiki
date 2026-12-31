// Bamo: свои игры студии. Ролик на весь экран вместо каждой второй рекламы между партиями и строка в меню.
// Показ ВЫКЛЮЧЕН, пока игра не вышла в Google Play. Включить можно двумя путями: on: true здесь (нужна новая сборка)
// или без сборки, на сервере: update bamo_conf set val = '["cubes"]' where key = 'promo'.
// Обратной рекламы нет: Bamo 18+, в играх от 13 её показывать нельзя. Next Salah здесь не показываем.
(function (root) {
  'use strict';
  const KEY = 'bamo.promo', DAY = 864e5, DAILY = 2, REST = 30 * DAY, store = id => 'https://play.google.com/store/apps/details?id=' + id + '&referrer=utm_source%3Dbamo%26utm_medium%3Dhouse';
  // чтобы добавить игру: ролик 4:5 без надписей (webm), последний кадр, значок 144×144 в папку promo и строка pitch в словари
  const LIST = {
    cubes: { on: false, name: 'Cubes: Exit', pitch: 'Slide the cubes out through the gates of their color', app: 'uz.uyzo.vyhod', dir: 'promo/cubes' },
    pie: { on: false, name: 'Pie or Lie', pitch: '', app: 'uz.uyzo.pieorlie', dir: '' }, // место на будущее: нет ролика и текста
    petwo: { on: false, name: 'Petwo', pitch: '', app: 'uz.uyzo.petduo', dir: '' }        // место на будущее
  };
  const T = (k, v) => root.T(k, v), P = () => (root.APP || {}).P || {}, test = /[?&]promo=(\w+)/.exec(root.location ? root.location.search : '');
  const mem = () => { try { return JSON.parse(root.localStorage.getItem(KEY)) || {} } catch (_) { return {} } }, keep = m => { try { root.localStorage.setItem(KEY, JSON.stringify(m)) } catch (_) {} };
  const live = id => { const x = LIST[id], c = (P().conf || {}).promo; return !!(x && x.dir && x.pitch && (x.on || (Array.isArray(c) && c.includes(id)) || (test && test[1] === id))) };
  const list = () => Object.keys(LIST).filter(live);
  // какую игру показать сейчас: не больше двух роликов в день, а открытую в магазине игру не показываем 30 дней
  function next(t) { const m = mem(), d = Math.floor(t / DAY); if (m.d === d && m.n >= DAILY) return null; const L = list().filter(id => !((m.go || {})[id] > t - REST)); return L.length ? L.sort((a, b) => ((m.at || {})[a] || 0) - ((m.at || {})[b] || 0))[0] : null }
  function open(id) { const m = mem(); (m.go = m.go || {})[id] = Date.now(); keep(m); try { root.open(store(LIST[id].app), '_blank') } catch (_) {} }
  let shut = null;
  function show(id) {
    const x = LIST[id], doc = root.document, S = root.SND, t = Date.now(), m = mem(), d = Math.floor(t / DAY); if (!x || !x.dir || shut) return Promise.resolve();
    m.n = m.d === d ? m.n + 1 : 1; m.d = d; (m.at = m.at || {})[id] = t; keep(m);
    return new Promise(res => {
      const w = doc.createElement('div'), calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion:reduce)').matches; w.className = 'prm'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', T('Ad') + ': ' + x.name);
      w.innerHTML = `<div class="pv" style="background-image:url(${x.dir}.jpg)">${calm ? '' : `<video src="${x.dir}.webm" playsinline preload="auto"></video>`}</div><i class="tag">${T('Ad')}</i><button class="rb px" aria-label="${T('Close')}">${root.ART.I.x}</button><div class="pt"><img src="${x.dir}-icon.jpg" alt="" width="64" height="64"><p><b>${x.name}</b><small>${T(x.pitch)}</small></p><button class="go big wide">${T('Open')}</button></div>`;
      const v = w.querySelector('video'), sound = !!P().snd; if (v) { v.muted = !sound; v.volume = .7; v.onerror = () => v.remove(); }
      const hide = () => { if (v) doc.hidden ? v.pause() : v.ended || v.play().catch(() => {}) };
      shut = () => { shut = null; doc.removeEventListener('visibilitychange', hide); if (v) { v.pause(); v.removeAttribute('src'); v.load() } w.remove(); S.hush(0); res() };
      w.querySelector('.px').onclick = () => { S.play('tap'); shut() }; w.querySelector('.go').onclick = () => { open(id); shut() }; doc.addEventListener('visibilitychange', hide);
      S.hush(1); doc.body.append(w); if (v) { const go = v.play(); if (go) go.catch(() => { v.muted = true; v.play().catch(() => {}) }) }
    });
  }
  // строка в меню, пока включённых игр нет, меню прежнее
  const rows = () => list().map(id => `<button class="rowb pmr" data-m="${id}"><img src="${LIST[id].dir}-icon.jpg" alt="" width="44" height="44"><p><b>${LIST[id].name}</b><small>${T(LIST[id].pitch)}</small></p><span class="more">${T('Open')}</span></button>`).join(''), menu = () => { const r = rows(); return r ? `<h3>${T('Our games')}</h3>${r}` : '' };
  root.PROMO = { LIST, list, next, show, open, menu, close: () => shut ? (shut(), true) : false };
})(typeof window !== 'undefined' ? window : globalThis);
