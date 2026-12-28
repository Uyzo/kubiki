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
fs.writeFileSync(path.join(res, 'values', 'ic_launcher_background.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#2B2420</color>\n</resources>\n');

// Название под иконкой одно на всех языках: Cubes: Exit (по просьбе владельца все названия игр — на английском)
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, "\\'").replace(/"/g, '\\"');
const NAME = 'Cubes: Exit';
const sf = path.join(res, 'values', 'strings.xml');
fs.writeFileSync(sf, fs.readFileSync(sf, 'utf8').replace(/(<string name="(?:app_name|title_activity_main)">)[^<]*(<\/string>)/g, `$1${esc(NAME)}$2`));
const names = { en: NAME };
console.log('Android: иконка и название на', Object.keys(names).length, 'языках');
