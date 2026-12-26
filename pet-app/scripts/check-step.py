"""Мерит шаг ходьбы по самим кадрам: на сколько px за кадр уходят назад стоящие лапы. Если step в meta.json другой, лапы скользят.
python check-step.py <clips/окрас> [walk,walkr]"""
import sys, json, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
src = sys.argv[1]; M = json.load(open(src + '/meta.json'))
for c in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['walk', 'walkr']):
    n = M[c]['n']; F = [np.asarray(Image.open(f'{src}/{c}/{i:02d}.png').convert('RGBa'), np.float32)[540:604] for i in range(n)]; best = []; w = F[0].shape[1]; X = np.arange(w)
    for i in range(n):
        a, b = F[i], F[(i + 1) % n]; e = []
        for d in np.arange(-18, 18.01, .5):   # сдвиг дробный: столбцы интерполируем
            x = X - d; x0 = np.clip(np.floor(x).astype(int), 0, w - 2); t = (x - x0)[None, :, None]; s = a[:, x0] * (1 - t) + a[:, x0 + 1] * t; m = np.maximum(s[..., 3], b[..., 3]) > 60; k = np.abs(s - b).sum(-1)
            e.append((np.minimum(k, 160) * m)[34:].sum() / max(1, m[34:].sum()))
        best.append((np.arange(-18, 18.01, .5)[int(np.argmin(e))], min(e)))
    d = np.array([x for x, q in best]); s = np.median(d); print(f'{c}: по кадрам {abs(s):.1f} px (разброс {np.percentile(abs(d), 20):.1f}…{np.percentile(abs(d), 80):.1f}), в meta.json {M[c].get("step")}')
