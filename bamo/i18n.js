// Bamo: переводы. Ключ — английская строка: T('Order: {f}', {f: …}). Английский — исходный язык, словаря у него нет.
// Словари: lang/<код>.js, каждый вызывает I18N.add('<код>', {...}). Название игры, ники не переводим.
// Язык: выбор игрока → язык системы → английский. Проверка полноты: node bamo/tests/check-i18n.js
(function (root) {
  'use strict';
  const LANGS = {
    en: 'English', ru: 'Русский', uz: 'Oʻzbekcha', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch', it: 'Italiano', tr: 'Türkçe', ar: 'العربية',
    hi: 'हिन्दी', bn: 'বাংলা', ur: 'اردو', fa: 'فارسی', he: 'עברית', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu', vi: 'Tiếng Việt', th: 'ไทย', fil: 'Filipino',
    ja: '日本語', ko: '한국어', 'zh-CN': '简体中文', 'zh-TW': '繁體中文', pl: 'Polski', uk: 'Українська', nl: 'Nederlands', sv: 'Svenska', nb: 'Norsk', da: 'Dansk',
    fi: 'Suomi', cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', ro: 'Română', bg: 'Български', el: 'Ελληνικά', sr: 'Српски', hr: 'Hrvatski', lt: 'Lietuvių',
    lv: 'Latviešu', et: 'Eesti', kk: 'Қазақша', ky: 'Кыргызча', az: 'Azərbaycanca', ka: 'ქართული', hy: 'Հայերեն', sw: 'Kiswahili', ta: 'தமிழ்', te: 'తెలుగు', mr: 'मराठी'
  };
  const RTL = { ar: 1, he: 1, fa: 1, ur: 1 }, KEY = 'bamo.lang', dicts = {};
  // словари, которые уже есть; список дописывает tools/langs.js
  const READY = /*READY*/['ru','uz','es','pt','fr','de','it','tr','ar','bn','ur','fa','he','id','ms','vi','th','fil','ja','zh-CN','zh-TW','pl','uk','nl','sv','nb','da','fi','cs','sk','hu','ro','bg','el','sr','hr','lt','lv','et','kk','ky','az','ka','hy','sw']/*END*/;
  const has = c => c === 'en' || READY.includes(c);
  function norm(tag) {
    let c = String(tag || '').toLowerCase().replace('_', '-');
    if (/^zh-(tw|hk|mo)|^zh-hant/.test(c)) return 'zh-TW'; if (c.startsWith('zh')) return 'zh-CN';
    c = c.split('-')[0]; return { iw: 'he', in: 'id', tl: 'fil', no: 'nb', nn: 'nb' }[c] || c;
  }
  function pick() {
    let s = null; try { s = root.localStorage.getItem(KEY) } catch (_) {}
    if (s && LANGS[s] && has(s)) return s;
    const nav = root.navigator || {};
    for (const t of (nav.languages && nav.languages.length ? nav.languages : [nav.language])) { const c = norm(t); if (LANGS[c] && has(c)) return c }
    return 'en';
  }
  let lang = pick();
  function T(key, v) { const d = dicts[lang]; let s = d && d[key] != null ? d[key] : key; if (v) s = s.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? v[k] : m); return s }
  function mark() { const de = root.document && root.document.documentElement; if (de) { de.lang = lang; de.dir = RTL[lang] ? 'rtl' : 'ltr' } }
  // смена языка без перезагрузки: словарь подгружается, потом экран перерисовывается
  function set(c, done) {
    const go = () => { lang = c; try { root.localStorage.setItem(KEY, c) } catch (_) {} mark(); done && done() };
    if (c === 'en' || dicts[c]) return go();
    const s = root.document.createElement('script'); s.src = 'lang/' + c + '.js'; s.onload = go; root.document.head.append(s);
  }
  let chosen = false; try { chosen = !!root.localStorage.getItem(KEY) } catch (_) {}
  const keep = () => { try { root.localStorage.setItem(KEY, lang) } catch (_) {} };
  // число и месяц словом; если телефон не знает языка, ставим цифрами
  const UZ = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  function day(t) { const x = new Date(t); if (lang === 'uz') return x.getDate() + '-' + UZ[x.getMonth()]; let s = ''; try { s = x.toLocaleDateString(lang === 'ar' || lang === 'fa' ? lang + '-u-nu-latn-ca-gregory' : lang, { day: 'numeric', month: 'long' }) } catch (_) {} return !s || /M\d\d/.test(s) ? x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') : s }
  root.I18N = { day, LANGS, fresh: !chosen, keep, READY, get lang() { return lang }, T, set, mark, norm, has, dicts, add(c, d) { dicts[c] = d } };
  root.T = T; mark();
  if (lang !== 'en' && root.document && root.document.readyState === 'loading' && !root.HOT_INLINE) root.document.write('<script src="lang/' + lang + '.js"><\/script>');
})(typeof window !== 'undefined' ? window : globalThis);
