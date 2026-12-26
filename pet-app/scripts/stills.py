"""Неподвижные портреты для значка, магазина, первого экрана и виджета: python stills.py <pet/pets> <зверь-окрас>=<картинка RGBA> …
Картинка — idle/00.png из кадров (или крупный рисунок). Все звери вписаны одинаково: 480x480, лапы на 95% высоты. Печатает, где лицо."""
import sys, os
import numpy as np
from PIL import Image
dst = sys.argv[1]; S = 480
for a in sys.argv[2:]:
    n, f = a.split('=', 1); im = Image.open(f).convert('RGBA'); b = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox(); im = im.crop(b)
    k = min(S * .90 / im.height, S * .94 / im.width); im = im.convert('RGBa').resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).convert('RGBA')
    al = np.asarray(im)[..., 3] > 120; top = np.where(al.any(1))[0][0]; h = al[top + int(.12 * im.height):top + int(.24 * im.height)]; xs = np.where(h.any(0))[0]
    o = Image.new('RGBA', (S, S)); x = (S - im.width) // 2; y = round(S * .95) - im.height; o.paste(im, (x, y)); o.save(f'{dst}/{n}.webp', quality=86, alpha_quality=80, method=6)
    print(n, os.path.getsize(f'{dst}/{n}.webp') // 1024, 'КБ; голова по x', round((x + (xs[0] + xs[-1]) / 2) / S, 3), 'верх', round(y / S, 3))
