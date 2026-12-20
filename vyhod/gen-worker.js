// Фоновая сборка следующих уровней, чтобы игра не подвисала: уровень n → {n, L}
importScripts('gen.js');
onmessage = e => { const n = e.data; let L = null; try { L = VG.levelFor(n); } catch (_) {} postMessage({ n, L }); };
