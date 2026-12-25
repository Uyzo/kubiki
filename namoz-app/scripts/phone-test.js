// Проверка напоминаний на настоящем Android (эмулятор): node phone-test.js app.apk папка-отчёта
// Управляет приложением через отладку WebView (Chrome DevTools), время смотрит в журнале системы.
'use strict';
const { execSync } = require('child_process'), fs = require('fs'), path = require('path');
const [, , APK, OUT] = process.argv, PKG = 'uz.uyzo.namoz'; fs.mkdirSync(OUT, { recursive: true });
const sh = (c, o) => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1e8, timeout: 180000, stdio: ['ignore', 'pipe', 'pipe'] }).trim() } catch (e) { if (o) return ''; return 'ERR ' + (e.stdout || '') + (e.stderr || '') } };
const adb = (c, o) => sh('adb ' + c, o), sl = s => new Promise(r => setTimeout(r, s * 1000));
const L = []; const log = (...a) => { const s = a.join(' '); L.push(s); console.log(s); fs.writeFileSync(path.join(OUT, 'report.txt'), L.join('\n') + '\n') };
const shot = n => { sh(`adb exec-out screencap -p > ${OUT}/${n}.png`) };
let ok = 0, bad = 0; const check = (n, c, d) => { c ? ok++ : bad++; log((c ? '✓ ' : '✗ ') + n + (d ? ' — ' + d : '')) };
async function js(code) { // выполнить код внутри приложения
  for (let k = 0; k < 20; k++) {
    try {
      const pid = adb(`shell pidof ${PKG}`, 1).split(' ')[0]; if (!pid) throw 0;
      adb(`forward tcp:9333 localabstract:webview_devtools_remote_${pid}`);
      const t = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(x => x.type === 'page' && /localhost/.test(x.url)); if (!t) throw 0;
      const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j });
      const r = await new Promise((r, j) => { ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id === 1) r(m) }; setTimeout(() => j(new Error('timeout')), 30000); ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true } })) });
      ws.close(); if (r.result.exceptionDetails) return 'EXC ' + JSON.stringify(r.result.exceptionDetails).slice(0, 400); return r.result.result.value;
    } catch (_) { await sl(3) }
  } return 'NO WEBVIEW';
}
const start = async () => { adb(`shell am start -n ${PKG}/.MainActivity`); await sl(8) };
const fires = () => adb('logcat -d -s NamozAlarm:I', 1).split('\n').filter(x => /fire /.test(x));
async function waitFire(n, sec, kind) { for (let i = 0; i < sec; i += 3) { const f = fires().slice(n - 1).filter(x => !kind || (x.includes('fire ' + kind) && late(x) < 12e5)); if (f.length) return f[0]; await sl(3) } return '' }
const late = f => +(/late=(-?\d+)/.exec(f) || [0, NaN])[1];
const note = () => { const d = adb('shell dumpsys notification --noredact', 1); const i = d.indexOf('pkg=' + PKG); return i < 0 ? '' : (/android\.title=String \((.*?)\)/.exec(d.slice(i)) || ['', '?'])[1] + ' | ' + (/android\.text=String \((.*?)\)/.exec(d.slice(i)) || ['', '?'])[1] };
const alarms = () => { const d = adb('shell dumpsys alarm', 1); const p = d.split('\n'); let n = 0; for (const l of p) if (/^\s+(RTC_WAKEUP|RTC) #\d+: Alarm\{.*uz\.uyzo\.namoz/.test(l)) n++; return n };
// Система выгружает только приложение, ушедшее в фон, поэтому пробуем несколько раз; force-stop не годится: он по правилам Android снимает и будильники
const kill = async () => { adb('shell input keyevent HOME'); for (let i = 0; i < 12; i++) { await sl(2); adb(`shell am kill ${PKG}`); if (!adb(`shell pidof ${PKG}`, 1)) return true } return false };

(async () => {
  const api = +adb('shell getprop ro.build.version.sdk'); log('Android API', api, adb('shell getprop ro.build.version.release'));
  adb('logcat -G 8M'); adb('root', 1); await sl(4); adb('shell settings put global auto_time 0'); adb('shell setprop persist.sys.timezone Asia/Tashkent'); adb('shell settings put system screen_off_timeout 1800000');
  log(adb(`install -r ${APK}`).slice(-200)); if (api >= 33) adb(`shell pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
  await start(); shot('01-first'); log('язык:', await js('return I18N.lang'), 'webview:', await js('return navigator.userAgent.match(/Chrome\\/[\\d.]+/)[0]'));
  log('до разрешения:', JSON.stringify(await js('return await Capacitor.Plugins.Namoz.status()')));
  await js(`const L=await __n.cities();__n.choose(L.find(c=>c.n==='Toshkent'));return 1`); await sl(3); shot('02-today');
  const s0 = await js('return await Capacitor.Plugins.Namoz.status()'); log('без точного времени:', JSON.stringify(s0));
  if (api >= 31) { check('новой установке точное время по умолчанию не дано, приложение это видит', s0.exact === false); adb(`shell appops set ${PKG} SCHEDULE_EXACT_ALARM allow`); await sl(2); }
  await start(); const s1 = await js('return await Capacitor.Plugins.Namoz.status()'); check('уведомления и точное время разрешены', s1.notif && s1.exact, JSON.stringify(s1));
  const nx = await js(`const n=__n.nextOf(Date.now());const e=__n.buildSchedule(3);return [e[0][0],e.length,n.n]`); check('ближайшее напоминание в телефоне совпадает с экраном', nx[0] === s1.next, new Date(nx[0]).toISOString() + ' ' + nx[2]);
  check('в системе стоят 8 ближайших будильников', alarms() === 8, String(alarms()));
  for (const [i, t] of ['month', 'qibla', 'zikr', 'more', 'today'].entries()) { await js(`__n.go('${t}');return 1`); await sl(2); shot('1' + i + '-' + t) }

  const fit = await js(`const n=document.getElementById('nav').getBoundingClientRect(),k=document.getElementById('sky').getBoundingClientRect(),W=innerWidth;return [n.width,k.width,W]`); check('меню и небо во всю ширину экрана', Math.abs(fit[0] - fit[2]) < 1 && Math.abs(fit[1] - fit[2]) < 1, fit.join(' / '));

  // 1. Приложение закрыто
  let n = fires().length; await js('return await Capacitor.Plugins.Namoz.testIn({sec:75})'); check('приложение выгружено из памяти', await kill()); let f = await waitFire(n + 1, 120); await sl(3);
  check('напоминание при закрытом приложении', Math.abs(late(f)) < 2000 && note(), late(f) + ' мс, ' + note()); adb('shell cmd statusbar expand-notifications'); await sl(3); shot('20-notification'); adb('shell cmd statusbar collapse');
  // 2. Глубокий сон (Doze), экран выключен
  await start(); n = fires().length; await js('return await Capacitor.Plugins.Namoz.testIn({sec:90})'); await kill(); adb('shell dumpsys battery unplug'); adb('shell input keyevent 223'); log('сон:', adb('shell dumpsys deviceidle force-idle').split('\n').pop());
  f = await waitFire(n + 1, 200); check('напоминание в глубоком сне', Math.abs(late(f)) < 2000, late(f) + ' мс'); adb('shell dumpsys deviceidle unforce'); adb('shell dumpsys battery reset'); adb('shell input keyevent 224'); adb('shell wm dismiss-keyguard');
  // 3. Настоящее время намаза: ставим часы за 40 секунд до Магриба
  await start(); const mg = await js(`const C=__n.C,d=C.addDays(C.ymd(Date.now(),'Asia/Tashkent'),1);return __n.day(d).maghrib`); await kill(); n = fires().length;
  adb(`shell date -u @${Math.floor(mg / 1000) - 40}`); await sl(2); log('часы переведены:', adb('shell date')); f = await waitFire(n + 1, 120, 'maghrib'); await sl(3); check('Магриб в срок после перевода часов', /maghrib/.test(f) && Math.abs(late(f)) < 2000, late(f) + ' мс, ' + note()); adb('shell cmd statusbar expand-notifications'); await sl(3); shot('21-maghrib'); adb('shell cmd statusbar collapse');
  // 4. Перезагрузка: приложение не открываем
  adb('root', 1); await sl(3); adb(`shell date -u @${Math.floor(Date.now() / 1000)}`); await sl(3); // после перезагрузки эмулятор вернётся к настоящему времени
  await start(); await js('return await Capacitor.Plugins.Namoz.testIn({sec:260})'); await sl(1); adb('shell sync'); adb('reboot'); adb('wait-for-device'); for (let i = 0; i < 80 && adb('shell getprop sys.boot_completed', 1) !== '1'; i++) await sl(3); let re = ''; for (let i = 0; i < 40 && !/rearm after .*BOOT/.test(re); i++) { await sl(3); re = adb('logcat -d -s NamozAlarm:I', 1) } await sl(3); log('после загрузки:', re.split('\n').slice(-3).join(' / '), '| часы', adb('shell date'));
  check('после перезагрузки будильники встали сами', /rearm after .*BOOT/.test(re) && alarms() >= 8, 'будильников ' + alarms()); f = await waitFire(1, 300, 'test'); check('напоминание после перезагрузки, приложение не открывали', Math.abs(late(f)) < 3000, late(f) + ' мс, ' + note());
  // 5. Точное время запрещено: приходит, но может опоздать
  if (api >= 31) { adb('root', 1); await sl(3); await start(); adb(`shell appops set ${PKG} SCHEDULE_EXACT_ALARM deny`); await sl(4); await start(); n = fires().length; await js('return await Capacitor.Plugins.Namoz.testIn({sec:75})'); await kill(); f = await waitFire(n + 1, 400); check('без разрешения на точное время напоминание тоже приходит', !!f, late(f) + ' мс'); await start(); await sl(2); shot('22-warning'); adb(`shell appops set ${PKG} SCHEDULE_EXACT_ALARM allow`); await sl(2) }
  // 6. Реклама: тестовый баннер вне времени намаза и его исчезновение рядом с намазом
  await start(); const free = await js(`const S=__n.S;S.born=Date.now()-3*864e5;localStorage.setItem('namoz.v1',JSON.stringify(S));const C=__n.C,x=__n.day(C.addDays(C.ymd(Date.now(),'Asia/Tashkent'),1));return [x.sunrise+72e5,x.asr]`);
  adb('root', 1); await sl(3); adb(`shell date -u @${Math.floor(free[0] / 1000)}`); await sl(2); adb(`shell am force-stop ${PKG}`); await start(); await sl(25); const ad = await js(`return getComputedStyle(document.documentElement).getPropertyValue('--ad')`); shot('30-ad'); check('баннер стоит под меню и ничего не закрывает', parseInt(ad) > 40, 'место под баннер ' + ad);
  adb(`shell date -u @${Math.floor(free[1] / 1000) - 300}`); await sl(15); const ad2 = await js(`return getComputedStyle(document.documentElement).getPropertyValue('--ad')`); shot('31-quiet'); check('за 5 минут до намаза баннера нет', parseInt(ad2) === 0, ad2);
  fs.writeFileSync(path.join(OUT, 'logcat.txt'), adb('logcat -d -s NamozAlarm:I Capacitor:E Capacitor/Console:E AndroidRuntime:E Ads:I', 1).slice(-60000));
  check('падений нет', !/FATAL EXCEPTION[\s\S]{0,300}uz\.uyzo/.test(adb('logcat -d -s AndroidRuntime:E', 1)));
  log(`Итог: ${ok} пройдено, ${bad} не пройдено`);
})().catch(e => log('СТОП', e && e.stack || e));
