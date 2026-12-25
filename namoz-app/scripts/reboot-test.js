// Разбор одного случая: напоминание после перезагрузки (Android 11). node reboot-test.js app.apk папка plain|clock
'use strict';
const { execSync } = require('child_process'), fs = require('fs'), path = require('path');
const [, , APK, OUT, MODE] = process.argv, PKG = 'uz.uyzo.namoz'; fs.mkdirSync(OUT, { recursive: true });
const adb = c => { try { return execSync('adb ' + c, { encoding: 'utf8', maxBuffer: 2e8, timeout: 120000, stdio: ['ignore', 'pipe', 'pipe'] }).trim() } catch (e) { return 'ERR ' + (e.stdout || '') + (e.stderr || '') } };
const sl = s => new Promise(r => setTimeout(r, s * 1000)), log = (...a) => { console.log(...a); fs.appendFileSync(path.join(OUT, 'report.txt'), a.join(' ') + '\n') };
async function js(code) { for (let k = 0; k < 20; k++) { try {
  const pid = adb(`shell pidof ${PKG}`).split(' ')[0]; adb(`forward tcp:9333 localabstract:webview_devtools_remote_${pid}`);
  const t = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(x => x.type === 'page' && /localhost/.test(x.url)), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j });
  const r = await new Promise((r, j) => { ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id === 1) r(m) }; setTimeout(() => j(new Error('t')), 20000); ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true } })) }); ws.close(); return r.result.result.value } catch (_) { await sl(3) } } return 'NO WEBVIEW' }
(async () => {
  adb('root'); await sl(4); log(adb(`install -r ${APK}`).slice(-20));
  if (MODE === 'clock') { adb('shell settings put global auto_time 0'); adb(`shell date -u @${Math.floor(Date.now() / 1000) + 80000}`); await sl(5); adb(`shell date -u @${Math.floor(Date.now() / 1000)}`); await sl(3) }
  adb(`shell am start -n ${PKG}/.MainActivity`); await sl(10); await js(`const L=await __n.cities();__n.choose(L.find(c=>c.n==='Toshkent'));return 1`); await sl(3);
  const t = await js('return (await Capacitor.Plugins.Namoz.testIn({sec:170})).at'); log(MODE, 'будильник на', new Date(t).toISOString()); await sl(2); adb('shell sync'); adb('reboot'); adb('wait-for-device'); for (let i = 0; i < 60 && adb('shell getprop sys.boot_completed') !== '1'; i++) await sl(2);
  log('загрузился', new Date().toISOString(), 'часы', adb('shell date -u'));
  while (Date.now() < t - 20000) await sl(2); fs.writeFileSync(path.join(OUT, 'alarm-before.txt'), adb('shell dumpsys alarm'));
  let at = 0; for (let i = 0; i < 100 && !at; i++) { await sl(2); if (/fire test/.test(adb('logcat -d -s NamozAlarm:I'))) at = Date.now();
    if (!at && Date.now() > t + 12000 && !fs.existsSync(path.join(OUT, 'alarm-late.txt'))) { log('через 12 с не сработал'); for (const [f, c] of [['alarm-late', 'alarm'], ['broadcasts', 'activity broadcasts'], ['idle', 'deviceidle'], ['power', 'power'], ['processes', 'activity processes']]) fs.writeFileSync(path.join(OUT, f + '.txt'), adb('shell dumpsys ' + c)); fs.writeFileSync(path.join(OUT, 'log-late.txt'), adb('logcat -d -b all -t 3000')) } }
  log(at ? 'сработал: ' + adb('logcat -d -s NamozAlarm:I').split('\n').filter(x => /fire test/.test(x)).join() : 'не сработал за 200 с');
  fs.writeFileSync(path.join(OUT, 'log.txt'), adb('logcat -d -s NamozAlarm:I ActivityManager:* AlarmManager:* BroadcastQueue:*'));
})().catch(e => log('СТОП', e.stack));
