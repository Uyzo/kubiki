"""Собирает кадры анимации зверя в файлы игры.
  python pack-clips.py <clips/окрас> <pet/actor/зверь-окрас> [--max-mb 9] [--q 34]
Вход (договор): <клип>/NN.png (768x640 RGBA, пол y=590, корень x=384; другой холст — в meta "_canvas"), NN_s.png (тень, вдвое мельче), meta.json.
Выход: <группа>.bin (webp-кадры подряд) и index.json: где лежит кадр, как обрезан, тень, насколько он близок к ключевой позе.
Качество --q, а если окрас не укладывается в --max-mb (полосатый мех тяжелее), то ниже. Почти неотличимые соседние кадры хранятся один раз."""
import sys, os, io, json, hashlib, argparse, time
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import webp
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('dst'); ap.add_argument('--max-mb', type=float, default=9.); ap.add_argument('--q', type=int, default=34); ap.add_argument('--qmin', type=int, default=15); ap.add_argument('--hold', type=float, default=.55, help='порог «кадр не изменился», 0 — хранить все'); ap.add_argument('--aq', type=int, default=20)
a = ap.parse_args(); t0 = time.time()
# core нужен сразу после открытия игры, остальное докачивается следом
GROUPS = [('core', ['walk2', 'stop', 'sit', 'hello', 'idle']), ('sit', ['happy', 'stand', 'idle2', 'look']), ('eat', ['go', 'eatin', 'eat', 'eatout']), ('move', ['turn', 'gor', 'walk2r', 'stopr', 'turnr']), ('play', ['bat', 'pounce']), ('sleep', ['lie', 'sleep', 'wake']), ('rest', ['wash', 'sad'])]
SKIP = {'walk': 'walk2', 'walkr': 'walk2r'}  # старый шаг не нужен, если есть новый
meta = json.load(open(os.path.join(a.src, 'meta.json'))); CV = dict(w=768, h=640, floor=590, root=384); CV.update(meta.pop('_canvas', {})); W, H, FL, RX = CV['w'], CV['h'], CV['floor'], CV['root']; meta = {c: m for c, m in meta.items() if isinstance(m, dict) and 'from' in m}; meta = {c: m for c, m in meta.items() if SKIP.get(c) not in meta}
known = [c for _, g in GROUPS for c in g]; GROUPS.append(('more', [c for c in meta if c not in known]))
path = lambda c, i, s='': os.path.join(a.src, c, f'{i:02d}{s}.png')
def small(im):  # уменьшенный кадр с учётом прозрачности — для сравнения поз
    p = np.asarray(im.convert('RGBa').resize((W // 4, H // 4), Image.BOX), np.float32); return p
def dist(p, q):  # насколько различаются два кадра: среднее отличие по площади зверя, 0…255
    d = np.abs(p - q).max(-1); return float(d.sum() / max(1., (np.maximum(p[..., 3], q[..., 3]) > 40).sum()))
clips = {c: m for c, m in meta.items() if os.path.exists(path(c, 0))}
if 'bat' in clips: clips['bat'].setdefault('hit', [15, 26])
missing = [c for c in meta if c not in clips]
if missing: print('НЕТ КАДРОВ:', ', '.join(missing))
th = {c: [] for c in clips}; use = {c: [] for c in clips}; box = {}
for c, m in clips.items():
    n = m['n']; last = None
    for i in range(n):
        im = Image.open(path(c, i)).convert('RGBA')
        if im.size != (W, H): sys.exit(f'{c}/{i:02d}: размер {im.size}, нужен {W}x{H}')
        s = small(im); th[c].append(s)
        if i == n - 1 and not m.get('loop'): continue  # последний кадр равен первому кадру следующего клипа — не хранится
        if last is not None and a.hold and dist(s, th[c][last]) < a.hold: use[c].append(last); continue
        use[c].append(i); last = i; b = im.getchannel('A').point(lambda v: 255 if v > 3 else 0).getbbox() or (0, 0, 1, 1); box[c, i] = b
# ключевые позы: по ним игра узнаёт, где клип можно оборвать и где стык надо смягчить
ref = {}
for pose, order in (('SIT', [('idle', 0), ('look', 0)]), ('STAND', [('go', 0), ('stand', -1)]), ('STANDR', [('gor', 0), ('turn', -1)]), ('WALK', [('walk2', 0)]), ('WALKR', [('walk2r', 0)]), ('EAT', [('eat', 0)]), ('SLEEP', [('sleep', 0)])):
    for c, i in order:
        if c in th: ref[pose] = th[c][i]; break
# спокойные клипы разглядывают подолгу — им качество выше, быстрым движениям ниже
MORE = {c: 10 for c in ('idle', 'idle2', 'look', 'hello', 'sleep', 'happy', 'wash', 'sad')}
def cut(c, i):  # почти прозрачное и почти плотное — до конца: край тот же, а места альфа занимает вдвое меньше
    p = np.array(Image.open(path(c, i)).convert('RGBA').crop(box[c, i])); al = p[..., 3]; al[al > 230] = 255; al[al < 12] = 0; return p
def enc(c, i, q): return webp.enc(cut(c, i), max(1, min(100, q + MORE.get(c, -6))), aq=a.aq)
keys = list(box); probe = keys[::max(1, len(keys) // 50)]; lim = a.max_mb * 1e6 * .955; q = a.q
size = lambda q: sum(len(enc(*k, q)) for k in probe) / len(probe) * len(keys)
if size(q) > lim:
    lo, hi = a.qmin, a.q
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if size(mid) > lim: hi = mid
        else: lo = mid
    q = lo
q = max(q, a.qmin); print(f'кадров {sum(m["n"] for m in clips.values())}, разных {len(keys)}, качество {q}')
def shadows(c, n):  # тени клипа одним листом, вдвое мельче (они мягкие)
    S = [Image.open(path(c, i, '_s')).convert('RGBA') if os.path.exists(path(c, i, '_s')) else None for i in range(n)]
    if not any(S): return None
    k = 4; S = [(s or Image.new('RGBA', (W // 2, H // 2))).resize((W // k, H // k), Image.BOX) for s in S]
    bs = [s.getchannel('A').point(lambda v: 255 if v > 2 else 0).getbbox() for s in S]; bs = [b for b in bs if b]
    if not bs: return None
    x0, y0, x1, y1 = min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs); w, h = x1 - x0 + 2, y1 - y0 + 2; cols = max(1, min(n, 1024 // w))
    sh = Image.new('RGBA', (cols * w, (n + cols - 1) // cols * h)); [sh.paste(s.crop((x0 - 1, y0 - 1, x0 - 1 + w, y0 - 1 + h)), (i % cols * w, i // cols * h)) for i, s in enumerate(S)]
    b = io.BytesIO(); sh.save(b, 'WEBP', quality=60, alpha_quality=70, method=5); f = W / S[0].width
    return b.getvalue(), dict(w=w, h=h, cols=cols, x=(x0 - 1) * f, y=(y0 - 1) * f, k=f)
def ground(c, i):  # где лапы касаются пола: низ зверя по 64 столбцам, для ворса поверх лап
    al = np.asarray(Image.open(path(c, i)).getchannel('A')) > 120; al = al[:, :W // 12 * 12].reshape(H, W // 12, 12).any(2); b = np.where(al.any(0), H - al[::-1].argmax(0), 0); a2 = np.vstack([al[::-1], np.zeros((1, al.shape[1]), bool)]); lo = a2.argmax(0); th_ = [int((~a2[k:, j]).argmax()) if al[:, j].any() else 0 for j, k in enumerate(lo)]  # и какой толщины там тело: на тонком хвосте ворс ниже
    return ''.join(chr(40 + min(80, max(0, int(v) - FL + 30))) for v in b), ''.join(chr(40 + min(80, t // 2)) for t in th_)
def heads(c, n, fr, to):  # где макушка в каждом кадре: для облачка с репликой, сердечек и «z»
    r = [[p[0] - RX, p[1]] for p in (clips[c].get('head') or [])[:n]]  # аниматор посчитал сам (жираф: голова бывает и у пола, и на спине)
    for i in range(0 if r else n):
        al = np.asarray(Image.open(path(c, i)).getchannel('A')) > 120; xs = np.where(al.any(0))[0]; t = (i + .5) / n; right = to.endswith('R') if (fr.endswith('R') != to.endswith('R') and t > .5) else fr.endswith('R'); x0, x1 = (xs[-1] - 150, xs[-1]) if right else (xs[0], xs[0] + 150)
        col = al[:, max(0, x0):x1 + 1]; ys = np.where(col.any(1))[0]; r.append([(x0 + x1) / 2 - RX, float(ys[0])])
    r = np.array(r); p = np.pad(r, ((3, 3), (0, 0)), 'edge'); r = np.stack([p[i:i + n] for i in range(7)]).mean(0); return [[int(round(x)), int(round(y))] for x, y in r]
os.makedirs(a.dst, exist_ok=True); out = dict(v=2, w=W, h=H, root=RX, floor=FL, q=q, groups={}, clips={}); tot = 0; SOFT = 6.
sit = [box[k] for k in keys if k[0] == 'idle'] or [(0, 90, 1, 1)]; out['tall'] = FL - min(b[1] for b in sit)
for g, names in GROUPS:
    names = [c for c in names if c in clips]
    if not names: continue
    buf = bytearray()
    for c in names:
        m = clips[c]; n = m['n'] - (not m.get('loop')); e = {k: v for k, v in m.items() if k not in ('n', 'mouth', 'paw', 'head')}; e.update(g=g, n=n, f=[], s=[], g_=[], t_=[]); pos = {}
        for i in range(n):
            u = use[c][i]
            if u not in pos: d = enc(c, u, q); b = box[c, u]; pos[u] = len(e['f']); e['f'].append([len(buf), len(d), b[0], b[1], b[2] - b[0], b[3] - b[1]]); buf += d; g_, t_ = ground(c, u); e['g_'].append(g_); e['t_'].append(t_)
            e['s'].append(pos[u])
        for k in ('mouth', 'paw'):
            if m.get(k): e[k] = [p and [round(p[0]), round(p[1])] for p in m[k][:n]]
        if e['from'] == e['to'] and e['to'] in ref: e['near'] = [min(255, round(dist(s, ref[e['to']]) * 2)) for s in th[c][:n]]
        e['h'] = heads(c, n, e['from'], e['to'])
        ends = [round(dist(th[c][i], ref[p]), 2) if p in ref else -1 for p, i in ((e['from'], 0), (e['to'], -1))]; ends[1] = 0 if m.get('loop') else ends[1]; e['soft'] = [int(d > SOFT) for d in ends]
        if max(ends) > .8: print('    стык не точный:', c, ends)
        r = shadows(c, n)
        if r: e['sh'] = dict(o=len(buf), l=len(r[0]), **r[1]); buf += r[0]
        out['clips'][c] = e
    open(os.path.join(a.dst, g + '.bin'), 'wb').write(buf); out['groups'][g] = dict(v=hashlib.md5(buf).hexdigest()[:8], size=len(buf)); tot += len(buf); print(f'  {g}: {len(buf) / 1e6:.2f} МБ  ' + ' '.join(names), flush=True)
json.dump(out, open(os.path.join(a.dst, 'index.json'), 'w'), separators=(',', ':'))
print(f'всего {tot / 1e6:.2f} МБ, index.json {os.path.getsize(os.path.join(a.dst, "index.json")) // 1024} КБ, {time.time() - t0:.0f} с; мягкие стыки: ' + (', '.join(f'{c}{e["soft"]}' for c, e in out['clips'].items() if any(e['soft'])) or 'нет'))
