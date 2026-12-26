// Правки Android-проекта после `cap add`: реклама, версия, иконка, виджет, ссылка-приглашение, имя.
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), app = path.join(root, 'android', 'app'), main = path.join(app, 'src', 'main'), res = path.join(main, 'res'), nat = path.join(root, 'native');
const ADMOB = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713'; // тестовый ID Google, перед выходом в магазин заменить
const code = +(process.env.VERSION_CODE || 1), rd = f => fs.readFileSync(f, 'utf8'), wr = (f, t) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t) };
// манифест
const mf = path.join(main, 'AndroidManifest.xml'); let m = rd(mf);
m = m.replace(/<application([^>]*)>/, `<application$1>
        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${ADMOB}"/>
        <receiver android:name=".PetWidget" android:exported="false" android:label="@string/app_name">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/pet_widget"/>
        </receiver>`);
if (!m.includes('</activity>')) throw new Error('нет activity');
m = m.replace('</activity>', `    <intent-filter>
                <action android:name="android.intent.action.VIEW"/>
                <category android:name="android.intent.category.DEFAULT"/>
                <category android:name="android.intent.category.BROWSABLE"/>
                <data android:scheme="petduo" android:host="j"/>
            </intent-filter>
        </activity>`);
if (!m.includes('POST_NOTIFICATIONS')) m = m.replace('</manifest>', '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>\n</manifest>');
// вечернему напоминанию точность до минуты не нужна: без этого разрешения телефон не открывает лишних настроек
m = m.replace('</manifest>', '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove"/>\n</manifest>'); if (!m.includes('xmlns:tools')) m = m.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
m = m.replace(/(<activity[^>]*android:name="\.MainActivity"[^>]*?)(\s*>)/s, (a, x, y) => x.includes('screenOrientation') ? a : x + '\n            android:screenOrientation="portrait"' + y);
wr(mf, m);
// версия и WorkManager
const gr = path.join(app, 'build.gradle'); let g = rd(gr);
g = g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, `versionName "0.1.${code}"`).replace(/dependencies \{/, "dependencies {\n    implementation 'androidx.work:work-runtime:2.10.0'"); wr(gr, g);
// код виджета
const jd = path.join(main, 'java', 'uz', 'uyzo', 'petduo'); for (const f of ['MainActivity', 'PetWidgetPlugin', 'PetWidget', 'PetWorker', 'PetStore']) fs.copyFileSync(path.join(nat, f + '.java'), (fs.mkdirSync(jd, { recursive: true }), path.join(jd, f + '.java')));
for (const [f, d] of [['pet_widget.xml', 'xml'], ['widget_pet.xml', 'layout'], ['ic_stat_paw.xml', 'drawable']]) wr(path.join(res, d, f), rd(path.join(nat, f)));
// значки, картинка виджета и заставка (рисует scripts/make-icons.py). Заставка — цвет и картинка по центру: стандартную, что тянется на весь экран, убираем
for (const d of fs.readdirSync(res)) if (/^drawable/.test(d)) fs.rmSync(path.join(res, d, 'splash.png'), { force: true });
const art = path.join(root, 'art', 'android'); for (const d of fs.readdirSync(art)) { fs.mkdirSync(path.join(res, d), { recursive: true }); for (const f of fs.readdirSync(path.join(art, d))) fs.copyFileSync(path.join(art, d, f), path.join(res, d, f)) }
wr(path.join(res, 'values', 'petwo_colors.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="petwo_splash">#FFE9D2</color>\n</resources>\n');
wr(path.join(res, 'values', 'ic_launcher_background.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#F58453</color>\n</resources>\n');
console.log('Android: версия', code, '· AdMob', ADMOB);
