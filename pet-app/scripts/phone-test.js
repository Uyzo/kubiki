// Проба APK на эмуляторе: первый питомец, кормление, ссылка-приглашение, виджет. node phone-test.js <apk> <папка отчёта>
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), [apk, out] = process.argv.slice(2), PK = 'uz.uyzo.petduo'; fs.mkdirSync(out, { recursive: true });
const adb = (...a) => { try { return execFileSync('adb', a, { encoding: 'buffer', maxBuffer: 5e7, timeout: 60000 }) } catch (e) { return Buffer.from('ERR ' + e.message) } }, sh = s => adb('shell', s).toString(), wait = ms => execFileSync('sleep', [String(ms / 1000)]);
const log = [], say = m => { log.push(m); console.log(m) }; let n = 0; const shot = name => fs.writeFileSync(`${out}/${String(++n).padStart(2, '0')}-${name}.png`, adb('exec-out', 'screencap', '-p'));
const dump = () => { sh('uiautomator dump /sdcard/u.xml'); return sh('cat /sdcard/u.xml') };
function tap(re, tries = 6) { for (let i = 0; i < tries; i++) { const x = dump(); for (const m of x.matchAll(/<node [^>]*>/g)) { const t = (m[0].match(/ text="([^"]*)"/) || [])[1] || '', d = (m[0].match(/content-desc="([^"]*)"/) || [])[1] || '', b = m[0].match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/); if (b && (re.test(t) || re.test(d))) { sh(`input tap ${(+b[1] + +b[3]) >> 1} ${(+b[2] + +b[4]) >> 1}`); return true } } wait(1500) } say('НЕ НАШЁЛ ' + re); return false }
const alive = m => { const p = sh('pidof ' + PK).trim(); say(`${m}: ${p ? 'работает' : 'УПАЛО'}`) };
say(adb('install', '-r', '-g', apk).toString().trim()); sh('logcat -c'); sh(`am start -n ${PK}/.MainActivity`); wait(9000); shot('start'); alive('запуск');
tap(/^Take home$/); wait(2000); tap(/^That.s your name|^That&#39;s|name!$/); wait(4000); shot('home'); alive('питомец');
tap(/^Food/); wait(1500); shot('food'); tap(/Free/i); wait(1500); shot('eat'); wait(3000);
tap(/^Settings$/); wait(1500); shot('settings'); tap(/Home screen widget/); wait(3500); shot('pin'); tap(/Add automatically|Add to home|^Add$/i, 3); wait(2500); sh('input keyevent HOME'); wait(3500); shot('widget'); if (!/petduo/.test(sh('dumpsys appwidget'))) say('виджета нет в системе'); else say('виджет зарегистрирован: ' + ((sh('dumpsys appwidget').match(/Widgets:[\s\S]*?petduo/) || []).length ? 'стоит на экране' : 'есть провайдер'));
sh('am start -a android.intent.action.VIEW -d "petduo://j/ABCD2345"'); wait(5000); shot('invite'); alive('ссылка');
const jobs = sh('dumpsys jobscheduler ' + PK); say('фоновая проверка: ' + (/petduo/.test(jobs) && /SystemJobService/.test(jobs) ? 'запланирована' : 'не найдена'));
const lc = sh('logcat -d'); fs.writeFileSync(out + '/logcat.txt', lc.split('\n').filter(l => /petduo|AndroidRuntime|Capacitor|chromium|PetWid/i.test(l)).slice(-400).join('\n')); say(/FATAL EXCEPTION[\s\S]{0,300}petduo/.test(lc) ? 'ЕСТЬ ПАДЕНИЕ, см. logcat.txt' : 'падений нет'); fs.writeFileSync(out + '/report.txt', log.join('\n'));
