// Правки Android-проекта после `cap add/sync`: идентификатор приложения AdMob и номер версии.
'use strict';
const fs = require('fs'), path = require('path');
const app = path.join(__dirname, '..', 'android', 'app');
// Тестовое приложение AdMob от Google. Перед выходом в магазин заменить на своё (AdMob → Приложения → ID приложения).
const ADMOB_APP_ID = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713';
const mf = path.join(app, 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  m = m.replace(/<application([^>]*)>/, `<application$1>\n        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${ADMOB_APP_ID}"/>`);
}
// вибрация при исчезновении линий; игра только вертикальная
if (!m.includes('android.permission.VIBRATE')) m = m.replace(/<\/manifest>/, '    <uses-permission android:name="android.permission.VIBRATE"/>\n</manifest>');
if (!m.includes('android:screenOrientation')) m = m.replace(/<activity\b/, '<activity\n            android:screenOrientation="portrait"');
fs.writeFileSync(mf, m);
const gr = path.join(app, 'build.gradle');
let g = fs.readFileSync(gr, 'utf8');
const code = +(process.env.VERSION_CODE || 1), name = process.env.VERSION_NAME || '0.1.' + code;
g = g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, 'versionName "' + name + '"');
fs.writeFileSync(gr, g);
console.log('Android: AdMob', ADMOB_APP_ID, '· версия', name, '(' + code + ')');

// Иконка: готовые картинки из art/android (их рисует scripts/make-icons.py), фон адаптивной иконки — цвет поля
const res = path.join(app, 'src', 'main', 'res'), art = path.join(__dirname, '..', 'art', 'android');
for (const d of fs.readdirSync(art)) for (const f of fs.readdirSync(path.join(art, d))) {
  fs.mkdirSync(path.join(res, d), { recursive: true }); fs.copyFileSync(path.join(art, d, f), path.join(res, d, f));
}
fs.mkdirSync(path.join(res, 'values'), { recursive: true });
fs.writeFileSync(path.join(res, 'values', 'ic_launcher_background.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FF9A2E</color>\n</resources>\n');

// Название под иконкой на языке телефона: из словарей игры (ключ «Кубики»); по умолчанию — английское
const vm = require('vm'), langDir = path.join(__dirname, '..', '..', 'lang');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, "\\'").replace(/"/g, '\\"');
const strings = n => `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="app_name">${esc(n)}</string>\n    <string name="title_activity_main">${esc(n)}</string>\n</resources>\n`;
const QUAL = { 'zh-CN': ['zh-rCN', 'zh'], 'zh-TW': ['zh-rTW', 'zh-rHK'], he: ['iw', 'he'], id: ['in', 'id'], fil: ['tl', 'fil'] };
const names = { ru: 'Кубики' };
for (const f of fs.readdirSync(langDir)) if (f.endsWith('.js')) {
  let d = null; vm.runInNewContext(fs.readFileSync(path.join(langDir, f), 'utf8'), { I18N: { add: x => d = x } });
  names[f.slice(0, -3)] = d['Кубики'];
}
const sf = path.join(res, 'values', 'strings.xml');
let s = fs.readFileSync(sf, 'utf8').replace(/(<string name="(?:app_name|title_activity_main)">)[^<]*(<\/string>)/g, `$1${esc(names.en)}$2`);
fs.writeFileSync(sf, s);
for (const [code, n] of Object.entries(names)) for (const q of QUAL[code] || [code]) {
  fs.mkdirSync(path.join(res, 'values-' + q), { recursive: true }); fs.writeFileSync(path.join(res, 'values-' + q, 'strings.xml'), strings(n));
}
console.log('Android: иконка и название на', Object.keys(names).length, 'языках');
