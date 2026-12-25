// Правки Android-проекта после `cap add android`: свой плагин, разрешения, приёмники, AdMob, версия, иконка, названия на языках.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), app = path.join(root, 'android', 'app'), main = path.join(app, 'src', 'main'), res = path.join(main, 'res');
const rd = f => fs.readFileSync(f, 'utf8'), wr = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s) };

// 1. Код: свой плагин вместо заготовки
const java = path.join(main, 'java'); fs.rmSync(java, { recursive: true, force: true });
for (const f of fs.readdirSync(path.join(root, 'native'))) wr(path.join(java, 'uz', 'uyzo', 'namoz', f), rd(path.join(root, 'native', f)));

// 2. Манифест. Тестовый ID AdMob от Google; свой передаётся переменной ADMOB_APP_ID.
const ADMOB = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713';
const mf = path.join(main, 'AndroidManifest.xml'); let m = rd(mf);
if (!m.includes('gms.ads.APPLICATION_ID')) {
  m = m.replace('android:allowBackup="true"', 'android:allowBackup="false"'); // город не должен уходить в облачную копию
  m = m.replace('</application>', `
        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${ADMOB}"/>
        <receiver android:name=".AlarmReceiver" android:exported="false" android:directBootAware="true"/>
        <receiver android:name=".BootReceiver" android:exported="false" android:directBootAware="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED"/>
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED"/>
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED"/>
                <action android:name="android.intent.action.TIME_SET"/>
                <action android:name="android.intent.action.TIMEZONE_CHANGED"/>
                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED"/>
            </intent-filter>
        </receiver>
    </application>
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/>
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED"/>
    <uses-permission android:name="android.permission.VIBRATE"/>
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
    <uses-feature android:name="android.hardware.location" android:required="false"/>
    <uses-feature android:name="android.hardware.location.network" android:required="false"/>
    <uses-feature android:name="android.hardware.sensor.compass" android:required="false"/>`);
}
wr(mf, m);

// 3. Версия, пакет, подпись (ключ загрузки — только из переменных окружения, в репозитории его нет)
const gr = path.join(app, 'build.gradle'); let g = rd(gr);
const code = +(process.env.VERSION_CODE || 1), name = process.env.VERSION_NAME || '0.1.' + code;
g = g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, `versionName "${name}"`).replace(/namespace\s*=?\s*"[^"]*"/, 'namespace = "uz.uyzo.namoz"').replace(/applicationId "[^"]*"/, 'applicationId "uz.uyzo.namoz"');
if (process.env.UPLOAD_KEYSTORE && !g.includes('signingConfigs')) g = g.replace('buildTypes {', `signingConfigs {
        upload { storeFile file(System.getenv("UPLOAD_KEYSTORE")); storePassword System.getenv("UPLOAD_STORE_PASS"); keyAlias System.getenv("UPLOAD_ALIAS"); keyPassword System.getenv("UPLOAD_STORE_PASS") }
    }
    buildTypes {`).replace('release {', 'release {\n            signingConfig signingConfigs.upload');
if (!g.includes("noCompress")) g = g.replace('buildTypes {', "androidResources { noCompress += 'wav' }\n    buildTypes {");
wr(gr, g);

// 4. Картинки: иконка, значок в строке уведомлений, звук, заставка
const art = path.join(root, 'art', 'android');
for (const d of fs.readdirSync(art)) fs.cpSync(path.join(art, d), path.join(res, d), { recursive: true });
wr(path.join(res, 'values', 'ic_launcher_background.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0B4748</color>\n</resources>\n');
wr(path.join(res, 'drawable', 'ic_stat_namoz.xml'), `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
    <path android:fillColor="#FFFFFFFF" android:fillType="evenOdd" android:pathData="M12,1.500C7.5,4.5 5,8.5 5,13V22H19V13C19,8.5 16.5,4.5 12,1.500ZM7,20V13C7,9.5 8.8,6.4 12,4C15.2,6.4 17,9.5 17,13V20Z"/>
    <path android:fillColor="#FFFFFFFF" android:pathData="M8.5,18a3.5,3.5 0 0,1 7,0z"/>
</vector>
`);
for (const d of fs.readdirSync(res)) if (d.startsWith('drawable')) fs.rmSync(path.join(res, d, 'splash.png'), { force: true });
const st = path.join(res, 'values', 'styles.xml'); wr(st, rd(st).replace(/<style name="AppTheme.NoActionBarLaunch"[\s\S]*?<\/style>/, `<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">#0B4748</item>
        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>`));

// 5. Название под иконкой на языке телефона (словари приложения, ключ «Время намаза»); по умолчанию английское
const langDir = path.join(root, '..', 'namoz', 'lang'), names = { ru: 'Время намаза', en: 'Prayer Times' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, "\\'").replace(/"/g, '\\"');
const xml = n => `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="app_name">${esc(n)}</string>\n    <string name="title_activity_main">${esc(n)}</string>\n</resources>\n`;
for (const f of fs.readdirSync(langDir)) if (f.endsWith('.js')) { let d = null; vm.runInNewContext(rd(path.join(langDir, f)), { I18N: { add: x => d = x } }); if (d['Время намаза']) names[f.slice(0, -3)] = d['Время намаза'] }
const sf = path.join(res, 'values', 'strings.xml'); wr(sf, rd(sf).replace(/(<string name="(?:app_name|title_activity_main)">)[^<]*(<\/string>)/g, `$1${esc(names.en)}$2`));
const QUAL = { 'zh-CN': ['zh'], id: ['in'], fil: ['fil'] };
for (const [c, n] of Object.entries(names)) for (const q of QUAL[c] || [c]) wr(path.join(res, 'values-' + q, 'strings.xml'), xml(n));
console.log('Android готов: версия', name, '(' + code + '), AdMob', ADMOB, ', названий', Object.keys(names).length);
