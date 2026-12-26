"""Картинка для магазина 1024x500 и для ссылки 1200x630: кошка, собака и жирафёнок в нарисованном саду, название кистью.
  python pet-app/scripts/make-feature.py     ->  pet-app/art/feature-1024x500.png, pet/og.jpg"""
import os, sys, numpy as np
from PIL import Image, ImageFilter, ImageEnhance
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from lettering import word
R = H + '/../..'; S = R + '/pet-app/art/src/'; f4 = np.float32
def scene(w, h, out, room='garden', cy=.60, K=1.):
    k = 2; W, Hh = w * k, h * k; bg = Image.open(f'{R}/pet/rooms/{room}-day.webp').convert('RGB'); z = W / bg.width; bg = bg.resize((W, round(bg.height * z)), Image.LANCZOS); y = round(bg.height * cy); b = bg.crop((0, y, W, y + Hh)); far = b.filter(ImageFilter.GaussianBlur(3 * k)); m = np.clip((np.mgrid[0:Hh, 0:W][0] / Hh - .30) / .3, 0, 1); b = Image.composite(b, far, Image.fromarray((m * 255).astype(np.uint8))).convert('RGBA')
    glow = np.exp(-(((np.mgrid[0:Hh, 0:W][1] / W - .70) / .34) ** 2 + ((np.mgrid[0:Hh, 0:W][0] / Hh - .45) / .6) ** 2)).astype(f4); a = np.asarray(b.convert('RGB'), f4); a = a * (.86 + .20 * glow[..., None]) + np.array([26, 18, 2], f4) * glow[..., None]; b = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
    def put(n, x, foot, high, box): # box — верх и низ зверя на листе 900
        s = high * Hh / (box[1] - box[0]); q = round(900 * s)
        for part, al in (('shadow', .9), ('full', 1)):
            im = Image.open(f'{S}{n}-{part}.webp').convert('RGBa').resize((q, q), Image.LANCZOS).convert('RGBA'); im = im if al == 1 else Image.composite(im, Image.new('RGBA', im.size), im.getchannel('A').point(lambda v: v * al)); X, Y = round(x * W - 450 * s), round(foot * Hh - box[1] * s); t = Image.new('RGBA', (W, Hh)); t.paste(im, (X, Y)); b.alpha_composite(t)
    put('giraffe', .885, .885, .85 * K, (36, 838)); put('dog', .625, .925, .72 * K, (109, 843)); put('cat', .775, .96, .56 * K, (58, 841))
    v = np.clip(1 - np.mgrid[0:Hh, 0:W][1] / W / .52, 0, 1); s = Image.new('RGBA', (W, Hh), (34, 58, 36, 0)); s.putalpha(Image.fromarray((v * 70).astype(np.uint8))); t = word(round(W * .43 / 3.42)); r = Image.new('RGBA', (W, Hh)); r.alpha_composite(s); r.alpha_composite(t, (round(W * .04), round(Hh * .30))); b.alpha_composite(r)
    b = ImageEnhance.Color(b.convert('RGB')).enhance(1.06).resize((w, h), Image.LANCZOS); b.save(out, **(dict(quality=88) if out.endswith('jpg') else dict(optimize=True))); print(out, b.size, os.path.getsize(out) // 1024, 'КБ')
if __name__ == '__main__': d = sys.argv[1] if len(sys.argv) > 1 else None; scene(1024, 500, (d + '/feature.png') if d else R + '/pet-app/art/feature-1024x500.png', cy=.50); scene(1200, 630, (d + '/og.jpg') if d else R + '/pet/og.jpg', cy=.50, K=.92)
