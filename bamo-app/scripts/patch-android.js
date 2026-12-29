// Правки Android-проекта после `cap add`: номер версии, иконка, только вертикально.
'use strict';
const fs = require('fs'), path = require('path'), app = path.join(__dirname, '..', 'android', 'app');
const mf = path.join(app, 'src', 'main', 'AndroidManifest.xml'); let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('screenOrientation')) m = m.replace(/<activity/, '<activity\n            android:screenOrientation="portrait"'); 
const AD = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713'; // тестовое приложение AdMob от Google, перед магазином заменить на своё
if (!m.includes('com.google.android.gms.ads.APPLICATION_ID')) m = m.replace(/<application([^>]*)>/, `<application$1>\n        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${AD}"/>`);
// возврат после входа через Google: адрес uz.uyzo.bamo://auth открывает игру
if (!m.includes('uz.uyzo.bamo')) m = m.replace(/<\/activity>/, '    <intent-filter>\n                <action android:name="android.intent.action.VIEW" />\n                <category android:name="android.intent.category.DEFAULT" />\n                <category android:name="android.intent.category.BROWSABLE" />\n                <data android:scheme="uz.uyzo.bamo" android:host="auth" />\n            </intent-filter>\n        </activity>');
if (!m.includes('android:host="auth"')) throw new Error('нет адреса возврата после входа');
fs.writeFileSync(mf, m);
const gr = path.join(app, 'build.gradle'); let g = fs.readFileSync(gr, 'utf8'); const code = +(process.env.VERSION_CODE || 1), name = process.env.VERSION_NAME || '0.1.' + code;
fs.writeFileSync(gr, g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, 'versionName "' + name + '"'));
const res = path.join(app, 'src', 'main', 'res'), art = path.join(__dirname, '..', 'art', 'android'); // иконку рисует scripts/make-icons.py
for (const d of fs.readdirSync(art)) for (const f of fs.readdirSync(path.join(art, d))) { fs.mkdirSync(path.join(res, d), { recursive: true }); fs.copyFileSync(path.join(art, d, f), path.join(res, d, f)) }
fs.mkdirSync(path.join(res, 'values'), { recursive: true });
fs.writeFileSync(path.join(res, 'values', 'ic_launcher_background.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#4A1A8C</color>\n</resources>\n');
console.log('Android: версия', name, '(' + code + '), иконка готова');
