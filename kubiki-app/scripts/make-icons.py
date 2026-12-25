# Рисует иконку «Кубиков» и картинку для магазина без внешних файлов (Python + Pillow).
# Запуск: python3 scripts/make-icons.py → art/*.png, art/android/mipmap-*/… и ../icon-192.png
# Сюжет: на солнечном фоне фигура-уголок опускается в ряд, и собранный ряд светится.
from PIL import Image, ImageDraw, ImageFilter
import os, random
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'art')
TOP, BOT = (255, 196, 66), (255, 112, 46)
RED, YEL, GRN, BLU, PUR = (255, 80, 84), (255, 214, 72), (52, 199, 112), (52, 150, 255), (164, 98, 255)
S = 4

def mix(a, b, k): return tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))

def cube(im, x, y, s, col, glow=False):
    """Выпуклый кубик: тень, тёмный низ, светлая грань сверху, блик."""
    g = s * 0.045; r = s * 0.2; d = ImageDraw.Draw(im)
    d.rounded_rectangle([x + g, y + g + s * 0.06, x + s - g, y + s - g + s * 0.06], r, fill=mix(col, (30, 10, 40), 0.45))
    d.rounded_rectangle([x + g, y + g, x + s - g, y + s - g], r, fill=mix(col, (255, 255, 255), 0.35))
    d.rounded_rectangle([x + g, y + g + s * 0.07, x + s - g, y + s - g], r, fill=col)
    d.rounded_rectangle([x + s * 0.17, y + s * 0.17, x + s * 0.83, y + s * 0.83], r * 0.75, fill=mix(col, (255, 255, 255), 0.17))
    d.rounded_rectangle([x + s * 0.24, y + s * 0.22, x + s * 0.5, y + s * 0.32], s * 0.05, fill=mix(col, (255, 255, 255), 0.72))

def sky(W, H):
    im = Image.new('RGBA', (1, H)); [im.putpixel((0, y), mix(TOP, BOT, y / H) + (255,)) for y in range(H)]
    im = im.resize((W, H)); sp = Image.new('RGBA', (W, H), (255, 240, 170, 0))
    ImageDraw.Draw(sp).ellipse([W * 0.5 - H * 0.55, -H * 0.35, W * 0.5 + H * 0.55, H * 0.75], fill=(255, 240, 170, 130))
    im.alpha_composite(sp.filter(ImageFilter.GaussianBlur(H * 0.12))); return im

def scene(im, cx, cy, s):
    """Ряд из трёх кубиков, над ним уголок, который его достраивает. (cx, cy) — центр рисунка, s — размер кубика."""
    W, H = im.size; x0, y0 = cx - 1.5 * s, cy - 1.66 * s
    row = y0 + 2.25 * s
    gl = Image.new('RGBA', (W, H), (255, 255, 255, 0))
    ImageDraw.Draw(gl).rounded_rectangle([x0 - s * 0.16, row - s * 0.16, x0 + 3 * s + s * 0.16, row + s * 1.2], s * 0.35, fill=(255, 255, 255, 235))
    im.alpha_composite(gl.filter(ImageFilter.GaussianBlur(s * 0.2)))
    for i, c in enumerate((BLU, None, GRN)):
        if c: cube(im, x0 + i * s, row, s, c)
    sh = Image.new('RGBA', (W, H), (120, 30, 0, 0)); d = ImageDraw.Draw(sh)
    ly = y0
    piece = [(0, 0), (1, 0), (1, 1)]
    for px, py in piece: d.rounded_rectangle([x0 + px * s, ly + py * s + s * 0.16, x0 + (px + 1) * s, ly + (py + 1) * s + s * 0.16], s * 0.2, fill=(120, 30, 0, 120))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(s * 0.1)))
    # пустое место в ряду, куда падает уголок
    e = ImageDraw.Draw(im); m = s * 0.1
    e.rounded_rectangle([x0 + s + m, row + m, x0 + 2 * s - m, row + s - m], s * 0.16, outline=RED + (255,), width=int(s * 0.055))
    for px, py in piece: cube(im, x0 + px * s, ly + py * s, s, RED)

def icon(size, bg=True, scale=1.0, round_=False):
    W = size * S; im = sky(W, W) if bg else Image.new('RGBA', (W, W), (0, 0, 0, 0))
    scene(im, W / 2, W / 2, W * 0.235 * scale)
    if round_:
        m = Image.new('L', (W, W), 0); ImageDraw.Draw(m).ellipse([0, 0, W, W], fill=255); im.putalpha(m)
    return im.resize((size, size), Image.LANCZOS)

def feature():
    W, H = 1024 * S, 500 * S; im = sky(W, H); rnd = random.Random(11)
    fade = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for k in range(34):
        c = [RED, YEL, GRN, BLU, PUR][k % 5]; s = H * rnd.uniform(0.07, 0.17); side = k % 2
        x = rnd.uniform(-s * 0.4, W * 0.24) if side else rnd.uniform(W * 0.76 - s, W - s * 0.6)
        cube(fade, x, rnd.uniform(-s * 0.5, H - s * 0.4), s, c)
    im.alpha_composite(fade); scene(im, W / 2, H / 2, H * 0.225)
    return im.resize((1024, 500), Image.LANCZOS).convert('RGB')

os.makedirs(OUT, exist_ok=True)
icon(512).convert('RGB').save(os.path.join(OUT, 'icon-512.png'))
feature().save(os.path.join(OUT, 'feature-1024x500.png'))
icon(192).convert('RGB').save(os.path.join(HERE, '..', '..', 'icon-192.png'))
for name, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    dd = os.path.join(OUT, 'android', 'mipmap-' + name); os.makedirs(dd, exist_ok=True)
    icon(int(48 * k)).save(os.path.join(dd, 'ic_launcher.png')); icon(int(48 * k), scale=0.82, round_=True).save(os.path.join(dd, 'ic_launcher_round.png'))
    icon(int(108 * k), bg=False, scale=0.66).save(os.path.join(dd, 'ic_launcher_foreground.png'))
print('ok')
