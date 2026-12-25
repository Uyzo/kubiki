// «Время намаза»: переводы. Ключ — русская строка: T('через {n} мин', {n: 5}). Русский — исходный язык, словаря у него нет.
// Словарь языка: lang/<код>.js, подключается сразу после этого файла. Полнота: node namoz/tests/check-i18n.js
(function (root) {
  'use strict';
  const LANGS = {
    uz: 'Oʻzbekcha', ru: 'Русский', en: 'English', ar: 'العربية', tr: 'Türkçe', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu',
    ur: 'اردو', bn: 'বাংলা', fa: 'فارسی', hi: 'हिन्दी', kk: 'Қазақша', ky: 'Кыргызча', tg: 'Тоҷикӣ', tk: 'Türkmençe', az: 'Azərbaycanca',
    tt: 'Татарча', ps: 'پښتو', ku: 'Kurdî', ha: 'Hausa', so: 'Soomaali', sw: 'Kiswahili', am: 'አማርኛ', sq: 'Shqip', bs: 'Bosanski',
    fr: 'Français', de: 'Deutsch', es: 'Español', pt: 'Português', it: 'Italiano', nl: 'Nederlands', sv: 'Svenska', nb: 'Norsk',
    da: 'Dansk', fi: 'Suomi', pl: 'Polski', uk: 'Українська', bg: 'Български', sr: 'Српски', ro: 'Română', el: 'Ελληνικά', ka: 'ქართული',
    ta: 'தமிழ்', te: 'తెలుగు', ml: 'മലയാളം', mr: 'मराठी', th: 'ไทย', fil: 'Filipino', vi: 'Tiếng Việt', 'zh-CN': '简体中文', ja: '日本語', ko: '한국어'
  };
  const RTL = { ar: 1, fa: 1, ur: 1, ps: 1 }, KEY = 'namoz.lang';
  // Месяцы хиджры по-русски; у других языков — поле _h в словаре
  const RU_H = ['мухаррам', 'сафар', 'раби аль-авваль', 'раби ас-сани', 'джумада аль-уля', 'джумада ас-сани', 'раджаб', 'шаабан', 'рамадан', 'шавваль', 'зуль-каада', 'зуль-хиджа'];
  function norm(tag) {
    let c = String(tag || '').toLowerCase().replace('_', '-');
    if (c.startsWith('zh')) return 'zh-CN';
    c = c.split('-')[0];
    return { in: 'id', tl: 'fil', no: 'nb', nn: 'nb', hr: 'bs', kmr: 'ku' }[c] || c;
  }
  function pick() {
    let s = null; try { s = root.localStorage.getItem(KEY) } catch (_) {}
    if (s && LANGS[s]) return s;
    const nav = root.navigator || {};
    for (const t of (nav.languages && nav.languages.length ? nav.languages : [nav.language])) { const c = norm(t); if (LANGS[c]) return c }
    return 'en';
  }
  const lang = pick(); let dict = {};
  function T(key, vars) {
    let s = lang === 'ru' ? key : (dict[key] != null ? dict[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
    return s;
  }
  function apply(doc) {
    doc.documentElement.lang = lang; doc.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr'; doc.title = T('Время намаза');
    doc.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.textContent.trim()) });
    [['data-t-aria', 'aria-label'], ['data-t-ph', 'placeholder']].forEach(([m, a]) => doc.querySelectorAll('[' + m + ']').forEach(e => e.setAttribute(a, T(e.getAttribute(a)))));
  }
  const loc = lang + '-u-ca-gregory-nu-latn';
  // Во встроенном браузере Android нет дат для узбекского, казахского, татарского и ещё десятка языков («2027 M01»), поэтому их месяцы и дни недели — в словарях: _m, _w, _ws, _d
  const df = (o, tz) => {
    o = Object.assign({ timeZone: tz || 'UTC' }, o);
    if (o.weekday === 'short' && dict._ws) return { format: t => dict._ws[new Date(t).getUTCDay()] };
    if (dict._m && o.month) return { format: t => { t = new Date(t); const m = dict._m[t.getUTCMonth()]; if (o.year) return m + ' ' + t.getUTCFullYear(); const s = dict._d.replace('{d}', t.getUTCDate()).replace('{m}', m); return o.weekday ? dict._w[t.getUTCDay()] + (RTL[lang] ? '، ' : ', ') + s : s } };
    try { return new Intl.DateTimeFormat(loc, o) } catch (_) { return new Intl.DateTimeFormat('en-u-nu-latn', o) }
  };
  const hmonth = m => (lang === 'ru' ? RU_H : dict._h || RU_H)[m - 1];
  root.I18N = { lang, LANGS, rtl: !!RTL[lang], T, apply, df, hmonth, norm, set(c) { try { root.localStorage.setItem(KEY, c) } catch (_) {} root.location.reload() }, add(d) { dict = d } };
  root.T = T;
  if (lang !== 'ru' && root.document && root.document.readyState === 'loading') root.document.write('<script src="lang/' + lang + '.js"><\/script>');
})(typeof window !== 'undefined' ? window : globalThis);
