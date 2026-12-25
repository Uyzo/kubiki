// Petwo: переводы. Ключ — сама русская строка: T('Привет, {name}!', {name}). Русский — исходный, словаря у него нет.
// Словарь языка: lang/<код>.js, подключается сразу после этого файла. Язык: выбор игрока → язык системы → английский.
// Проверка полноты словарей: node pet-app/tests/check-i18n.js
(function (root) {
  'use strict';
  const LANGS = {
    en: 'English', ru: 'Русский', uz: 'Oʻzbekcha', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch',
    it: 'Italiano', tr: 'Türkçe', ar: 'العربية', hi: 'हिन्दी', bn: 'বাংলা', ur: 'اردو', fa: 'فارسی', he: 'עברית',
    id: 'Bahasa Indonesia', ms: 'Bahasa Melayu', vi: 'Tiếng Việt', th: 'ไทย', fil: 'Filipino', ja: '日本語', ko: '한국어',
    'zh-CN': '简体中文', 'zh-TW': '繁體中文', pl: 'Polski', uk: 'Українська', nl: 'Nederlands', sv: 'Svenska', nb: 'Norsk',
    da: 'Dansk', fi: 'Suomi', cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', ro: 'Română', bg: 'Български', el: 'Ελληνικά',
    sr: 'Српски', hr: 'Hrvatski', lt: 'Lietuvių', lv: 'Latviešu', et: 'Eesti', kk: 'Қазақша', ky: 'Кыргызча', az: 'Azərbaycanca',
    ka: 'ქართული', hy: 'Հայերեն', sw: 'Kiswahili', ta: 'தமிழ்', te: 'తెలుగు', mr: 'मराठी'
  };
  const RTL = { ar: 1, he: 1, fa: 1, ur: 1 }, KEY = 'pet.lang';
  function norm(tag) {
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
  const lang = pick(); let dict = {};
  const RU = { 'Например: уровень 12 слишком сложный': 'Например: игра «Ягоды» слишком сложная', 'Привет для {name}': '{name}: рисунки и приветы', 'Перестать растить с {name}': 'Перестать растить вместе ({name})' }; // fb.js общий с другими играми
  function T(key, vars) {
    let s = lang === 'ru' ? RU[key] || key : (dict[key] != null ? dict[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
    return s;
  }
  function set(code) { try { root.localStorage.setItem(KEY, code) } catch (_) {} root.location.reload() }
  // Название приложения и имя питомца по умолчанию — только здесь (ещё pet-app/capacitor.config.json берёт его при сборке)
  root.BRAND = 'Petwo'; root.PETNAME = { cat: 'Milo', dog: 'Buddy', giraffe: 'Gigi' };
  root.I18N = { lang, LANGS, rtl: !!RTL[lang], T, set, add(d) { dict = d }, norm };
  root.T = T;
  if (root.document) {
    const de = root.document.documentElement; de.lang = lang; de.dir = RTL[lang] ? 'rtl' : 'ltr';
    if (lang !== 'ru' && root.document.readyState === 'loading') root.document.write('<script src="lang/' + lang + '.js"><\/script>');
  }
})(typeof window !== 'undefined' ? window : globalThis);
