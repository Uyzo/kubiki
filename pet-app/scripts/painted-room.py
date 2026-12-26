"""Комната гуашью: дневная картинка как есть, ночная — та же, перекрашенная в лунный свет с горящей лампой.
python painted-room.py <room.png> <pet/rooms/cozy>  ->  cozy-day.webp, cozy-night.webp"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
src, dst = sys.argv[1:3]; im = Image.open(src).convert('RGB'); im.save(dst + '-day.webp', quality=82, method=6)
c = np.asarray(im, np.float32) / 255; h, w = c.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); y /= h; x /= w
g = c @ np.array([.3, .59, .11], np.float32); n = (c * .62 + g[..., None] * .38) ** 1.12 * np.array([.40, .44, .70], np.float32)          # луна: темнее, синее, тише цвет
win = ((x > .150) & (x < .284) & (y < .505)); win = gf(win.astype(np.float32), 1.2)[..., None]; sky = (c[..., 2] > c[..., 0] + .0)[..., None] & (y[..., None] < .27)
t = np.clip(y / .27, 0, 1)[..., None]; night = np.array([.07, .10, .27], np.float32) * (1 - t) + np.array([.22, .27, .50], np.float32) * t; n = n * (1 - win) + win * np.where(sky, night * (.75 + .5 * g[..., None]), c * np.array([.20, .32, .46], np.float32))
r = np.random.default_rng(4); st = np.zeros((h, w), np.float32)
for _ in range(16): st[int(r.uniform(.02, .20) * h), int(r.uniform(.158, .276) * w)] = r.uniform(.5, 1)
st = gf(st, 1.6) * 22 + gf(st, 5) * 40; n += st[..., None] * np.array([1, .96, .82], np.float32) * win * sky * .8
lx, ly = .073, .445; d = np.hypot((x - lx) * w, (y - ly) * h) / w; glow = np.exp(-(d / .30) ** 1.3)[..., None]; warm = np.array([1., .70, .38], np.float32); n = n + c * warm * glow * .85 * (1 - win * .8)                                      # тёплый круг от лампы
shade = gf(((y > .400) & (y < .487) & (x < .118 + (y - .4) * .44)).astype(np.float32), 2)[..., None] * (c[..., 0:1] > c[..., 2:3] + .12); n = n * (1 - shade * .9) + shade * .9 * np.clip(c * np.array([1.12, .98, .66], np.float32) + .05, 0, 1)
pool = np.exp(-(((x - .30) / .42) ** 2 + ((y - .80) / .075) ** 2))[..., None]; n += c * warm * pool * .20
Image.fromarray((np.clip(n, 0, 1) * 255 + .5).astype(np.uint8)).save(dst + '-night.webp', quality=82, method=6)
