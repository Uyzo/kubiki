# Собирает data/cities.js из GeoNames (CC BY 4.0) через пакет geonamescache (cities5000.json).
# Запуск: python3 tools/cities.py <путь к cities5000.json> data/cities.js
import json, sys, re, difflib
c = json.load(open(sys.argv[1]))
MUS = set('UZ KZ KG TJ TM AF PK BD ID MY BN TR AZ IR IQ SA YE OM AE QA BH KW JO SY LB PS EG SD LY TN DZ MA EH MR ML NE TD SO DJ KM SN GM GN SL BF NG AL XK BA MV'.split())
FULL = set('UZ KG TJ KZ TM'.split())
ARAB = set('SA YE OM AE QA BH KW JO SY LB PS IQ EG SD LY TN DZ MA EH MR'.split())
RUS = re.compile(r'^[А-Яа-яЁё \-]+$'); CYR = re.compile(r'^[\u0400-\u04ff\u2019\u02bb \-]+$')
ARA = re.compile(r'^[\u0621-\u064a \-]+$'); LAT = re.compile(r"^[A-Z][A-Za-z'‘’ʻ` \-]+$")
TR = dict(zip('абвгдеёжзийклмнопрстуфхцчшщъыьэюя', 'a b v g d e yo zh z i y k l m n o p r s t u f kh ts ch sh shch  y  e yu ya'.split(' ')))
def lat(s): return ''.join(TR.get(ch, ch) for ch in s.lower())
def best(al, name):  # русское название, ближе всего похожее на основное
    al = [a for a in al if RUS.match(a) and len(a) > 2 and 'ого' not in a[-3:]]
    names = [name.lower()] + ([name.lower().replace('q', 'k').replace('x', 'kh').replace('o‘', 'u').replace('‘', '')])
    return max(al, key=lambda a: max(difflib.SequenceMatcher(None, lat(a), n).ratio() for n in names)) if al else ''
# Узбекистан: узбекское и русское названия вписаны вручную
UZ = '''Toshkent|Toshkent|Ташкент;Andijon|Andijon|Андижан;Namangan|Namangan|Наманган;Samarkand|Samarqand|Самарканд;Nukus|Nukus|Нукус;Fergana|Fargʻona|Фергана;Bukhara|Buxoro|Бухара;Qarshi|Qarshi|Карши;Qo‘qon|Qoʻqon|Коканд;Marg‘ilon|Margʻilon|Маргилан;Angren|Angren|Ангрен;Tirmiz|Termiz|Термез;Jizzax|Jizzax|Джизак;Chirchiq|Chirchiq|Чирчик;Urganch|Urganch|Ургенч;Navoiy|Navoiy|Навои;Shahrisabz|Shahrisabz|Шахрисабз;Olmaliq|Olmaliq|Алмалык;Xiva|Xiva|Хива;Chust|Chust|Чуст;Quvasoy|Quvasoy|Кувасай;Beshariq|Beshariq|Бешарык;Bekobod|Bekobod|Бекабад;Kattaqo’rg’on Shahri|Kattaqoʻrgʻon|Каттакурган;Guliston|Guliston|Гулистан;Qŭnghirot|Qoʻngʻirot|Кунград;Denov|Denov|Денау;Shahrixon|Shahrixon|Шахрихан;Koson|Koson|Касан;Xo‘jayli Shahri|Xoʻjayli|Ходжейли;Beruniy|Beruniy|Беруни;Urgut Shahri|Urgut|Ургут;Kogon Shahri|Kogon|Каган;Asaka|Asaka|Асака;Yangiyŭl|Yangiyoʻl|Янгиюль;Parkent|Parkent|Паркент;Chortoq|Chortoq|Чартак;Tŭytepa|Nurafshon|Нурафшан;Kosonsoy|Kosonsoy|Касансай;Gurlan|Gurlan|Гурлен;Quva|Quva|Кува;Yangiyer|Yangiyer|Янгиер;Xonobod|Xonobod|Ханабад;G’ijduvon Shahri|Gʻijduvon|Гиждуван;Kitob|Kitob|Китаб;Uchqŭrghon Shahri|Uchqoʻrgʻon|Учкурган;Oqtosh|Oqtosh|Акташ;Ohangaron|Ohangaron|Ахангаран;Dashtobod|Dashtobod|Даштабад;Piskent|Piskent|Пскент;Rishton|Rishton|Риштан;Paxtaobod|Paxtaobod|Пахтаабад;Manghit|Mangʻit|Мангит;Qorasuv|Qorasuv|Карасу;Nurota|Nurota|Нурата;Muborak|Muborak|Мубарек;Uychi|Uychi|Уйчи;Bulung’ur Shahri|Bulungʻur|Булунгур;Sirdaryo|Sirdaryo|Сырдарья;Yangiqo‘rg‘on|Yangiqoʻrgʻon|Янгикурган;Pop|Pop|Пап;Qibray|Qibray|Кибрай;Iskandar|Iskandar|Искандар;Zomin Shaharchasi|Zomin|Заамин;Shovot|Shovot|Шават;Boysun|Boysun|Байсун;Uchkuduk|Uchquduq|Учкудук;Shofirkon Shahri|Shofirkon|Шафиркан;Haqqulobod|Haqqulobod|Хаккулабад;Poytug‘|Poytugʻ|Пайтуг;Qo‘rg‘ontepa|Qoʻrgʻontepa|Кургантепа;Oltiariq|Oltiariq|Алтыарык;Sho‘rchi|Shoʻrchi|Шурчи;Yaypan|Yaypan|Яйпан;Yangiobod|Yangiobod|Янгиабад;Gagarin Shahri|Gagarin|Гагарин;Payshamba Shahri|Payshanba|Пайшанба;G’allaorol Shahri|Gʻallaorol|Галляарал;G‘uzor|Gʻuzor|Гузар;Jalolquduq|Jalaquduq|Джалакудук;Chinoz|Chinoz|Чиназ;Karakul’|Qorakoʻl|Каракуль;G‘azalkent|Gʻazalkent|Газалкент;Juma Shahri|Juma|Джума;Paxtakor Shahri|Paxtakor|Пахтакор;Xo‘jaobod|Xoʻjaobod|Ходжаабад;To‘rqao‘rg‘on|Toʻraqoʻrgʻon|Туракурган;Yunusobod|Yunusobod|Юнусабад;Chilanzar|Chilonzor|Чиланзар;Sergeli|Sergeli|Сергели'''
UZ = {k: (u, r) for k, u, r in (x.split('|') for x in UZ.split(';'))}
FIX = {1512569: (41.311, 69.28, 'Toshkent')}  # центр города, а не юго-запад
# Русские названия, вписанные вручную: у GeoNames в списке названий болгарские и сербские не отличить от русских («Москова», «Парис»)
import os
HAND = {}
for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ru-names.txt'), encoding='utf8'):
    if l.strip(): HAND.update({(l[:2], a.split('=')[0]): a.split('=')[1] for a in l[3:].strip().split(';')})
RUC = set('RU UZ KZ KG TJ TM BY'.split())  # здесь русскому названию из GeoNames верим, если выбрать правильное написание
def key(a): return re.sub('[ьъ]', '', a.lower()).replace('тс', 'ц').replace('шч', 'щ').replace('э', 'е').replace('ё', 'е').rstrip('й')
def spell(al, a):  # из вариантов одного названия — тот, что с «ь», «э», «щ», «ц» и «-ый»
    return max([x for x in al if RUS.match(x) and key(x) == key(a)] or [a], key=lambda x: (x.count('ь') + len(re.findall(r'(^|[ -])э', x.lower())) + x.endswith('й') - 5 * len(re.findall('ськ|цьк|рьск|[ъ]$|ськ', x)) - x.lower().count('тс') - x.count('шч'), 'ё' in x))
rows, tzs, ccs = [], [], []
def idx(l, x):
    if x not in l: l.append(x)
    return l.index(x)
clean = lambda s: s.replace('`', 'ʻ').replace(';', '').replace('|', '').replace('\\', '')
for v in c.values():
    p, cc = v['population'], v['countrycode']
    if not p >= (5000 if cc in FULL else 30000 if cc in MUS else 15000 if cc == 'RU' else 60000): continue
    al, n, la, lo = v['alternatenames'], v['name'], v['latitude'], v['longitude']
    if v['geonameid'] in FIX: la, lo, n = FIX[v['geonameid']]
    ru, ar, guess = best(al, n), '', ''
    if (cc, n) in HAND: ru = HAND.pop((cc, n))
    elif cc in RUC: ru = spell(al, ru)
    else: guess, ru = ru, ''  # для поиска оставляем, на экране будет латиница
    if cc in ARAB: ar = next((a for a in sorted([a for a in al if ARA.match(a)], key=lambda a: (not a.startswith('ال'), len(a))) if len(a) > 2), '')
    if cc == 'UZ' and n in UZ: other, (n2, ru) = [n], UZ[n]; n = n2
    else: other = []
    if cc in FULL: other += [a for a in al if CYR.match(a) and a != ru][:4]
    if cc in FULL or cc in MUS or p > 500000: other += [a for a in al if LAT.match(a)][:6 if cc in FULL else 3]
    if not ar: other += [a for a in al if ARA.match(a)][:1]
    if guess: other.append(guess)
    seen = []; [seen.append(e) for e in other if e not in seen and e not in (n, ru, ar)]
    rows.append((p, clean(n), clean(ru), clean(ar), '|'.join(map(clean, seen)), round(la, 3), round(lo, 3), idx(ccs, cc), idx(tzs, v['timezone'])))
rows.sort(key=lambda r: -r[0])
out = '// Города: GeoNames (geonames.org), лицензия CC BY 4.0. Собрано tools/cities.py.\n// Строка: название;по-русски;по-арабски;другие названия;широта;долгота;страна;пояс (по убыванию населения)\n'
out += 'window.CITIES={cc:%s,tz:%s,rows:`%s`};\n' % (json.dumps(ccs), json.dumps(tzs), '\n'.join(';'.join(map(str, r[1:])) for r in rows))
open(sys.argv[2], 'w').write(out); print(len(rows), 'городов,', len(out.encode()), 'байт')

print('не нашлись:', '; '.join(c + ' ' + n for c, n in HAND))
