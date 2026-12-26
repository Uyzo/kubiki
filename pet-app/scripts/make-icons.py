"""Значок Petwo, значки Android, заставка: щека к щеке кошка и собака на тёплом мазковом фоне, над ними сердце.
  python pet-app/scripts/make-icons.py [папка для пробы]     исходники — pet-app/art/src: cat.png, dog.png (рисунки по пояс, 1400x1400), heart.png (плоская фигура)
Без папки пишет pet-app/art/icon-512.png, pet/icon-192.png, pet-app/art/android/* (обычный, круглый, двухслойный значок и заставка)."""
import sys, os, importlib.util, numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import eng
R = os.path.join(H, '..', '..'); A = R + '/pet-app/art'; S = A + '/src/'; f4 = np.float32
_s = importlib.util.spec_from_file_location('paint_icons', H + '/paint-icons.py'); PI = importlib.util.module_from_spec(_s); _s.loader.exec_module(PI)
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], f4) / 255; sst = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
ramp = lambda v, st: np.stack([np.interp(v, [s[0] for s in st], [hx(s[1])[k] for s in st]) for k in range(3)], -1).astype(f4)

def backdrop(w, h, cx, cy, stops, seed=3, big=1.):
    """тёплый фон широкими мазками: светлое пятно в (cx, cy), к краям темнее; мазки идут дугой вокруг пятна"""
    r = np.random.default_rng(seed); y, x = np.mgrid[0:h, 0:w].astype(f4); X, Y = (x - cx * w) / max(w, h), (y - cy * h) / max(w, h); d = np.hypot(X, Y * 1.05) + (eng.noise2(h, w, 180, r, 2) - .5) * .16
    C = ramp(d, stops); cv = C.copy(); al = np.ones((h, w), f4); g = eng.paper(np.random.default_rng(5)); a = np.arctan2(Y, X) + np.pi / 2 + (eng.noise2(h, w, 260, r, 1) - .5) * 1.5; tx, ty = np.cos(a).astype(f4), np.sin(a).astype(f4); M = np.ones((h, w), f4); k = max(w, h) / 1024 * big
    for n, wd, ln, op, js in ((900, (34, 70), (120, 330), (.25, .55), .022), (900, (16, 34), (70, 220), (.2, .5), .026), (500, (5, 12), (40, 150), (.2, .45), .03)):
        n = int(n * w * h / 1024 ** 2 / big ** 2); X0 = r.uniform(0, w, n); Y0 = r.uniform(0, h, n); l = r.uniform(*ln, n) * k; hw = r.uniform(*wd, n) * k / 2; i, j = np.clip(Y0, 0, h - 1).astype(int), np.clip(X0, 0, w - 1).astype(int)
        px, py, pn = eng.trace((X0 - tx[i, j] * l / 2).astype(f4), (Y0 - ty[i, j] * l / 2).astype(f4), l.astype(f4), np.maximum(l / 20, 2).astype(f4), tx, ty, 1., M, .4, r.uniform(.1, .5, n).astype(f4), int(r.integers(1 << 20)), 30)
        c = C[i, j] + r.normal(0, js, n)[:, None] * np.array([[1., .4, -.5]]) + r.normal(0, js, n)[:, None]; one = lambda s: np.full(n, s, f4)
        eng.paint(cv, al, g, px, py, pn, hw.astype(f4), np.clip(c + .015, 0, 1).astype(f4), np.clip(c - .015, 0, 1).astype(f4), r.uniform(*op, n).astype(f4), r.uniform(.15, .6, n).astype(f4), one(.6), r.integers(1, 1 << 22, n), one(3.), one(.05))
    return Image.fromarray((np.clip(cv, 0, 1) * 255 + .5).astype(np.uint8)).convert('RGBA')
def painted(im, sz, seed=44, soft=1.): # плоская фигура 640x640 -> нарисованная, sz точек
    return PI.cell(PI.paint(im, seed, soft=soft), sz)
def shade(im, col, a, blur, dx=0, dy=0): # мягкая тень по силуэту
    o = Image.new('RGBA', im.size, col + (0,)); m = im.getchannel('A').point(lambda v: v * a); t = Image.new('L', im.size); t.paste(m, (round(dx), round(dy))); o.putalpha(t.filter(ImageFilter.GaussianBlur(blur))); return o
def place(im, n, k, rot, ax, ay, X, Y): # точка (ax, ay) рисунка встаёт в (X, Y) холста n, масштаб k, поворот rot (+ против часовой)
    t = np.deg2rad(rot); c, s = np.cos(t) / k, np.sin(t) / k; return im.transform((n, n), Image.AFFINE, (c, -s, ax - c * X + s * Y, s, c, ay - s * X - c * Y), Image.BICUBIC)
def cut_shadow(a, b, col, al, blur, dx, dy): # тень от a, но только на b
    s = shade(a, col, al, blur, dx, dy); m = np.asarray(s.getchannel('A'), f4) * np.asarray(b.getchannel('A'), f4) / 255; s.putalpha(Image.fromarray(m.astype(np.uint8))); return s

def pair(N, z=1., cx=.5, cy=.5, heart=True):
    """две головы щека к щеке на прозрачном холсте NxN; z — масштаб вокруг (cx, cy)"""
    u = N / 1024 * z; P = lambda x, y: (N * cx + (x - 512) * u, N * cy + (y - 512) * u); cat, dog = Image.open(S + 'cat.png').convert('RGBA'), Image.open(S + 'dog.png').convert('RGBA')
    D = place(dog, N, 1.30 * u, 15, 437, 372, *P(752, 520)); C = place(cat, N, 1.42 * u, -9, 412, 360, *P(298, 600)); o = Image.new('RGBA', (N, N))
    o.alpha_composite(shade(D, (120, 40, 30), .35, 26 * u, 0, 14 * u)); o.alpha_composite(D); o.alpha_composite(cut_shadow(C, D, (84, 40, 80), .55, 16 * u, 12 * u, 6 * u)); o.alpha_composite(C)
    if heart: h = round(330 * u); t = HEART.resize((h, h), Image.LANCZOS); q = Image.new('RGBA', (N, N)); x, y = P(528, 142); q.paste(t, (round(x - h / 2), round(y - h / 2))); o.alpha_composite(shade(q, (130, 30, 40), .45, 12 * u, 0, 9 * u)); o.alpha_composite(q)
    return o
BG = ((0, '#fff0c0'), (.13, '#ffe09a'), (.26, '#ffb868'), (.42, '#f58453'), (.60, '#dc5450'), (.85, '#b43a55'))
def grade(im): # чуть ярче и плотнее: на экране телефона значок маленький
    from PIL import ImageEnhance as E; a = im.getchannel('A'); q = E.Color(E.Contrast(E.Brightness(im.convert('RGB')).enhance(1.05)).enhance(1.06)).enhance(1.12).convert('RGBA'); q.putalpha(a); return q
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else None; N = 1024; HEART = painted(Image.open(S + 'heart.png'), 512); bg = backdrop(N, N, .5, .2, BG, seed=7)
    ic = bg.copy(); ic.alpha_composite(grade(pair(N, .96, .5, .5)))
    if out:
        os.makedirs(out, exist_ok=True); ic.convert('RGB').save(out + '/icon.png'); W = Image.new('RGB', (1024 + 420, 1024), 'white'); W.paste(ic.convert('RGB'), (0, 0)); y = 20
        for s in (192, 128, 96, 72, 48, 36): m = Image.new('L', (s * 4, s * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, s * 4 - 1, s * 4 - 1), s * .88, fill=255); W.paste(ic.convert('RGB').resize((s, s), Image.LANCZOS), (1060, y), m.resize((s, s), Image.LANCZOS)); W.paste(ic.convert('RGB').resize((s, s), Image.LANCZOS), (1260, y)); y += s + 24
        W.save(out + '/sheet.png'); sys.exit()
    ic = ic.convert('RGB'); ic.resize((512, 512), Image.LANCZOS).save(A + '/icon-512.png', optimize=True); ic.resize((192, 192), Image.LANCZOS).save(R + '/pet/icon-192.png', optimize=True)
    # двухслойный значок: из 108 видно 72, круглая маска режет углы, поэтому головы мельче, а плечи уходят за край
    fg = grade(pair(N, .605, .5, .505)); bk = backdrop(N, N, .5, .33, [(p * .72, c) for p, c in BG], seed=5)
    full = bk.copy(); full.alpha_composite(fg); e = N // 6; round_ = full.crop((e, e, N - e, N - e)).resize((N, N), Image.LANCZOS)
    def masked(im, r): m = Image.new('L', (N, N)); ImageDraw.Draw(m).rounded_rectangle((0, 0, N - 1, N - 1), N * r, fill=255); q = im.convert('RGBA'); q.putalpha(m); return q
    for d, s in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
        p = f'{A}/android/mipmap-{d}/'; os.makedirs(p, exist_ok=True); big = (s * 108 // 48,) * 2; fg.resize(big, Image.LANCZOS).save(p + 'ic_launcher_foreground.png', optimize=True); bk.convert('RGB').resize(big, Image.LANCZOS).save(p + 'ic_launcher_background.png', optimize=True)
        masked(ic, .22).resize((s, s), Image.LANCZOS).save(p + 'ic_launcher.png', optimize=True); masked(round_, .5).resize((s, s), Image.LANCZOS).save(p + 'ic_launcher_round.png', optimize=True)
    # заставка: те же двое в круге с живым мазковым краем, фон — цвет игры (его кладёт patch-android.js)
    y, x = np.mgrid[0:N, 0:N].astype(f4); r_ = np.random.default_rng(9); a = np.arctan2(y - N / 2, x - N / 2); d = np.hypot(x - N / 2, y - N / 2) + (eng.noise2(N, N, 60, r_, 2) - .5) * 46; q = masked(round_, .5); q.putalpha(Image.fromarray((sst(-d, -N * .468, -N * .455) * 255).astype(np.uint8)))
    p = A + '/android/drawable-xxhdpi'; os.makedirs(p, exist_ok=True); q.resize((600, 600), Image.LANCZOS).save(p + '/splash_pets.png', optimize=True)
    # как виджет выглядит в списке виджетов
    n = 480; c = backdrop(n, n, .45, .4, ((0, '#fff6e2'), (.5, '#ffe3bd'), (.9, '#ffcf9e')), seed=8); pet = Image.open(R + '/pet/pets/cat-ginger.webp').convert('RGBA').resize((400, 400), Image.LANCZOS); c.alpha_composite(pet, (40, 28)); c.alpha_composite(HEART.resize((92, 92), Image.LANCZOS), (14, 14))
    from PIL import ImageFont; w = Image.new('RGBA', (n, n)); m = Image.new('L', (n * 2, n * 2)); ImageDraw.Draw(m).rounded_rectangle((0, 0, n * 2 - 1, n * 2 - 1), 150, fill=255); c.putalpha(m.resize((n, n), Image.LANCZOS)); p = A + '/android/drawable-nodpi'; os.makedirs(p, exist_ok=True); c.save(p + '/widget_preview.png', optimize=True)
    W = Image.new('RGB', (1500, 520), (120, 140, 170)); W.paste(ic.resize((480, 480)), (10, 20))
    for i, r in enumerate((.5, .28)): t = masked(round_, r).resize((230, 230), Image.LANCZOS); W.paste(t, (510, 20 + i * 250), t)
    t = q.resize((480, 480), Image.LANCZOS); W.paste((255, 233, 210), (750, 0, 1100, 520)); t = q.resize((330, 330), Image.LANCZOS); W.paste(t, (760, 95), t); t = c.resize((330, 330), Image.LANCZOS); W.paste(t, (1130, 95), t)
    for i, s in enumerate((96, 72, 48)): t = masked(round_, .5).resize((s, s), Image.LANCZOS); W.paste(t, (1130 + i * 110, 435), t)
    os.makedirs('/tmp/petwo', exist_ok=True); W.save('/tmp/petwo/icons.png'); print('значки готовы; проба — /tmp/petwo/icons.png')
