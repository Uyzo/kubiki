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
