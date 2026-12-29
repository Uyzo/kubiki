// Bamo: коллекции. Сезон длится 60 дней и посвящён одной теме, в нём три коллекции подряд: 10, 12 и 14 колод по 8 игральных карт (1–7 и ×2).
// Всё собирается из частей: наряд коллекции (TH) даёт краски, узор и головной убор, колода — зверя, масть и свой оттенок, карта — число и настроение.
// Порядок нарядов, зверей и сезонов менять нельзя: по номерам клеток хранится собранное игроками.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, SIZE = [10, 12, 14], CARDS = 8, FACE = ['1', '2', '3', '4', '5', '6', '7', '×2'];
  const ZOO = [['fox', 'Fox'], ['panda', 'Panda'], ['owl', 'Owl'], ['cat', 'Cat'], ['frog', 'Frog'], ['bear', 'Bear'], ['tiger', 'Tiger'], ['rabbit', 'Rabbit'], ['lion', 'Lion'], ['penguin', 'Penguin'], ['koala', 'Koala'], ['dog', 'Dog'], ['wolf', 'Wolf'], ['monkey', 'Monkey'], ['elephant', 'Elephant'], ['deer', 'Deer'], ['hedgehog', 'Hedgehog'], ['raccoon', 'Raccoon'], ['giraffe', 'Giraffe'], ['chick', 'Chick']];
  // id, название коллекции, имя колоды ({a} — зверь), первый оттенок, размах оттенков, насыщенность, наряд
  const TH = `space|Space|Cosmic {a}|230|110|62|helmet
ocean|Ocean|Ocean {a}|165|85|66|snorkel
food|Street food|Hungry {a}|-10|60|78|chef
jungle|Jungle|Wild {a}|80|85|56|wreath
music|Music|Musical {a}|270|100|64|phones
magic|Magic|Magic {a}|250|90|58|wizard
robots|Robots|Robo {a}|185|70|34|visor
winter|Winter|Snowy {a}|185|55|58|beanie
sweets|Sweets|Sweet {a}|300|75|70|bow
dinos|Dinosaurs|Ancient {a}|40|90|46|bone
sport|Sport|Sporty {a}|-15|230|68|band
garden|Garden|Garden {a}|70|270|50|flower
pirates|Pirates|Pirate {a}|-15|50|52|pirate
city|Big city|City {a}|205|60|42|cap
egypt|Egypt|Egyptian {a}|28|40|66|nemes
sky|Sky|Sky {a}|190|45|70|halo
camp|Camping|Camping {a}|60|75|40|beanie
cinema|Cinema|Movie {a}|335|60|54|shades
farm|Farm|Country {a}|18|75|60|straw
desert|Desert|Desert {a}|10|40|60|scarf
arctic|Arctic|Polar {a}|175|95|42|beanie
races|Racing|Racing {a}|-25|80|76|visor
knights|Knights|Brave {a}|205|80|30|crown
bakery|Bakery|Baker {a}|15|35|58|scarf
school|School|Clever {a}|140|90|48|glasses
circus|Circus|Circus {a}|-20|260|72|party
japan|Japan|Japanese {a}|325|55|62|band
meadow|Meadow|Meadow {a}|65|60|60|bow
beach|Beach|Beach {a}|15|180|72|shades
autumn|Autumn|Autumn {a}|5|45|72|scarf
castle|Castle|Royal {a}|265|70|50|crown
travel|Travel|Traveling {a}|30|190|46|scarf
toys|Toys|Toy {a}|0|300|66|bow
volcano|Volcano|Fiery {a}|-25|55|80|halo
mexico|Mexico|Mexican {a}|-10|330|74|straw
jazz|Jazz|Jazzy {a}|255|100|40|tophat
lab|Science lab|Genius {a}|120|100|58|visor
west|Wild West|Cowboy {a}|12|32|50|straw
fruits|Fruits|Juicy {a}|-20|130|78|wreath
samurai|Samurai|Samurai {a}|-20|50|60|band
lantern|Lanterns|Glowing {a}|5|60|74|party
clouds|Clouds|Dreamy {a}|195|140|46|halo
harbor|Harbor|Sailor {a}|195|50|56|cap
chess|Chess|Chess {a}|20|200|20|crown
greece|Greece|Mythic {a}|200|60|46|wreath
balloon|Balloons|Flying {a}|-30|280|64|phones
bazaar|Eastern bazaar|Eastern {a}|330|100|60|turban
vikings|Vikings|Northern {a}|195|70|32|horns
coffee|Coffee house|Coffee {a}|15|30|42|beret
neon|Neon|Neon {a}|160|180|88|visor
safari|Safari|Sunny {a}|30|60|64|straw
dance|Dance|Dancing {a}|280|110|70|band
forest|Fairy forest|Forest {a}|90|90|40|wreath
art|Art studio|Colorful {a}|0|320|70|beret
picnic|Picnic|Carefree {a}|-15|140|60|straw
rain|Rainy day|Rainy {a}|190|70|36|umbrella
mystery|Mystery|Mystery {a}|230|60|28|tophat
wind|Wind|Windy {a}|165|60|44|scarf
gems|Gemstones|Crystal {a}|170|180|62|crown
fireworks|Fireworks|Festive {a}|240|150|72|party
heroes|Superheroes|Super {a}|-15|250|74|mask
agents|Night agents|Secret {a}|215|70|34|shades
newyear|New Year|New Year {a}|-15|165|68|santa`.split('\n').map((x, i) => { const [id, name, deck, h, s, sat, wear] = x.split('|'); return { i, id, name, deck, h: +h, s: +s, sat: +sat, wear } });
  // звери коллекции: 10 разных, соседние месяцы почти не повторяются. Порядок закреплён
  const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } };
  for (let i = 0; i < TH.length; i += 2) { const r = rnd(7000 + i), z = ZOO.map((_, k) => k); for (let k = 19; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [z[k], z[j]] = [z[j], z[k]] } TH[i].zoo = z.slice(0, 14); if (TH[i + 1]) TH[i + 1].zoo = z.slice(10).concat(z.slice(0, 4)) }
  // сезоны по 60 дней от START: id, название, три наряда по порядку уровней. Привязаны к датам мирового календаря (новый год, лето, учёба, премьеры); чужих героев и названий нет
  const START = [2027, 1, 15], LONG = 60, SEASONS = `spring|Spring holidays|garden,meadow,forest
heroes|Own superheroes|heroes,agents,neon
summer|Big summer|beach,ocean,pirates
study|Back to school|school,lab,chess
magic|Night of magic|magic,mystery,castle
newyear|New Year|newyear,winter,fireworks
cosmos|Space flight|space,robots,sky
world|Around the world|travel,japan,greece
sport|Summer of sport|sport,races,balloon
wild|Wild nature|jungle,safari,desert
legends|Great legends|knights,samurai,vikings
frost|Snow holidays|arctic,toys,lantern
music|Music and dance|music,jazz,dance
taste|Taste festival|food,fruits,bakery
holiday|Summer road trip|camp,harbor,picnic
harvest|Golden autumn|autumn,farm,coffee
past|Ancient secrets|egypt,dinos,volcano
cosy|Cosy winter|sweets,clouds,art
show|Cinema and circus|cinema,circus,city
bright|Bright east|bazaar,mexico,gems`.split('\n').map((x, i) => { const [id, name, th] = x.split('|'); return { i, id, name, th: th.split(',') } });
  // двенадцать нарядов сезонного пропуска, по месяцу календаря: за них дают набор карт, стол, рубашку, рамку и убор, которых нет больше нигде
  const PASS = `aurora|Northern lights|150|120|62|muffs
hearts|Season of hearts|335|45|72|cupid
flutter|Butterflies|265|130|62|feelers
jokers|Jokers|285|190|66|jester
honey|Honey season|28|28|82|bee
rainbow|Rainbow|350|300|70|rainbow
icecream|Ice cream|310|230|56|cone
stardust|Falling stars|225|70|60|stars
dragons|Dragons|-10|150|64|spikes
pumpkins|Pumpkins|16|40|80|pumpkin
ninjas|Ninja|240|110|30|ninja
snowmen|Snow party|190|45|60|antlers`.split('\n').map((x, i) => { const [id, name, h, s, sat, wear] = x.split('|'); return { i, id, name, h: +h, s: +s, sat: +sat, wear, pass: 1 } });
  const get = id => TH.find(t => t.id === id) || PASS.find(t => t.id === id), animal = (t, d) => ZOO[t.zoo[d]];
  // имя колоды с учётом рода: «Космический {a}|Космическая {a}», список женских слов лежит в словаре под ключом @f
  const label = (t, d, T) => { const a = animal(t, d), q = T(t.deck).split('|'), f = q.length > 1 && T('@f').split(',').includes(a[0]); return q[f ? 1 : 0].replace('{a}', q.length > 1 ? T(a[1]).toLowerCase() : T(a[1])) };
  const K = { TH, PASS, ZOO, SIZE, SEASONS, START, LONG, CARDS, FACE, get, animal, label }; if (node) { module.exports = K; return }

  // ---- рисунки
  const A = root.ART, { nid, word } = A.kit, c = (x, y, r, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${e}/>`, p = (d, e = '') => `<path d="${d}" ${e}/>`, l = (d, w = 2.4) => `<path d="${d}" fill="none" stroke-width="${w}"/>`;
  // узоры 24×24, белым по фону карты
  const MO = {
    space: p('M12 2l2.500 7 7.500.300-6 4.500 2.200 7.200L12 16.700 5.800 21 8 13.800 2 9.300 9.500 9z'), ocean: l('M2 9q3-4 6.500 0t6.500 0 7 0M2 16q3-4 6.500 0t6.500 0 7 0'), food: p('M3 5q9-5 18 0l-9 17z'), jungle: p('M4 20C2 8 12 3 21 3c0 10-5 18-17 17z'), music: p('M9 4l11-2v13') + l('M9 18V4l11-2v13') + c(6.500, 18, 3.500) + c(17, 15.500, 3.500),
    magic: l('M4 20L14 10', 3) + p('M17 2l1.300 3.700L22 7l-3.700 1.300L17 12l-1.300-3.700L12 7l3.700-1.300z'), robots: c(12, 12, 5) + l('M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3', 3), winter: l('M12 2v20M3.500 7l17 10M20.500 7l-17 10'), sweets: c(12, 9, 7) + l('M12 16v7'), dinos: p('M6 22V13q0-4 2-4t2 3q0-6 2.500-6T15 12q0-3 2-3t2 4v9z'),
    sport: l('M12 2a10 10 0 1 0 .1 0M4 6q8 6 0 12M20 6q-8 6 0 12'), garden: [0, 72, 144, 216, 288].map(a => c(12, 6, 4, `transform="rotate(${a} 12 12)"`)).join(''), pirates: l('M4 4l16 16M20 4L4 20', 4), city: p('M3 22V9h6v13zM10 22V3h6v19zM17 22v-9h5v9z'), egypt: p('M12 3l11 18H1z'), sky: c(12, 12, 5) + l('M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1'),
    camp: p('M12 3l10 18h-7l-3-7-3 7H2z'), cinema: p('M3 8h18v13H3zM3 6l17-4 .800 3L4 9z'), farm: l('M12 22V8M12 12q-6 0-6-6 6 0 6 6 0-6 6-6 0 6-6 6M12 19q-6 0-6-6 6 0 6 6 0-6 6-6 0 6-6 6', 1.800), desert: l('M12 22V3M12 15H6V9M12 13h6V7', 4), arctic: p('M2 20l6-13 4 7 3-5 7 11z'), races: p('M3 3h6v6H3zM15 3h6v6h-6zM9 9h6v6H9zM3 15h6v6H3zM15 15h6v6h-6z'), knights: p('M4 3h16v9q0 7-8 10-8-3-8-10z'),
    bakery: p('M2 16q0-9 10-9t10 9q0 3-3 3H5q-3 0-3-3z'), school: p('M4 18L15 4l5 4L9 21l-6 1z'), circus: p('M12 2l10 9v11H2V11z'), japan: [0, 72, 144, 216, 288].map(a => p('M12 12q-5-5-2-10l2 2 2-2q3 5-2 10z', `transform="rotate(${a} 12 12)"`)).join(''), meadow: p('M12 12Q3 2 2 9t10 5Q22 16 22 9T12 12z') + p('M12 13q-7 1-6 6t6-4q5 9 6 4t-6-6z'), beach: p('M12 3Q3 3 2 13h20Q21 3 12 3z') + l('M12 13v9'), autumn: p('M12 2l3 5 5-1-2 5 4 4-6 1-3 5-1-5-1 0-1 5-3-5-6-1 4-4-2-5 5 1z'),
    castle: p('M3 22V6h4v3h3V6h4v3h3V6h4v16z'), travel: p('M12 2a10 10 0 1 0 .1 0zM15.500 8.500l-2.500 5-5 2.500 2.500-5z', 'fill-rule="evenodd"'), toys: p('M3 9h18v12H3zM5 5h5v4H5zM14 5h5v4h-5z'), volcano: p('M12 2q7 7 7 13 0 7-7 7t-7-7q0-3 3-6 1 3 3 3-1-5 1-10z'), mexico: p('M9 22V11H5V6M9 14h6m0-3h4V6M9 22h6V4q-3-3-6 0z') + l('M5 7v5h4M19 7v6h-4', 4), jazz: l('M7 3h3v10a5 5 0 0 0 10 0', 4) + c(18, 11, 4), lab: p('M9 2h6v6l6 11q1 3-2 3H5q-3 0-2-3L9 8z'), west: p('M12 1l3 7h7l-5.500 5L18 22l-6-5-6 5 1.500-9L2 8h7z'),
    fruits: c(8, 17, 5) + c(17, 15, 5) + l('M8 13Q9 6 16 2q-1 5 1 9', 2), samurai: l('M3 21L20 4M4 14l7 7', 3), lantern: p('M6 5h12l2 6-3 8H7l-3-8z') + l('M12 1v4M12 19v4'), clouds: p('M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 1 4.500 4.500 0 0 1 0 9z'), harbor: l('M12 7v14M5 14q0 7 7 7t7-7M8 10h8', 3) + c(12, 4.500, 3), chess: p('M8 22h8l-2-9h2l-2-3a4 4 0 1 0-4 0l-2 3h2z'), greece: p('M3 3h18v4H3zM6 8h3v10H6zM10.500 8h3v10h-3zM15 8h3v10h-3zM3 19h18v3H3z'), balloon: p('M12 1c5 0 8 4 8 8 0 5-5 8-6 10h-4C9 17 4 14 4 9c0-4 3-8 8-8z') + l('M10 22h4'),
    bazaar: p('M12 1l3 5 6 0-2 6 2 6-6 0-3 5-3-5-6 0 2-6-2-6 6 0z'), vikings: l('M5 22L16 6', 3) + p('M11 2q9 0 10 9-5-2-10-9z'), coffee: p('M4 8h13v7q0 6-6 6t-7-6z') + l('M17 10q5 0 4 4t-5 3M8 5V2M13 5V2'), neon: p('M14 1L4 14h7l-2 9L20 9h-7z'), safari: c(12, 15, 5) + c(5, 9, 2.800) + c(10, 5, 2.800) + c(15.500, 5.500, 2.800) + c(20, 10, 2.800), dance: c(12, 12, 10) , forest: p('M2 12Q2 3 12 3t10 9zM9 13h6v8H9z'), art: p('M12 2a10 10 0 1 0 0 20q3 0 2-3t2-3h4q2 0 2-4 0-10-10-10z'),
    picnic: p('M12 21C3 15 2 10 4 7q5-5 8 0 3-5 8 0c2 3 1 8-8 14z'), rain: p('M12 2q7 9 7 13a7 7 0 0 1-14 0q0-4 7-13z'), mystery: l('M10 3a7 7 0 1 0 .1 0M15 15l6 6', 3.500), wind: l('M2 8h13a3 3 0 1 0-3-3M2 13h17a3 3 0 1 1-3 3M2 18h8', 2.600), gems: p('M7 3h10l5 7-10 12L2 10z'), heroes: p('M12 1l9 3.500v7Q21 19 12 23 3 19 3 11.500v-7zM12.800 5L7 13h4l-1 6 6-8.500h-4z', 'fill-rule="evenodd"'), agents: l('M12 3a9 9 0 1 0 .1 0M12 1v6M12 17v6M1 12h6M17 12h6', 2.400), newyear: p('M12 1l5.500 7h-3l4.500 6h-3.500L20 20H4l4.500-6H5l4.500-6h-3zM10 20h4v3h-4z'), fireworks: l('M12 1v6M12 17v6M1 12h6M17 12h6M4 4l4 4M16 16l4 4M20 4l-4 4M8 16l-4 4', 2.600),
    aurora: l('M3 20Q2 8 7 4M9 21Q8 8 13 3M15 21Q14 10 19 5', 3), hearts: p('M12 21C3 14 1 10 3 6q4-6 9 1 5-7 9-1c2 4 0 8-9 15z'), flutter: p('M12 9Q8 2 2 4q0 8 7 9-5 2-3 7 5 1 6-6 1 7 6 6 2-5-3-7 7-1 7-9-6-2-10 5z') + l('M12 7v12', 2), jokers: p('M2 7l5 5 5-9 5 9 5-5-2 14H4z') + c(2.500, 6, 2) + c(12, 2.500, 2) + c(21.500, 6, 2), honey: p('M12 1l9.500 5.500v11L12 23l-9.500-5.500v-11zM12 7l-4.500 2.500v5L12 17l4.500-2.500v-5z', 'fill-rule="evenodd"'), rainbow: l('M2 19a10 10 0 0 1 20 0M6.500 19a5.500 5.500 0 0 1 11 0M10.500 19a1.500 1.500 0 0 1 3 0', 2.600),
    icecream: p('M6 11h12l-6 12z') + p('M5 10a7 7 0 0 1 14 0z'), stardust: p('M15 2l2 5.500 5.500.200-4.300 3.500 1.600 5.500L15 13.500l-4.700 3.200 1.500-5.500L7.500 7.700l5.500-.200z') + l('M8 14l-6 7M5 10l-3 3M12 18l-3 4', 2), dragons: p('M12 23Q3 18 4 9l3 3 1-8 4 6 4-6 1 8 3-3q1 9-8 14z'), pumpkins: p('M12 6q10-3 10 7t-10 9Q2 22 2 13t10-7zM10 5q0-4 5-4l-1 5z'), ninjas: p('M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM12 10a2 2 0 1 0 .1 0z', 'fill-rule="evenodd"'), snowmen: c(12, 16, 7) + c(12, 6, 4.500)
  };
  // наряды на голову 100×100: глаза около y=50, макушка около y=18
  const WEAR = {
    mask: () => '<path d="M10 42q20-7 40 1 20-8 40-1 1 22-17 23-14 0-19-10h-8q-5 10-19 10Q9 64 10 42z" fill="#2b3df0"/><path d="M20 49q9-6 18 3-4 7-11 7-7-1-7-10zM80 49q-9-6-18 3 4 7 11 7 7-1 7-10z" fill="#fff"/><path d="M50 4l5 9 10 1-7 7 2 10-10-5-10 5 2-10-7-7 10-1z" fill="#ffd21f" stroke="#e08a00" stroke-width="1.500"/>',
    santa: () => '<path d="M18 28Q16-8 56-10q24 2 34 24-14-8-20-4 8 6 12 18z" fill="#e8243c"/><rect x="12" y="22" width="76" height="13" rx="6.500" fill="#fff"/><circle cx="90" cy="16" r="8.500" fill="#fff"/>',
    helmet: () => '<circle cx="50" cy="52" r="48" fill="#bfe9ff" opacity=".22"/><circle cx="50" cy="52" r="48" fill="none" stroke="#fff" stroke-width="4"/><path d="M16 34q8-16 24-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>',
    snorkel: () => '<rect x="14" y="36" width="72" height="28" rx="14" fill="#8fe3ff" opacity=".4"/><rect x="14" y="36" width="72" height="28" rx="14" fill="none" stroke="#ff8a1f" stroke-width="5"/><path d="M90 60V8" stroke="#ff8a1f" stroke-width="7" stroke-linecap="round"/><path d="M90 8v10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
    chef: () => '<path d="M28 24q-14-2-10-13T34 5q5-9 16-8 11-1 16 8 12-5 16 6t-10 13v8H28z" fill="#fff"/><path d="M28 26h44v7H28z" fill="#dfe3f2"/>',
    wreath: () => '<g fill="#4fc36a" stroke="#1f7a3f" stroke-width="1.500">' + [[22, 24, -50], [33, 16, -25], [45, 12, -8], [57, 12, 10], [68, 16, 28], [79, 24, 50]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="9" ry="5" transform="rotate(${q[2]} ${q[0]} ${q[1]})"/>`).join('') + '</g><circle cx="50" cy="16" r="4" fill="#ff5a7a"/>',
    phones: () => '<path d="M8 54V46a42 40 0 0 1 84 0v8" fill="none" stroke="#1d1638" stroke-width="7"/><rect x="0" y="44" width="16" height="28" rx="8" fill="#ff4d7a"/><rect x="84" y="44" width="16" height="28" rx="8" fill="#ff4d7a"/>',
    wizard: () => '<path d="M20 28L56-16l22 42z" fill="#5a35c9"/><path d="M12 30q38-14 76-2-4 9-38 8T12 30z" fill="#7a52ea"/><path d="M52 4l2 5 5 1-4 3 1 6-5-3-4 4 1-6-4-3 5-1z" fill="#ffd95c"/>',
    visor: () => '<path d="M10 40q40-10 80 0l-4 20q-36 8-72 0z" fill="#ff3b7a" opacity=".6"/><path d="M18 45q30-7 50-4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    beanie: () => '<path d="M18 30q2-32 32-32t32 32z" fill="#ff5a6e"/><rect x="13" y="24" width="74" height="12" rx="6" fill="#fff"/><circle cx="50" cy="-4" r="8" fill="#fff"/>',
    bow: () => '<path d="M50 90L30 79q-4 11 0 22zM50 90l20-11q4 11 0 22z" fill="#ff4d8a"/><circle cx="50" cy="90" r="6" fill="#ffd0e0"/>',
    bone: () => '<g fill="#fff6e0" stroke="#c9b48a" stroke-width="2"><path d="M30 14h40q4-10 10-6 6 2 1 9 5 7-1 9-6 3-10-6H30q-4 9-10 6-6-2-1-9-5-7 1-9 6-4 10 6z"/></g>',
    band: () => '<path d="M12 34q38-14 76 0l-2 9q-36-13-72 0z" fill="#ff3b4e"/><circle cx="50" cy="31" r="6" fill="#fff"/><path d="M88 36l12 8-10 2 6 9-12-10z" fill="#ff3b4e"/>',
    flower: () => '<g transform="translate(78 22)" fill="#ff7db0">' + [0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-9" r="7.500" transform="rotate(${a})"/>`).join('') + '<circle r="6" fill="#ffe07a"/></g>',
    pirate: () => '<path d="M10 28Q14 0 50 0t40 28q-20-8-40-8t-40 8z" fill="#1d1638"/><path d="M42 8l16 10M58 8L42 18" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M18 40L78 32" stroke="#1d1638" stroke-width="3"/><path d="M58 40h22v10q-2 9-11 9t-11-9z" fill="#1d1638"/>',
    cap: () => '<path d="M18 30Q18 0 50 0t32 30z" fill="#2f7df0"/><path d="M14 30q36-9 72 0 12 4 10 9-46-9-82 0-4-5 0-9z" fill="#1c55b8"/><circle cx="50" cy="1" r="4" fill="#fff"/>',
    nemes: () => '<path d="M14 40Q12 2 50 2t36 38q-18-18-36-18T14 40z" fill="#2a56c9"/><path d="M22 18l10 12M36 7l5 16M64 7l-5 16M78 18L68 30" stroke="#ffd95c" stroke-width="5"/><circle cx="50" cy="14" r="7" fill="#ffd95c"/>',
    halo: () => '<ellipse cx="50" cy="5" rx="26" ry="7" fill="none" stroke="#ffe07a" stroke-width="6"/>',
    shades: () => '<path d="M14 42h72v5q-2 16-17 16-13 0-16-13h-6q-3 13-16 13-15 0-17-16z" fill="#15102b"/><path d="M22 47l8 0-6 9zM60 47l8 0-6 9z" fill="#fff" opacity=".5"/>',
    straw: () => '<ellipse cx="50" cy="26" rx="46" ry="10" fill="#e8b04a"/><path d="M26 25q0-27 24-27t24 27q-24 7-48 0z" fill="#ffd27a"/><path d="M26 19q24 7 48 0v7q-24 7-48 0z" fill="#d9434e"/>',
    scarf: () => '<path d="M16 82q34 16 68 0l3 10q-37 17-74 0z" fill="#ff4d5a"/><path d="M62 92l16-3 3 18-14 2z" fill="#d92b45"/>',
    crown: () => '<path d="M24 24L19-4l17 12L50-8 64 8 81-4l-5 28z" fill="#ffc82e" stroke="#e08a00" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="14" r="4.500" fill="#ff3b6b"/><circle cx="33" cy="16" r="3" fill="#29b6f6"/><circle cx="67" cy="16" r="3" fill="#29b6f6"/>',
    glasses: () => '<g fill="#fff" fill-opacity=".18" stroke="#2a1a52" stroke-width="4"><circle cx="31" cy="51" r="15"/><circle cx="69" cy="51" r="15"/></g><path d="M46 49q4-4 8 0" fill="none" stroke="#2a1a52" stroke-width="4"/>',
    party: () => '<path d="M31 26L52-16 71 24q-20 8-40 2z" fill="#ff4d8a"/><path d="M42 5l21 6M36 17l31 6" stroke="#ffe07a" stroke-width="5"/><circle cx="52" cy="-16" r="7" fill="#7fe0ff"/>',
    tophat: () => '<rect x="28" y="-10" width="44" height="34" rx="4" fill="#1d1638"/><rect x="28" y="12" width="44" height="8" fill="#e0355a"/><rect x="14" y="20" width="72" height="9" rx="4.500" fill="#1d1638"/>',
    horns: () => '<path d="M20 28Q20 2 50 2t30 26z" fill="#a9b6d3"/><path d="M14 26h72v8H14z" fill="#d9a23a"/><path d="M20 24Q0 20 4-6q10 14 24 14zM80 24q20-4 16-30-10 14-24 14z" fill="#fff3d6"/>',
    turban: () => '<path d="M14 30Q10-2 50-4q40 2 36 34-36-12-72 0z" fill="#f4f1ff"/><path d="M20 12q34-6 62 14M18 24Q46 2 78 6" fill="none" stroke="#cfc4ee" stroke-width="4"/><circle cx="50" cy="16" r="6.500" fill="#ff3b6b" stroke="#ffd95c" stroke-width="3"/>',
    beret: () => '<path d="M12 22Q18-6 58-4q34 4 32 22-2 9-40 9-36 0-38-5z" fill="#d92b45"/><path d="M58-4l5-8" stroke="#d92b45" stroke-width="5" stroke-linecap="round"/>',
    muffs: () => '<path d="M12 48V40a38 40 0 0 1 76 0v8" fill="none" stroke="#5a4bd6" stroke-width="7"/><circle cx="9" cy="55" r="15" fill="#7ff0d0"/><circle cx="91" cy="55" r="15" fill="#7ff0d0"/><circle cx="9" cy="55" r="7" fill="#fff"/><circle cx="91" cy="55" r="7" fill="#fff"/>',
    cupid: () => '<path d="M16 32q34-16 68 0" fill="none" stroke="#ff2f6e" stroke-width="6"/><path d="M30 24V6M70 24V6" stroke="#ff2f6e" stroke-width="4"/><g fill="#ff4d7a" stroke="#fff" stroke-width="2.500"><path d="M30 8Q14-4 20-12q6-5 10 3 4-8 10-3 6 8-10 20z"/><path d="M70 8Q54-4 60-12q6-5 10 3 4-8 10-3 6 8-10 20z"/></g>',
    feelers: () => '<path d="M38 20Q34-4 18-8M62 20Q66-4 82-8" fill="none" stroke="#3a1f7a" stroke-width="5" stroke-linecap="round"/><circle cx="17" cy="-8" r="7" fill="#ff8a3d"/><circle cx="83" cy="-8" r="7" fill="#ff8a3d"/><path d="M50 26q-16-16-26-8 0 12 16 13zM50 26q16-16 26-8 0 12-16 13z" fill="#ff8a3d" stroke="#3a1f7a" stroke-width="3"/><circle cx="50" cy="27" r="5" fill="#3a1f7a"/>',
    jester: () => '<path d="M16 32Q8 2-4 10q8-24 30-16Q36-4 50 12z" fill="#8f3bff"/><path d="M84 32Q92 2 104 10 96-14 74-6 64-4 50 12z" fill="#1fbf8f"/><path d="M16 32L50-14l34 46q-34-12-68 0z" fill="#ff3b6b"/><circle cx="-4" cy="11" r="7" fill="#ffd95c"/><circle cx="104" cy="11" r="7" fill="#ffd95c"/><circle cx="50" cy="-14" r="7" fill="#ffd95c"/><path d="M14 34q36-13 72 0" fill="none" stroke="#ffd95c" stroke-width="6" stroke-linecap="round"/>',
    bee: () => '<path d="M34 6Q28-10 18-10M66 6q6-16 16-16" fill="none" stroke="#2b1a08" stroke-width="5" stroke-linecap="round"/><circle cx="17" cy="-10" r="6" fill="#2b1a08"/><circle cx="83" cy="-10" r="6" fill="#2b1a08"/><path d="M16 34Q16 0 50 0t34 34q-34-13-68 0z" fill="#ffc62e"/><path d="M21 17q29-13 58 0l4 9q-33-13-66 0z" fill="#2b1a08"/>',
    rainbow: () => '<g fill="none" stroke-width="7"><path d="M12 30a38 36 0 0 1 76 0" stroke="#ff4d5e"/><path d="M19 30a31 29 0 0 1 62 0" stroke="#ffc62e"/><path d="M26 30a24 22 0 0 1 48 0" stroke="#3ecf8e"/><path d="M33 30a17 15 0 0 1 34 0" stroke="#3f9bff"/></g><g fill="#fff"><circle cx="14" cy="30" r="9"/><circle cx="26" cy="33" r="8"/><circle cx="74" cy="33" r="8"/><circle cx="86" cy="30" r="9"/></g>',
    cone: () => '<path d="M36 6L58-20 66 14z" fill="#e8a85a"/><path d="M42-1l18 8M50-11l12 10" stroke="#b87430" stroke-width="3"/><path d="M20 28Q18 4 48 3q32 0 34 23 2 12-9 11-4 9-12 0-6 10-14 1-6 8-13-1-14 4-14-9z" fill="#ff9ccb"/><path d="M34 14l4 5M52 11l6 2M66 20l5-3M46 24l6-1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    stars: () => '<path d="M14 34q36-20 72 0" fill="none" stroke="#7a8cff" stroke-width="6" stroke-linecap="round"/><g fill="#ffd95c" stroke="#e08a00" stroke-width="1.500"><path d="M50-14l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"/><path d="M24 4l4 8 8 1-6 6 2 8-8-4-7 4 1-8-6-6 8-1zM76 4l4 8 8 1-6 6 1 8-7-4-8 4 2-8-6-6 8-1z"/></g>',
    spikes: () => '<path d="M20 30L6 0l22 12zM80 30L94 0 72 12z" fill="#fff3d6" stroke="#c9a873" stroke-width="2"/><path d="M28 24L34-2l10 14L50-14l6 26L66-2l6 26q-22-9-44 0z" fill="#ff5a36"/><path d="M34 22l4-12 6 9 6-17 6 17 6-9 4 12q-16-5-32 0z" fill="#ffc62e"/>',
    pumpkin: () => '<path d="M48-6q-2-10 10-12l2 14z" fill="#3f8f3a"/><path d="M16 32Q8-4 34-4q16-6 32 0 26 0 18 36-34-12-68 0z" fill="#ff8a1f"/><path d="M36-3q-10 14-6 30M64-3q10 14 6 30M50-6v31" fill="none" stroke="#d9620a" stroke-width="4"/><path d="M58-4q14-10 22-2-8 8-22 2z" fill="#4fae48"/>',
    ninja: () => '<path d="M10 34Q14 2 50 2t40 32q-40-12-80 0z" fill="#241a3d"/><path d="M10 34q40-13 80 0l-2 10q-38-12-76 0z" fill="#ff3b4e"/><path d="M88 36l16-8-4 10 6 10-18-4z" fill="#ff3b4e"/><path d="M50 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e8edf8"/>',
    antlers: () => '<g fill="none" stroke="#a8622b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M34 24Q30 4 16-10M27 6L10 6M24 0l4-14"/><path d="M66 24Q70 4 84-10M73 6l17 0M76 0l-4-14"/></g><path d="M18 32q32-14 64 0" fill="none" stroke="#e8243c" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="25" r="7" fill="#ffd95c"/>',
    umbrella: () => '<path d="M6 16Q12-16 50-16t44 32q-7-8-14 0-8-8-15 0-8-8-15 0-8-8-15 0-8-8-15 0-7-8-14 0z" fill="#ff4d6d"/><path d="M50-16q-14 8-15 32 7-8 15 0zM50-16q14 8 15 32-7-8-15 0z" fill="#fff" opacity=".45"/><path d="M50-16v-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
  };
  const MOOD = ['idle', 'happy', 'sly', 'wow', 'happy', 'idle', 'sly', 'happy'], SPOT = [[2, 34, 30, -14], [68, 26, 26, 18], [4, 100, 26, 10], [72, 92, 30, -10], [38, 26, 20, 8]];
  const hue = (t, d) => { const h = t.h + t.s * d / 9; return ((h % 360) + 360) % 360 };
  const hex = (h, q, l) => '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12, a = q / 100 * Math.min(l, 100 - l) / 100; return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0') }).join('');
  const tone = (t, d, i = 3) => { const h = hue(t, d), L = 47 - i * 1.2, lift = h > 40 && h < 190 ? -9 : 0; return [hex(h, t.sat, L + 14 + lift), hex((h + 14) % 360, t.sat, L - 10 + lift), hex((h + 14) % 360, t.sat, 17)] };
  const head = (t, d, m) => A.HERO[animal(t, d)[0]].d(m) + (WEAR[t.wear] ? WEAR[t.wear]() : '');
  // карта коллекции 100×144: как игральная, но со зверем
  function card(id, d, i) {
    const t = typeof id === 'string' ? get(id) : id, g = 'k' + nid(), top = i === 7, [a, b, e] = tone(t, d, i), s = d % 4, mo = MO[t.id];
    const spot = SPOT.map((q, k) => { const x = SPOT[(k + i) % 5], z = x[2] + (i % 3) * 3; return `<g transform="translate(${x[0]} ${x[1]}) rotate(${x[3] + i * 9} ${z / 2} ${z / 2}) scale(${(z / 24).toFixed(2)})">${mo}</g>` }).join('');
    const mark = word(FACE[i], top ? 19 : 17, 29, top ? 21 : 27, '#fff') + A.shape(s, 9, 34, 16, '#fff');
    return A.kit.svg(100, 144, `<defs><linearGradient id="${g}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>${top ? `<linearGradient id="${g}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".5" stop-color="#ffb52e"/><stop offset="1" stop-color="#fff1b0"/></linearGradient>` : ''}<clipPath id="${g}c"><rect width="100" height="140" rx="15"/></clipPath></defs><rect width="100" height="144" rx="15" fill="${e}"/><rect width="100" height="140" rx="15" fill="url(#${g})"/><g clip-path="url(#${g}c)"><g fill="#fff" stroke="#fff" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" opacity=".2">${spot}</g><circle cx="50" cy="80" r="37" fill="#fff" opacity="${top ? .42 : .22}"/><g transform="translate(17 ${top ? 48 : 47}) scale(.66)">${head(t, d, MOOD[i])}</g></g><rect x="2.500" y="2.500" width="95" height="135" rx="12.500" fill="none" stroke="${top ? `url(#${g}f)` : '#fff'}" stroke-width="${top ? 5 : 2}" ${top ? '' : 'opacity=".5"'}/>${mark}<g transform="rotate(180 50 70)">${word(FACE[i], top ? 19 : 17, 27, top ? 19 : 23, '#fff')}</g>`);
  }
  // рубашка за всю коллекцию
  function back(id) {
    const t = get(id), g = 'q' + nid(), [a] = tone(t, 1), [, b, e] = tone(t, 8), mo = MO[id];
    return A.kit.svg(100, 144, `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100" height="144" rx="15" fill="${e}"/><rect width="100" height="140" rx="15" fill="url(#${g})"/><g fill="#fff" stroke="#fff" stroke-width="0" stroke-linecap="round" stroke-linejoin="round"><g opacity=".35">${[[14, 14], [66, 14], [14, 106], [66, 106]].map(q => `<g transform="translate(${q[0]} ${q[1]}) scale(.85)">${mo}</g>`).join('')}</g><g transform="translate(22 42) scale(2.350)" fill="#ffe07a" stroke="#ffe07a">${mo}</g></g><rect x="7" y="7" width="86" height="126" rx="10" fill="none" stroke="#ffe07a" stroke-width="3"/>`);
  }
  // стол и рамка в цветах наряда: обычные CSS-краски
  const felt = id => { const t = get(id), [a, b] = tone(t, 1), [, , e] = tone(t, 8); return `--f1:${a};--f2:${b};--f3:${e}` }, ring = id => { const t = get(id); return `--fc:${tone(t, 1)[0]};--fg:${tone(t, 8)[0]}` };
  const motif = id => MO[id];
  const av = (id, d, m = 'happy') => A.kit.svg(100, 100, `<g transform="translate(9 14) scale(.82)">${head(get(id), d, m)}</g>`);
  Object.assign(K, { card, back, av, tone, felt, ring, motif, MO, WEAR }); root.DECKS = K;
})(typeof window !== 'undefined' ? window : globalThis);
