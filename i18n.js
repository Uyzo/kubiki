// «Кубики»: переводы интерфейса. Устроено так же, как в «Выходе» (vyhod/i18n.js).
// Ключ перевода — сама русская строка: T('Рекорд: {n}', {n: 5}). Русский — исходный язык, словаря у него нет.
// Словарь языка лежит в lang/<код>.js и подключается сразу после этого файла (до кода игры).
// Язык: выбор игрока (localStorage 'kubiki.lang') → язык системы → английский.
// Проверка полноты словарей: node tests/check-i18n.js
(function (root) {
  'use strict';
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
  const KEY = 'kubiki.lang';

  function norm(tag) { // системный код → наш
    let c = String(tag || '').toLowerCase().replace('_', '-');
    if (/^zh-(tw|hk|mo)|^zh-hant/.test(c)) return 'zh-TW';
    if (c.startsWith('zh')) return 'zh-CN';
    c = c.split('-')[0];
    return { iw: 'he', in: 'id', tl: 'fil', no: 'nb', nn: 'nb' }[c] || c;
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

  function T(key, vars) {
    let s = lang === 'ru' ? key : (dict[key] != null ? dict[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
    return s;
  }
  // перевести статичную разметку: data-t (текст), data-t-aria (aria-label)
  function apply(doc) {
    const de = doc.documentElement; de.lang = lang; de.dir = RTL[lang] ? 'rtl' : 'ltr';
    doc.title = T('Кубики');
    doc.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.textContent.trim()) });
    doc.querySelectorAll('[data-t-aria]').forEach(e => { e.setAttribute('aria-label', T(e.getAttribute('aria-label'))) });
  }
  // короткая дата на языке игрока: «25 дек.», «Dec 25»
  function date(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    try { return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d)) } catch (_) { return d + '.' + m }
  }
  function set(code) { try { root.localStorage.setItem(KEY, code) } catch (_) {} root.location.reload() }
  root.I18N = { lang, LANGS, RTL, rtl: !!RTL[lang], T, apply, date, set, add(d) { dict = d }, norm };
  root.T = T;
  // словарь выбранного языка — синхронно, до кода игры
  if (lang !== 'ru' && root.document && root.document.readyState === 'loading') root.document.write('<script src="lang/' + lang + '.js"><\/script>');
})(typeof window !== 'undefined' ? window : globalThis);
