# Собирает иконку Petwo, картинку для магазина и картинку ссылки из крупных кадров Blender.
# Запуск: python3 pet-app/scripts/make-icons.py <папка с cat_ginger_joy_08.png, dog_golden_joy_08.png, giraffe_classic_joy_08.png>
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
import sys, os
S = sys.argv[1]; R = os.path.join(os.path.dirname(__file__), '..', '..'); A = R + '/pet-app/art'; FONT = R + '/pet/font/'
def load(n): im = Image.open(f'{S}/{n}_08.png').convert('RGBA'); return ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(1.12)).enhance(1.12)
def grad(w, h, a, b):
    g = Image.new('RGB', (1, 256)); [g.putpixel((0, i), tuple(round(a[k] + (b[k] - a[k]) * i / 255) for k in range(3))) for i in range(256)]; return g.resize((w, h), Image.BICUBIC).convert('RGBA')
def heart(sz):   # сердце из двух половинок
    n = 4 * sz; im = Image.new('RGBA', (n, n)); d = ImageDraw.Draw(im); u = n / 92
    def bez(p0, p1, p2, p3): return [tuple((1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k] for k in (0, 1)) for t in [i / 40 for i in range(41)]]
    L = bez((0, 34), (-16, 22), (-34, 8), (-34, -10)) + bez((-34, -10), (-34, -30), (-8, -36), (0, -16)); q = lambda P, f, s=1: [(n / 2 + x * f * u * s, n / 2 + (y + 1) * u * s) for x, y in P]
    for f, c in ((1, (255, 72, 112)), (-1, (206, 18, 62))): d.polygon(q(L, f, 1.16), fill=(255, 255, 255))
    for f, c in ((1, (255, 78, 118)), (-1, (214, 22, 66))): d.polygon(q(L, f), fill=c)
    d.line(q(bez((-26, -10), (-26, -20), (-19, -25), (-12, -24)), 1), fill=(255, 255, 255, 210), width=int(5 * u), joint='curve'); return im.resize((sz, sz), Image.LANCZOS)
def put(b, im, w, cx, cy, flip=False):
    im = im.resize((w, w), Image.LANCZOS); im = im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im; sh = Image.new('RGBA', b.size); x, y = round(cx - w / 2), round(cy - w / 2)
    t = Image.new('RGBA', im.size, (70, 30, 10, 0)); t.putalpha(im.getchannel('A').point(lambda v: v * 0.45)); sh.alpha_composite(t, (max(0, x), max(0, y + w // 60)), (max(0, -x), max(0, -y - w // 60))); b.alpha_composite(sh.filter(ImageFilter.GaussianBlur(w / 55))); b.alpha_composite(im, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
def drop(b, im, x, y): s = Image.new('RGBA', b.size); t = Image.new('RGBA', im.size, (90, 0, 20, 0)); t.putalpha(im.getchannel('A').point(lambda v: v * 0.5)); s.alpha_composite(t, (x, y + im.width // 25)); b.alpha_composite(s.filter(ImageFilter.GaussianBlur(im.width / 22))); b.alpha_composite(im, (x, y))
cat, dog, gir = load('cat_ginger_joy'), load('dog_golden_joy'), load('giraffe_classic_joy')
def heads(n, k, dy, bg):   # две головы рядом и сердце между ними
    b = bg; put(b, dog, round(n * 1.50 * k), n / 2 + n * .235 * k, n / 2 + n * (.36 + dy) * k); put(b, cat, round(n * 1.50 * k), n / 2 - n * .215 * k, n / 2 + n * (.40 + dy) * k); h = round(n * .40 * k); drop(b, heart(h), round(n / 2 - h / 2), round(n / 2 + n * .115 * k)); return b
N = 1024; BG = ((255, 226, 178), (255, 160, 104))
ic = heads(N, 1, -.085, grad(N, N, *BG)); os.makedirs(A, exist_ok=True); ic.convert('RGB').resize((512, 512), Image.LANCZOS).save(A + '/icon-512.png'); ic.convert('RGB').resize((192, 192), Image.LANCZOS).save(R + '/pet/icon-192.png')
fg = heads(N, .66, -.09, Image.new('RGBA', (N, N)))
# адаптивная иконка: низ тел уводим в прозрачность за краем маски
for d, s in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    p = f'{A}/android/mipmap-{d}'; os.makedirs(p, exist_ok=True); fg.resize((s * 108 // 48,) * 2, Image.LANCZOS).save(p + '/ic_launcher_foreground.png')
    for name, r in (('ic_launcher', .22), ('ic_launcher_round', .5)):
        m = Image.new('L', (N, N)); ImageDraw.Draw(m).rounded_rectangle((0, 0, N - 1, N - 1), N * r, fill=255); q = ic.copy(); q.putalpha(m); q.resize((s, s), Image.LANCZOS).save(f'{p}/{name}.png')
# картинка для магазина 1024×500 и для ссылки 1200×630
def banner(w, h, out, sub):
    bg = Image.open(R + '/pet/rooms/garden-day.webp').convert('RGBA'); k = w / bg.width * 1.02; bg = bg.resize((round(bg.width * k), round(bg.height * k)), Image.LANCZOS); y = round(bg.height * .62 - h * .62); b = bg.crop((0, y, w, y + h)).filter(ImageFilter.GaussianBlur(3)); z = h * .93
    put(b, gir, round(z * 1.10), w * .60, h * .50); put(b, dog, round(z * 1.0), w * .905, h * .55); put(b, cat, round(z * .86), w * .745, h * .60)
    v = Image.new('RGBA', (w, h)); px = Image.new('L', (w, 1)); [px.putpixel((i, 0), max(0, round(150 * (1 - i / (w * .55))))) for i in range(w)]; v = Image.new('RGBA', (w, h), (20, 40, 20, 0)); v.putalpha(px.resize((w, h))); b.alpha_composite(v)
    f = ImageFont.truetype(sorted(q for q in [S + '/nunito.ttf'] if os.path.exists(q))[0], round(h * .24)); f2 = ImageFont.truetype(S + '/nunito.ttf', round(h * .078))
    for q, wt in ((f, 900), (f2, 800)):
        try: q.set_variation_by_axes([wt])
        except Exception: pass
    d = ImageDraw.Draw(b); d.text((w * .055, h * .28), 'Petwo', font=f, fill='white'); d.text((w * .06, h * .575), sub, font=f2, fill='white', spacing=h * .02); hs = heart(round(h * .15)); drop(b, hs, round(w * .055), round(h * .12)); b.convert('RGB').save(out, quality=88)
banner(1024, 500, A + '/feature-1024x500.png', 'One lifelike pet.\nTwo owners.'); banner(1200, 630, R + '/pet/og.png', 'One lifelike pet.\nTwo owners.')
