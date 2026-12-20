// Сборка пачки уровней: node vyhod/tools/build-pack.js <kind> <from> <to> <out.json> [шаг] [сдвиг]
// С шагом и сдвигом несколько процессов делят номера через один: 41,45,49… и 42,46,50…
// kind = lvl (основные уровни) или day (уровни дня). Каждый уровень проходит vyhod/tests/check-levels.js.
'use strict';
const path = require('path'), fs = require('fs');
const VG = require(path.join(__dirname, '..', 'gen.js'));
const { checkLevel } = require(path.join(__dirname, '..', 'tests', 'check-levels.js'));
const [kind, from, to, out] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]];
const step = +process.argv[6] || 1, shift = +process.argv[7] || 0;

function diffFor(n) { return kind === 'day' ? 0.45 + 0.35 * ((n * 37) % 100) / 100 : VG.diffFor(n); }
const res = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
for (let n = from + shift; n <= to; n += step) {
  if (res[n]) continue;
  for (let attempt = 0; attempt < 6; attempt++) {
    const seed = (kind === 'day' ? 500000 : 0) + n * 1000 + attempt;
    const L = VG.generate(seed, diffFor(n), 6000);
    if (!L) continue;
    const lv = { w: L.w, h: L.h, par: L.par, walls: L.walls, gates: L.gates, blocks: L.blocks.map(b => ({ cells: b.cells, c: b.c, y: b.y, x: b.x })) };
    if (checkLevel(lv).length) continue;
    res[n] = lv; fs.writeFileSync(out, JSON.stringify(res)); break;
  }
}
console.log(kind, from, to, 'готово:', Object.keys(res).length);
