# Рисует иконку «Выхода» и картинку для магазина без внешних файлов (Python + Pillow).
# Запуск: python3 scripts/make-icons.py → art/*.png и art/android/mipmap-*/…
# Сюжет иконки: тёмное поле, красный блок выезжает через светящиеся красные ворота справа, рядом жёлтый, синий и зелёный.
from PIL import Image, ImageDraw, ImageFilter
import os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'art')
BG = (43, 36, 32); BOARD = (58, 50, 44); CELL = (70, 61, 54)
RED, YEL, GRN, BLU, PUR = (255, 90, 78), (255, 194, 61), (62, 196, 109), (58, 160, 255), (176, 108, 255)
S = 4  # рисуем крупно и уменьшаем — так края гладкие

def shade(c, k): return tuple(max(0, min(255, int(v * k))) for v in c)

def block(d, x0, y0, x1, y1, col, r):
    d.rounded_rectangle([x0, y0 + r * 0.25, x1, y1 + r * 0.25], r, fill=shade(col, 0.62))   # тень снизу
    d.rounded_rectangle([x0, y0, x1, y1], r, fill=col)
    d.rounded_rectangle([x0 + r * 0.45, y0 + r * 0.3, x1 - r * 0.45, y0 + r * 0.75], r * 0.3, fill=shade(col, 1.25))  # блик

def scene(W, H, ox, oy, cs, glow_img):
    """Поле 4×4 с левым верхним углом (ox, oy), клетка cs. Возвращает RGBA-слой."""
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    g = cs * 0.12; pad = cs * 0.22
    d.rounded_rectangle([ox - pad, oy - pad, ox + 4 * cs + pad, oy + 4 * cs + pad], cs * 0.45, fill=BOARD)
    for i in range(4):
        for j in range(4):
            d.rounded_rectangle([ox + i * cs + g, oy + j * cs + g, ox + (i + 1) * cs - g, oy + (j + 1) * cs - g], cs * 0.18, fill=CELL)
    # ворота на правом краю 2-й строки: свечение под блоками, сами ворота чуть выше и ниже блока
    gx = ox + 4 * cs + pad * 0.1; gy0, gy1 = oy + 1 * cs - cs * 0.1, oy + 2 * cs + cs * 0.1
    gl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(gl).rounded_rectangle([gx - cs * 0.25, gy0 - cs * 0.15, gx + cs * 0.35, gy1 + cs * 0.15], cs * 0.2, fill=RED + (255,))
    L.alpha_composite(gl.filter(ImageFilter.GaussianBlur(cs * 0.3)))
    d.rounded_rectangle([gx, gy0, gx + cs * 0.14, gy1], cs * 0.07, fill=(255, 140, 128))
    r = cs * 0.2
    block(d, ox + 0 * cs + g, oy + 0 * cs + g, ox + 1 * cs - g, oy + 2 * cs - g, YEL, r)          # жёлтый 1×2
    block(d, ox + 1 * cs + g, oy + 2 * cs + g, ox + 3 * cs - g, oy + 3 * cs - g, BLU, r)          # синий 2×1
    block(d, ox + 0 * cs + g, oy + 3 * cs + g, ox + 1 * cs - g, oy + 4 * cs - g, GRN, r)          # зелёный 1×1
    block(d, ox + 1 * cs + g, oy + 0 * cs + g, ox + 2 * cs - g, oy + 1 * cs - g, PUR, r)          # фиолетовый 1×1
    block(d, ox + 3 * cs + g, oy + 2 * cs + g, ox + 4 * cs - g, oy + 4 * cs - g, YEL, r)          # жёлтый 1×2
    # красный 2×1 выезжает за ворота, за ним полоски движения
    rx = ox + 3.3 * cs; cy = oy + 1.5 * cs
    for k, (ln, a) in enumerate(((1.1, 170), (0.8, 120), (0.55, 80))):
        yy = cy + (k - 1) * cs * 0.22; d.rounded_rectangle([rx - cs * ln, yy - cs * 0.035, rx - cs * 0.12, yy + cs * 0.035], cs * 0.035, fill=(255, 150, 140, a))
    block(d, rx + g, oy + 1 * cs + g, rx + 2 * cs - g, oy + 2 * cs - g, RED, r)
    return L

def canvas(W, H, bg=True):
    im = Image.new('RGBA', (W, H), BG + (255,) if bg else (0, 0, 0, 0))
    if bg:  # мягкое пятно света в центре
        sp = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sp).ellipse([W * 0.1, H * 0.05, W * 0.9, H * 0.95], fill=(90, 72, 60, 150))
        im.alpha_composite(sp.filter(ImageFilter.GaussianBlur(min(W, H) * 0.12)))
    return im

def icon(size, bg=True, scale=1.0):
    W = size * S; im = canvas(W, W, bg)
    cs = W * 0.155 * scale; ox = W / 2 - 2.6 * cs; oy = W / 2 - 2 * cs
    glow = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    layer = scene(W, W, ox, oy, cs, glow)
    im.alpha_composite(layer); im.alpha_composite(glow)
    return im.resize((size, size), Image.LANCZOS)

def feature():
    W, H = 1024 * S, 500 * S; im = canvas(W, H)
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    cs = H * 0.16; layer = scene(W, H, W / 2 - 2.7 * cs, H / 2 - 2 * cs, cs, glow)
    d = ImageDraw.Draw(im)  # россыпь блоков по краям
    import random; rnd = random.Random(7)
    for k in range(26):
        c = [RED, YEL, GRN, BLU, PUR][k % 5]; s = cs * rnd.uniform(0.35, 0.7); x = rnd.choice([rnd.uniform(-s * 0.3, W * 0.2 - s), rnd.uniform(W * 0.8, W - s * 0.7)]); y = rnd.uniform(-s, H)
        block(d, x, y, x + s, y + s, shade(c, 0.85), s * 0.22)
    im.alpha_composite(layer); im.alpha_composite(glow)
    return im.resize((1024, 500), Image.LANCZOS).convert('RGB')

os.makedirs(OUT, exist_ok=True)
icon(512).convert('RGB').save(os.path.join(OUT, 'icon-512.png'))
feature().save(os.path.join(OUT, 'feature-1024x500.png'))
icon(192).save(os.path.join(OUT, 'icon-192.png'))   # для PWA
# Android: обычная иконка (48dp) и слой адаптивной иконки (108dp, рисунок в центральных 66dp)
for name, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    dd = os.path.join(OUT, 'android', 'mipmap-' + name); os.makedirs(dd, exist_ok=True)
    i = icon(int(48 * k)); i.save(os.path.join(dd, 'ic_launcher.png')); i.save(os.path.join(dd, 'ic_launcher_round.png'))
    icon(int(108 * k), bg=False, scale=0.62).save(os.path.join(dd, 'ic_launcher_foreground.png'))
print('ok')
