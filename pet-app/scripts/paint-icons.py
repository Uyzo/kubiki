"""Значки, еда и мелочи той же кистью, что кошка: python paint-icons.py <папка из icons-src.js> <pet/props> [листы через запятую]
Плоская фигура -> объём по расстоянию до края (целиком и по каждому цвету), свет слева сверху, лиловая тень, мазки вдоль формы, неровный край.
Листы и порядок клеток — в ALL внизу."""
import sys, os, json, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt, zoom
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import eng
src, OUT = sys.argv[1:3] if __name__ == '__main__' else ('', ''); f4 = np.float32; N = 640; grain = eng.paper(np.random.default_rng(5))
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], f4) / 255; sst = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def paint(name, seed, soft=1., glass=False):
    im = np.asarray((Image.open(f'{src}/{name}.png') if isinstance(name, str) else name).convert('RGBA'), f4) / 255; A = im[..., 3]; B = im[..., :3].copy(); r = np.random.default_rng(seed)
    w = (eng.noise2(N, N, 90, np.random.default_rng(seed + 1), 2) - .5) * 9; din = edt(A > .5); dout = edt(A <= .5); sd = din - dout; m = sst(sd + w, -2.2, 2.2).astype(f4)          # край дрожит, как от руки
    ix = edt(A < .98, return_distances=False, return_indices=True); B = B[ix[0], ix[1]]                                                                          # цвет за край
    q = (B * 15 + .5).astype(int); key = q[..., 0] * 256 + q[..., 1] * 16 + q[..., 2]; H = np.zeros((N, N), f4)
    for k in np.unique(key[A > .5]):                                                                                                                              # каждый цветной кусок чуть выпуклый
        g = (key == k) & (A > .5)
        if g.sum() < 500: continue
        d = edt(g); R = max(6., min(60., d.max())); t = np.clip(d / R, 0, 1); H = np.maximum(H, np.where(g, R * (.32 + .68 * sst(R, 18, 50)) * np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1)), 0).astype(f4))
    R = max(8., min(150., din.max())); t = np.clip(din / R, 0, 1); G = (R * np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1))).astype(f4)
    h = gf(H, 5) * .55 + gf(G, 9) * .62; gy, gx = np.gradient(h); nz = np.ones_like(gx) * 1.05; n = np.sqrt(gx ** 2 + gy ** 2 + nz ** 2); lit = (gx * .50 + gy * .66 + nz * .56) / n   # свет слева сверху
    lit = gf(lit, 3); y = np.mgrid[0:N, 0:N][0] / N; v = np.clip(lit - .10 * (y - .5), 0, 1); B = gf(B, (1.6, 1.6, 0)); lum = B @ np.array([.3, .59, .11], f4)
    hi = sst(v, .60, .98)[..., None]; lo = sst(v, .58, .10)[..., None]; warm = 1 - (1 - B) * (1 - .55 * hx('#fff0c8')); cold = B * (.52 * hx('#8a6fb4') + .30) + .03 * hx('#5a3f90')
    C = B * (1 - .62 * hi * soft) + warm * .62 * hi * soft; C = C * (1 - .86 * lo * soft) + cold * .86 * lo * soft
    cv = np.clip(C, 0, 1).astype(f4).copy(); al = m.copy(); F = gf(h, 7); fy, fx = np.gradient(F); tx, ty = -fy, fx; a0 = np.deg2rad(-62); tx = tx + .18 * np.cos(a0); ty = ty + .18 * np.sin(a0); L = np.hypot(tx, ty) + 1e-5; tx, ty = (tx / L).astype(f4), (ty / L).astype(f4)
    edge = sst(np.abs(np.stack(np.gradient(lum))).max(0), .012, .05)                                                                                            # у границ цвета мазки мельче
    near = gf(__import__('scipy.ndimage', fromlist=['x']).maximum_filter(edge, 9), 5)[..., None]
    for cnt, wd, ln, op, js in ((520, (12, 26), (40, 130), (.35, .7), .030), (620, (7, 14), (26, 80), (.4, .8), .028), (520, (3, 6.5), (14, 44), (.45, .9), .034)):
        p = (m * (1 - (.75 if wd[0] > 5 else 0) * edge)).ravel().astype(float); cs = np.cumsum(p); i = np.searchsorted(cs, r.random(cnt) * cs[-1]); yy, xx = np.divmod(np.clip(i, 0, N * N - 1), N); l = r.uniform(*ln, cnt); hw = r.uniform(*wd, cnt) / 2
        thin = 1 - .55 * edge[yy, xx]; l = l * thin; hw = hw * thin
        X = (xx - tx[yy, xx] * l * .5).astype(f4); Y = (yy - ty[yy, xx] * l * .5).astype(f4); px, py, pn = eng.trace(X, Y, l.astype(f4), np.maximum(l / 20, 1.5).astype(f4), tx, ty, 1., np.ascontiguousarray(m), .4, (r.uniform(.1, .5, cnt)).astype(f4), int(r.integers(1 << 20)), 30)
        c = C[yy, xx] + r.normal(0, js, cnt)[:, None] * np.array([[1., .3, -.7]]) + r.normal(0, js, cnt)[:, None]; one = lambda s: np.full(cnt, s, f4)
        eng.paint(cv, al, grain, px, py, pn, hw.astype(f4), np.clip(c + .02, 0, 1).astype(f4), np.clip(c - .02, 0, 1).astype(f4), r.uniform(*op, cnt).astype(f4), r.uniform(.1, .5, cnt).astype(f4), one(.6), r.integers(1, 1 << 22, cnt), one(4.), one(.05))
    fine = C + (cv - gf(cv, (4, 4, 0))) * .5; cv = cv * (1 - .88 * near) + fine * .88 * near                                                                  # мелкий рисунок не размазан
    k = sst(sd + w, 16, 0)[..., None] * sst(v, .75, .25)[..., None] * .35 * soft; cv = cv * (1 - k) + hx('#4a2f5e') * k * .6 + cv * k * .4                                    # тонкая тёмная кромка в тени
    spec = np.exp(-((v - 1.0) / .045) ** 2)[..., None] * .5 * soft; cv = cv * (1 - spec) + hx('#fffaf0') * spec; al = m
    if glass: al = m * np.clip(.42 + .58 * sst(sd, 46, 4) + .6 * sst(lum, .86, .98), 0, 1)
    return np.dstack([np.clip(cv, 0, 1) * al[..., None], al]).astype(f4)                                                                                                # premultiplied
def ball(): b = Image.open(f'{OUT}/ball.webp').convert('RGBA'); o = b.crop((0, 0, 160, 160)); o.alpha_composite(b.crop((160, 0, 320, 160))); return o
def cell(P, s): z = Image.fromarray; a = np.stack([np.asarray(z(P[..., c]).resize((s, s), Image.LANCZOS)) for c in range(4)], -1); al = np.clip(a[..., 3:], 0, 1); return Image.fromarray((np.dstack([np.clip(a[..., :3] / np.maximum(al, 1e-3), 0, 1), al]) * 255 + .5).astype(np.uint8), 'RGBA')
def sheet(f, names, s, q=84):
    o = Image.new('RGBA', (s * len(names), s)); [o.paste(ball().resize((s, s), Image.LANCZOS) if n == 'play' else cell(paint(n, 40 + 7 * i, soft=.55 if n.startswith(('foam', 'puff', 'cloud', 'pad', 'gull', 'petal')) or n == 'letter' else 1.), s), (i * s, 0)) for i, n in enumerate(names)]; o.save(f'{OUT}/{f}.webp', quality=q, method=6); print(f, len(names), os.path.getsize(f'{OUT}/{f}.webp')); return o
ALL = dict(
    ui=(['feed', 'wash', 'play', 'sleep', 'sun', 'heart', 'heartoff', 'gold', 'coin', 'gear', 'draw', 'album', 'shop', 'sound', 'bell', 'globe', 'phone', 'mail', 'lock', 'bin', 'widget', 'door', 'gift', 'tv', 'tag', 'home', 'ok', 'hug', 'kiss', 'miss', 'strong', 'gcatch', 'ghop', 'gpairs'], 128),
    food=(['berry', 'soup', 'pear', 'melon', 'donut', 'cake', 'ice', 'sushi'], 160),
    bits=(['sponge', 'foam1', 'foam2', 'kib1', 'kib2', 'kib3', 'scoop', 'letter'], 192),
    greens=(['scoopg', 'gr1', 'gr2', 'gr3'], 192),
    life=(['petal1', 'petal2', 'leaf1', 'leaf2', 'wing1', 'wing2', 'gull1', 'gull2', 'puff', 'cloud'], 96),
    game=(['burr', 'pad1', 'pad2', 'pad3'], 256))
if __name__ == '__main__':
    for f in (sys.argv[3].split(',') if len(sys.argv) > 3 else ALL): sheet(f, *ALL[f])
