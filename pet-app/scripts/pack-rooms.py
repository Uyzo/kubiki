"""Нарисованные комнаты в игру: python pack-rooms.py <папка с garden-day.png …> <pet/rooms> [имена через запятую]
Кладёт <комната>-day.webp, <комната>-night.webp (1080x1890) и маленькие картинки для магазина t-<комната>.webp. Качество подбирается под размер ~150 КБ."""
import sys, os, io
from PIL import Image
src, dst = sys.argv[1:3]; names = (sys.argv[3] if len(sys.argv) > 3 else 'garden,winter,beach,sakura').split(',')
def enc(im, q): b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return b.getvalue()
for n in names:
    for t in ('day', 'night'):
        f = f'{src}/{n}-{t}.png'
        if os.path.exists(f):
            im = Image.open(f).convert('RGB'); assert im.size == (1080, 1890), im.size; lo, hi = 40, 88
            while hi - lo > 1: m = (lo + hi) // 2; lo, hi = (m, hi) if len(enc(im, m)) <= 158e3 else (lo, m)
            b = enc(im, lo); open(f'{dst}/{n}-{t}.webp', 'wb').write(b); print(n, t, 'качество', lo, len(b) // 1024, 'КБ')
    im = Image.open(f'{dst}/{n}-day.webp').convert('RGB'); k = im.width; y = round(im.height * {'cozy': .20}.get(n, .27)); im.crop((0, y, k, y + k)).resize((264, 264), Image.LANCZOS).save(f'{dst}/t-{n}.webp', quality=80, method=6)
