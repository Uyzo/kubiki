// Собирает русские строки игры, которые надо переводить, в pet/lang/_keys.json: node pet-app/scripts/i18n-keys.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..'), CYR = /[А-Яа-яЁё]/, keys = new Set();
for (const f of ['pet/app.js', 'pet/games.js', 'pet/monet.js']) for (const m of fs.readFileSync(path.join(root, f), 'utf8').replace(/^\s*\/\/.*$/gm, '').replace(/ \/\/ .*$/gm, '').matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) if (CYR.test(m[1])) keys.add(m[1]);
for (const m of fs.readFileSync(path.join(root, 'pet/art.js'), 'utf8').matchAll(/ name: '([^']*)', coats/g)) keys.add(m[1]);
// окно «Написать разработчику» общее для всех игр (fb.js), его строки берут перевод через window.T
for (const m of fs.readFileSync(path.join(root, 'fb.js'), 'utf8').matchAll(/tr\('((?:[^'\\\n]|\\.)*)'\)/g)) if (CYR.test(m[1])) keys.add(m[1]);
const list = [...keys]; fs.mkdirSync(path.join(root, 'pet/lang'), { recursive: true });
fs.writeFileSync(path.join(root, 'pet/lang/_keys.json'), JSON.stringify(list, null, 1) + '\n'); console.log(list.length + ' строк');
