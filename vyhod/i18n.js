// «Выход»: переводы интерфейса.
// Ключ перевода — сама русская строка: T('Уровень {n}', {n: 5}). Русский — исходный язык, словаря у него нет.
// Словарь языка лежит в lang/<код>.js и подключается сразу после этого файла (до кода игры).
// Язык: выбор игрока (localStorage 'vyhod.lang') → язык системы → английский.
// Проверка полноты словарей: node tests/check-i18n.js
(function (root) {
  'use strict';
  // Языки по крупным рынкам игр в Google Play; названия — на самих языках, для переключателя
  const LANGS = {
    en: 'English', ru: 'Русский', uz: 'Oʻzbekcha', es: 'Español', 'pt': 'Português', fr: 'Français', de: 'Deutsch',
    it: 'Italiano', tr: 'Türkçe', ar: 'العربية', hi: 'हिन्दी', bn: 'বাংলা', ur: 'اردو', fa: 'فارسی', he: 'עברית',
    id: 'Bahasa Indonesia', ms: 'Bahasa Melayu', vi: 'Tiếng Việt', th: 'ไทย', fil: 'Filipino', ja: '日本語', ko: '한국어',
    'zh-CN': '简体中文', 'zh-TW': '繁體中文', pl: 'Polski', uk: 'Українська', nl: 'Nederlands', sv: 'Svenska', nb: 'Norsk',
    da: 'Dansk', fi: 'Suomi', cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', ro: 'Română', bg: 'Български', el: 'Ελληνικά',
    sr: 'Српски', hr: 'Hrvatski', lt: 'Lietuvių', lv: 'Latviešu', et: 'Eesti', kk: 'Қазақша', ky: 'Кыргызча', az: 'Azərbaycanca',
    ka: 'ქართული', hy: 'Հայերեն', sw: 'Kiswahili', ta: 'தமிழ்', te: 'తెలుగు', mr: 'मराठी'
  };
  const RTL = { ar: 1, he: 1, fa: 1, ur: 1 };
  const KEY = 'vyhod.lang';

  function norm(tag) { // системный код → наш
    let c = String(tag || '').toLowerCase().replace('_', '-');
    if (/^zh-(tw|hk|mo)|^zh-hant/.test(c)) return 'zh-TW';
    if (c.startsWith('zh')) return 'zh-CN';
    c = c.split('-')[0];
    return { iw: 'he', in: 'id', tl: 'fil', no: 'nb', nn: 'nb', pt: 'pt' }[c] || c;
  }
  function pick() {
    let s = null; try { s = root.localStorage.getItem(KEY) } catch (_) {}
    if (s && LANGS[s]) return s;
    const nav = root.navigator || {};
    for (const t of (nav.languages && nav.languages.length ? nav.languages : [nav.language])) { const c = norm(t); if (LANGS[c]) return c }
    return 'en';
  }
  const lang = pick();
  let dict = {};
  // русские формы для ходов и дней (у других языков — в словаре, поле _p)
  const RU_P = { move: { one: 'ход', few: 'хода', many: 'ходов', other: 'хода' }, day: { one: 'день', few: 'дня', many: 'дней', other: 'дня' } };
  let pr; try { pr = new Intl.PluralRules(lang === 'fil' ? 'fil' : lang) } catch (_) { pr = { select: () => 'other' } }

  function T(key, vars) {
    let s = lang === 'ru' ? key : (dict[key] != null ? dict[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
    return s;
  }
  function plural(n, word) {
    const forms = lang === 'ru' ? RU_P[word] : (dict._p && dict._p[word]) || {};
    const cat = lang === 'ru' ? new Intl.PluralRules('ru').select(n) : pr.select(n);
    return forms[cat] || forms.other || '';
  }
  // перевести статичную разметку: data-t (текст), data-t-title, data-t-aria, data-t-ph, data-t-label
  function apply(doc) {
    const de = doc.documentElement; de.lang = lang; de.dir = RTL[lang] ? 'rtl' : 'ltr';
    doc.title = T('Кубики: Выход');
    doc.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.textContent.trim()) });
    [['data-t-title', 'title'], ['data-t-aria', 'aria-label'], ['data-t-ph', 'placeholder'], ['data-t-label', 'data-label']].forEach(([m, a]) =>
      doc.querySelectorAll('[' + m + ']').forEach(e => { if (e.hasAttribute(a)) e.setAttribute(a, T(e.getAttribute(a))) }));
  }
  function set(code) { try { root.localStorage.setItem(KEY, code) } catch (_) {} root.location.reload() }
  // список языков: выбор перезагружает страницу на новом языке
  function picker() {
    const doc = root.document; let s = doc.getElementById('langS');
    if (!s) {
      s = doc.createElement('div'); s.className = 'sheet'; s.id = 'langS';
      const c = doc.createElement('div'); c.className = 'card'; c.style.maxHeight = '80vh';
      const h = doc.createElement('h2'); h.textContent = '🌐 ' + T('Язык');
      const l = doc.createElement('div'); l.style.cssText = 'overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px;touch-action:pan-y';
      ['pointerdown', 'touchstart', 'touchmove'].forEach(ev => l.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
      Object.keys(LANGS).sort((a, b) => a === lang ? -1 : b === lang ? 1 : 0).forEach(k => {
        const b = doc.createElement('button'); b.textContent = LANGS[k]; b.lang = k; b.dir = RTL[k] ? 'rtl' : 'ltr';
        if (k === lang) b.className = 'go'; b.onclick = () => k === lang ? (s.hidden = true) : set(k); l.appendChild(b);
      });
      const x = doc.createElement('button'); x.textContent = T('Закрыть'); x.onclick = () => s.hidden = true;
      c.append(h, l, x); s.appendChild(c); s.onclick = e => { if (e.target === s) s.hidden = true };
      doc.body.appendChild(s);
    }
    s.hidden = false;
  }
  root.I18N = { lang, LANGS, rtl: !!RTL[lang], T, plural, apply, picker, set, add(d) { dict = d }, norm };
  root.T = T;
  // словарь выбранного языка — синхронно, до кода игры
  if (lang !== 'ru' && root.document && root.document.readyState === 'loading') root.document.write('<script src="lang/' + lang + '.js"><\/script>');
})(typeof window !== 'undefined' ? window : globalThis);
