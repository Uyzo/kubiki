"""Миска и мячик гуашью, той же кистью, что кошка и комната (eng.py): python paint-props.py <pet/props>
bowl.webp — 5 задних слоёв (миска полная … пустая) и передняя стенка, клетки 360x200 в ряд; trough.webp — такая же кадка с листьями для жирафа (ONLY=trough — только она); ball.webp — шерсть (крутится) и свет (не крутится), клетки 160x160."""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import eng
f4 = np.float32; S = 4; grain = eng.paper(np.random.default_rng(5)); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
def hx(c): c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], f4) / 255
def sst(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def ramp(v, *cs): v = np.clip(v, 0, 1); s = np.linspace(0, 1, len(cs)); C = np.stack([hx(c) for c in cs]); return np.stack([np.interp(v, s, C[:, i]) for i in range(3)], -1).astype(f4)
class Pic:
    def __init__(s, w, h, seed): s.w, s.h = w, h; s.C = np.zeros((h * S, w * S, 3), f4); s.A = np.zeros((h * S, w * S), f4); s.r = np.random.default_rng(seed); y, x = np.mgrid[0:h * S, 0:w * S].astype(f4) / S; s.x, s.y = x, y
    def lay(s, m, cm, F, n, hw, L, op=(.5, .85), dry=(.1, .5), hj=.012, vj=.014, lift=.05, tap=.6, bw=4., thr=.35, bend=.35, dv=0.):
        """n мазков внутри маски m: цвет из поля cm, направление из поля F"""
        p = (m > .5).ravel().astype(float); cs = np.cumsum(p); i = np.searchsorted(cs, s.r.random(n) * cs[-1]); yy, xx = np.divmod(np.clip(i, 0, p.size - 1), s.w * S)
        u, v = [np.broadcast_to(np.asarray(q, f4), m.shape).astype(f4).copy() for q in F]; ln = s.r.uniform(*L, n) * S; h = s.r.uniform(*hw, n) * S / 2
        X = (xx - u[yy, xx] * ln * .5).astype(f4); Y = (yy - v[yy, xx] * ln * .5).astype(f4)
        px, py, pn = eng.trace(X, Y, ln.astype(f4), np.maximum(ln / 22, 1.5).astype(f4), u, v, 1., np.ascontiguousarray(np.full_like(m, 1.)), -1, (s.r.uniform(.2, 1, n) * bend).astype(f4), int(s.r.integers(1 << 20)), 36)
        sm = lambda a, b: np.stack([map_coordinates(cm[..., c], [np.clip(b, 0, s.h * S - 1), np.clip(a, 0, s.w * S - 1)], order=1) for c in range(3)], 1)
        o = h * .7; j = s.r.normal(0, hj, n)[:, None] * np.array([[.9, .05, -1.]]) + s.r.normal(0, vj, n)[:, None] + dv; ca = sm(xx + v[yy, xx] * o, yy - u[yy, xx] * o) + j; cb = sm(xx - v[yy, xx] * o, yy + u[yy, xx] * o) + j
        fl = lambda v: np.full(n, v, f4)
        eng.paint(s.C, s.A, grain, px, py, pn, h.astype(f4), np.clip(ca, 0, 1).astype(f4), np.clip(cb, 0, 1).astype(f4), s.r.uniform(*op, n).astype(f4), s.r.uniform(*dry, n).astype(f4), fl(tap), s.r.integers(1, 1 << 22, n), fl(bw), fl(lift))
    def line(s, pts, w, c, op=.8, dry=.3, tap=.8, lift=.04):
        p = np.asarray(pts, f4) * S; c = hx(c)[None]; one = lambda v: np.full(1, v, f4); eng.paint(s.C, s.A, grain, p[None, :, 0].copy(), p[None, :, 1].copy(), np.array([len(p)]), one(w * S / 2), c, c, one(op), one(dry), one(tap), s.r.integers(1, 1 << 22, 1), one(3.), one(lift))
    def fill(s, m, cm): s.C = s.C * (1 - m[..., None]) + cm * m[..., None]; s.A = np.maximum(s.A, m)
    def out(s, m=None):  # край вырезан мягко, цвет не темнеет на прозрачном
        a = s.A * (1 if m is None else m); f = lambda q: q.reshape(s.h, S, s.w, S, -1).mean((1, 3)); al = f(a)[..., 0]; c = f(s.C * a[..., None]) / np.maximum(al, 1e-4)[..., None]
        return Image.fromarray((np.clip(np.dstack([c, al]), 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
def wob(shape, amp, cell, seed): return (eng.noise2(*shape, cell * S, np.random.default_rng(seed), 2) - .5) * 2 * amp

# ---------- миска ----------
GR = np.tile(grain, (2, 2)); W, H = 360, 200; CX = 180; RY = 74
def ell(P, cx, cy, rx, ry, w=0, e=1.2):
    d = np.sqrt(((P.x - cx) / rx) ** 2 + ((P.y - cy) / ry) ** 2); return sst((1 - d) * min(rx, ry) + w, -e / 2, e / 2).astype(f4)
def back(level):
    P = Pic(W, H, 11 + level); w = wob(P.x.shape, 1.1, 26, 3); rim = ell(P, CX, RY, 158, 42, w); inn = ell(P, CX, RY + 2, 143, 33.5, w)
    a = np.arctan2((P.y - RY) / 42, (P.x - CX) / 158); tx, ty = -np.sin(a) * 158, np.cos(a) * 42; n = np.hypot(tx, ty) + 1e-3; F = (tx / n, ty / n)
    lit = .55 - .45 * np.cos(a - np.deg2rad(215)); cm = ramp(1 - lit * .9, '#0f6f70', '#2a9a96', '#63c2b6', '#c5ece0'); P.fill(rim, cm); P.lay(rim, cm, F, 420, (4, 9), (30, 80), op=(.4, .8))
    t = np.clip((P.y - RY + 34) / 68, 0, 1); ci = ramp(t * .75 + .25 * (P.x / W), '#0b4a55', '#12616a', '#2b8d8c', '#58b3a8'); P.fill(inn, ci); P.lay(inn, ci, (np.ones_like(P.x), wob(P.x.shape, .1, 40, 5)), 260, (5, 12), (30, 90), op=(.35, .7))
    m = np.maximum(rim, inn)
    if level:  # сухой корм: горка крупинок, свет слева сверху
        k = level / 4.; cy = RY + 22 - 20 * k; rx, ry = 78 + 60 * k, 10 + 21 * k; top = 6 + 20 * k; heap = np.minimum(ell(P, CX, cy, rx, ry, w * 2), np.where(P.y > RY, inn, 1)); up = ell(P, CX, cy - top * .42, rx * .84, ry * .72 + top * .42, w); g = np.maximum(heap, np.minimum(up, np.where(P.y > RY, inn, 1)))
        base = ramp((P.y - cy + top + 14) / 60 + (P.x - CX) / 700, '#9a5c2e', '#6d3b22', '#43223a'); P.fill(g, base); m = np.maximum(m, g); r = np.random.default_rng(70 + level); n = int(45 + 130 * k)
        u = np.sqrt(r.random(n)); th = r.random(n) * 6.283; kx = CX + np.cos(th) * u * rx * .93; ky0 = cy + np.sin(th) * u * ry * .86; ky = ky0 - top * (1 - u ** 2) * 1.12
        for q in np.argsort(ky0):
            x, y, R = kx[q], ky[q], r.uniform(7.5, 10.5); cc = r.choice(['#c98544', '#b9713a', '#d6985a', '#a9642f', '#c47a4c']); an = r.uniform(-.5, .5); c, s_ = np.cos(an), np.sin(an)
            i0, i1, j0, j1 = [int(max(0, v)) for v in ((y - 14) * S, (y + 14) * S, (x - 15) * S, (x + 15) * S)]; X = P.x[i0:i1, j0:j1] - x; Y = P.y[i0:i1, j0:j1] - y
            if X.size == 0: continue
            u_, v_ = (X * c + Y * s_) / R, (-X * s_ + Y * c) / (R * .68); d = np.sqrt(np.maximum(0, u_ ** 2 + v_ ** 2 + .12 * np.sin(3 * np.arctan2(v_, u_) + q))); mm = sst((1 - d) * 7, -.6, .6) * (inn[i0:i1, j0:j1] if y > RY + 8 else 1)
            sh = np.clip(.52 + .42 * (-u_ * .55 - v_ * .8), 0, 1); col = ramp(1 - sh, '#ffe0a8', cc, cc, '#6b3628', '#4a2440'); col = col + (GR[i0:i1, j0:j1, None] - .5) * .09
            P.C[i0:i1, j0:j1] = P.C[i0:i1, j0:j1] * (1 - mm[..., None]) + col * mm[..., None]; P.A[i0:i1, j0:j1] = np.maximum(P.A[i0:i1, j0:j1], mm)
        P.lay(g, np.clip(base + .16, 0, 1), (np.full_like(P.x, .96), np.full_like(P.x, -.25)), int(60 * k), (1.5, 3), (5, 12), op=(.2, .5))
    return P.out(m)
def front():
    P = Pic(W, H, 5); w = wob(P.x.shape, 1.1, 26, 3); x, y = P.x, P.y; t = np.clip((y - RY) / 86, 0, 1); hw = 157 - 34 * t ** 1.5 - 6 * np.sin(t * np.pi); q = (x - CX) / hw; by = RY + 40 * np.sqrt(np.clip(1 - ((x - CX) / 158) ** 2, 0, 1)); bot = RY + 86 + 25 * np.sqrt(np.clip(1 - ((x - CX) / 124) ** 2, 0, 1))
    wall = (sst((hw - abs(x - CX)) + w, -.7, .7) * sst(bot - y + w, -.7, .7) * sst(y - (RY + 34 * np.sqrt(np.clip(1 - ((x - CX) / 145) ** 2, 0, 1))) + w, -.7, .7)).astype(f4) * (y > RY)
    v = (y - by) / 74; sh = .30 + .62 * sst(q, -.75, 1.) + .30 * sst(v, .45, 1.2) - .22 * np.exp(-((q + .5) / .2) ** 2) + .10 * np.exp(-((q + 1) / .12) ** 2); cm = ramp(sh, '#b9eadb', '#5dc0b3', '#2b9d97', '#1a7a80', '#235a78', '#3b3f72')
    P.fill(wall, cm); sl = np.clip(q, -1, 1) * -.28; F = (sl, np.ones_like(sl)); n = np.hypot(*F); P.lay(wall, cm, (F[0] / n, F[1] / n), 520, (6, 15), (26, 80), op=(.35, .75), vj=.018)
    Fh = (np.ones_like(x), -(x - CX) / 158 * .42 * .6); n = np.hypot(*Fh); Fh = (Fh[0] / n, Fh[1] / n)
    band = (wall * sst(y - by, 27, 29) * (1 - sst(y - by, 38, 40))).astype(f4); cb = ramp(sh * .8 + .05, '#fff6df', '#fbe9c6', '#e2c6a8', '#a98aa0'); P.fill(band * .92, cb); P.lay(band, cb, Fh, 90, (3, 7), (22, 60), op=(.5, .85))   # кремовая полоска
    lip = (wall * (1 - sst(y - by, 4.5, 6.5))).astype(f4); cl = ramp(.05 + .75 * sst(q, -.6, 1.), '#ecfff5', '#9adfcf', '#4bb3a8', '#2c8790'); P.fill(lip, cl); P.lay(lip, cl, Fh, 90, (2, 4.5), (26, 70), op=(.5, .9))                                  # валик края
    for a_, b_, wd, op in ((-.62, .30, 9, .55), (-.55, .62, 5, .4)): tt = np.linspace(0, 1, 14); P.line(np.stack([CX + a_ * (150 - 18 * tt), RY + 46 + 44 * tt * b_ * 1.6], 1), wd, '#f4fffa', op, .5)                                               # блик окна
    P.lay((wall * sst(v, .78, 1.0)).astype(f4), ramp(sh * 0 + .5, '#4a3f78', '#4a3f78'), Fh, 60, (4, 9), (24, 60), op=(.12, .3))
    return P.out(wall)
# ---------- рамка для рисунка и столбик, на котором она стоит на улице ----------
def frame():
    P = Pic(200, 200, 61); w = wob(P.x.shape, .9, 22, 23); x, y = P.x - 100, P.y - 100; R = 14; q = lambda h, r: np.hypot(np.maximum(abs(x) - h + r, 0), np.maximum(abs(y) - h + r, 0)) + np.minimum(np.maximum(abs(x), abs(y)) - h + r, 0) - r
    out, inn = q(94, 16) + w, q(74, 8) + w * .6; m = sst(-out, -.7, .7).astype(f4); hole = sst(-inn, -.7, .7).astype(f4); side = abs(x) > abs(y); wood = m * (1 - hole); d = (84 - np.maximum(abs(x), abs(y))) / 10
    lit = np.where(side, -np.sign(x), -np.sign(y)) * .16 + .10 * d * np.where(side, np.sign(x) * -1, np.sign(y) * -1) + eng.noise2(*P.x.shape, 60 * S, np.random.default_rng(3), 2) * .3 - .15; cm = ramp(.52 - lit, '#eebd80', '#cf935a', '#a8683c', '#7a4a34', '#5b3a40'); P.fill(m, cm); F = (np.where(side, .03, 1.).astype(f4), np.where(side, 1., .03).astype(f4)); P.lay(wood.astype(f4), cm, F, 620, (3, 8), (20, 70), op=(.35, .8), vj=.03)
    j = np.exp(-((abs(x) - abs(y)) / 1.6) ** 2) * wood * .55; P.C = P.C * (1 - j[..., None]) + hx('#5b3530') * j[..., None]; pc = ramp(.12 + .3 * sst(-inn, 9, 0) * (x + y < 0), '#fffdf4', '#fbf1dc', '#d9c6b4', '#b7a0a8'); keep = P.C.copy(); P.C = pc.copy(); P.lay(hole, pc, (np.full_like(x, .97), np.full_like(x, -.2)), 160, (6, 14), (30, 80), op=(.25, .5), hj=.006, vj=.006); sh = np.exp(-np.maximum(-inn, 0) / 3.5)[..., None] * .22; P.C = P.C * (1 - sh) + hx('#8a6a72') * sh; P.C = keep * (1 - hole[..., None]) + P.C * hole[..., None]; return P.out(m)
def post():
    P = Pic(60, 200, 62); w = wob(P.x.shape, 1.2, 30, 24); x = P.x - 30; hw = 12 + w; m = (sst(hw - abs(x), -.7, .7) * sst(196 - P.y + w * 2, -1, 1)).astype(f4); cm = ramp(.45 + x / 30 + .1 * w, '#e3b073', '#c98a55', '#9a6440', '#6d4434', '#4f3340'); P.fill(m, cm); P.lay(m, cm, (np.full_like(x, .02), np.ones_like(x)), 260, (3, 7), (24, 80), op=(.35, .8), vj=.035); return P.out(m)
sh = Image.new('RGBA', (260, 200)); sh.paste(frame(), (0, 0)); sh.paste(post(), (200, 0)); sh.save(OUT + '/frame.webp', quality=88, method=6)
if os.environ.get('ONLY') == 'frame': sys.exit()
# ---------- деревянная кадка с листьями для жирафа: те же клетки, что у миски ----------
LEAF = ['#7fb04a', '#a5c95c', '#5f9a45', '#8dbb4c', '#4f8a3e']
def tback(level):
    P = Pic(W, H, 51 + level); w = wob(P.x.shape, 1.1, 26, 13); rim = ell(P, CX, RY, 160, 42, w); inn = ell(P, CX, RY + 2, 146, 34, w); a = np.arctan2((P.y - RY) / 42, (P.x - CX) / 158); tx, ty = -np.sin(a) * 158, np.cos(a) * 42; n = np.hypot(tx, ty) + 1e-3; F = (tx / n, ty / n)
    lit = .55 - .45 * np.cos(a - np.deg2rad(215)); cm = ramp(1 - lit * .9, '#7a4a30', '#a8683c', '#cf935a', '#f0c78c'); P.fill(rim, cm); P.lay(rim, cm, F, 420, (4, 9), (30, 80), op=(.4, .8))
    t = np.clip((P.y - RY + 34) / 68, 0, 1); ci = ramp(t * .75 + .25 * (P.x / W), '#3a2230', '#54302c', '#7d4b31', '#a26a40'); P.fill(inn, ci); P.lay(inn, ci, (np.full_like(P.x, .05), np.ones_like(P.x)), 260, (6, 14), (14, 40), op=(.35, .7)); m = np.maximum(rim, inn)
    if level:
        k = level / 4.; cy = RY + 22 - 20 * k; rx, ry = 82 + 58 * k, 10 + 21 * k; top = 8 + 26 * k; keep = np.where(P.y > RY, inn, 1); g = np.maximum(np.minimum(ell(P, CX, cy, rx, ry, w * 2), keep), np.minimum(ell(P, CX, cy - top * .42, rx * .84, ry * .72 + top * .42, w), keep))
        base = ramp((P.y - cy + top + 14) / 60 + (P.x - CX) / 700, '#5f8f3c', '#39652f', '#2c3f3a'); P.fill(g, base); m = np.maximum(m, g); r = np.random.default_rng(170 + level); n = int(30 + 74 * k); u = np.sqrt(r.random(n)); th = r.random(n) * 6.283; kx = CX + np.cos(th) * u * rx * .95; ky0 = cy + np.sin(th) * u * ry * .86; ky = ky0 - top * (1 - u ** 2) * 1.15
        for q in np.argsort(ky0):
            x, y, R = kx[q], ky[q], r.uniform(15, 23); cc = r.choice(LEAF); an = r.uniform(-2.6, -.5); c, s_ = np.cos(an), np.sin(an); i0, i1, j0, j1 = [int(max(0, v)) for v in ((y - 26) * S, (y + 26) * S, (x - 26) * S, (x + 26) * S)]; X = P.x[i0:i1, j0:j1] - x; Y = P.y[i0:i1, j0:j1] - y
            if X.size == 0: continue
            u_, v_ = (X * c + Y * s_) / R, (-X * s_ + Y * c) / R; hw = .40 * np.clip(1 - u_ ** 2, 0, 1) ** .8 * (1 - .25 * u_); mm = sst((hw - abs(v_)) * R, -.6, .6) * (inn[i0:i1, j0:j1] if y > RY + 8 else 1); up = -X * .5 - Y * .8
            sh = np.clip(.52 + .02 * up - .28 * np.sign(v_) * np.sign(c * .8 + s_ * -.5) * .6, 0, 1); col = ramp(1 - sh, '#e4efa0', cc, cc, '#3d6a3c', '#2f4a4a') + (GR[i0:i1, j0:j1, None] - .5) * .09; vein = np.exp(-(v_ * R / 1.1) ** 2)[..., None] * .5; col = col * (1 - vein) + hx('#d9e8a0') * vein; edge = (sst(abs(v_) - hw + .10, 0, .10) * .35)[..., None]; col = col * (1 - edge) + hx('#2f4f35') * edge
            P.C[i0:i1, j0:j1] = P.C[i0:i1, j0:j1] * (1 - mm[..., None]) + col * mm[..., None]; P.A[i0:i1, j0:j1] = np.maximum(P.A[i0:i1, j0:j1], mm)
    return P.out(m)
def tfront():
    P = Pic(W, H, 55); w = wob(P.x.shape, 1.1, 26, 13); x, y = P.x, P.y; t = np.clip((y - RY) / 86, 0, 1); hw = 159 - 20 * t; q = (x - CX) / hw; by = RY + 40 * np.sqrt(np.clip(1 - ((x - CX) / 160) ** 2, 0, 1)); bot = RY + 84 + 27 * np.sqrt(np.clip(1 - ((x - CX) / 139) ** 2, 0, 1))
    wall = (sst((hw - abs(x - CX)) + w, -.7, .7) * sst(bot - y + w, -.7, .7) * sst(y - (RY + 34 * np.sqrt(np.clip(1 - ((x - CX) / 147) ** 2, 0, 1))) + w, -.7, .7)).astype(f4) * (y > RY)
    v = (y - by) / 72; ang = np.arcsin(np.clip(q, -.999, .999)) / 1.571; pl = (ang + 1) * 5.5; idx = np.floor(pl); fr = pl - idx; rr = np.random.default_rng(3).uniform(-.07, .07, 14)[np.clip(idx, 0, 13).astype(int)]; sh = .30 + .60 * sst(q, -.75, 1.) + .26 * sst(v, .5, 1.2) - .16 * np.exp(-((q + .5) / .22) ** 2) + rr
    cm = ramp(sh, '#f1cb94', '#d99f63', '#b9763f', '#8f5636', '#5e3a40', '#46304c'); P.fill(wall, cm); sl = np.clip(q, -1, 1) * -.18; F = (sl, np.ones_like(sl)); n = np.hypot(*F); P.lay(wall, cm, (F[0] / n, F[1] / n), 560, (4, 11), (26, 80), op=(.35, .75), vj=.02)
    gap = (np.exp(-(np.minimum(fr, 1 - fr) * (hw / 5.5) * np.sqrt(np.clip(1 - q ** 2, .05, 1)) / 1.5) ** 2) * wall * .62)[..., None]; P.C = P.C * (1 - gap) + hx('#4a2c30') * gap
    Fh = (np.ones_like(x), -(x - CX) / 158 * .42 * .6); n = np.hypot(*Fh); Fh = (Fh[0] / n, Fh[1] / n)
    for lo, hi in ((14, 24), (50, 60)): band = (wall * sst(y - by, lo, lo + 2) * (1 - sst(y - by, hi - 2, hi))).astype(f4); cb = ramp(sh * .85 + .05, '#8fe0cf', '#3fa79c', '#1f7f80', '#2b4f70'); P.fill(band * .95, cb); P.lay(band, cb, Fh, 80, (3, 6), (22, 60), op=(.5, .85))
    lip = (wall * (1 - sst(y - by, 4.5, 6.5))).astype(f4); cl = ramp(.05 + .75 * sst(q, -.6, 1.), '#ffe6b8', '#e3b073', '#b9763f', '#8f5636'); P.fill(lip, cl); P.lay(lip, cl, Fh, 90, (2, 4.5), (26, 70), op=(.5, .9)); return P.out(wall)
cells = [tback(i) for i in (4, 3, 2, 1, 0)] + [tfront()]; sh = Image.new('RGBA', (W * 6, H)); [sh.paste(c, (i * W, 0)) for i, c in enumerate(cells)]; sh.save(OUT + '/trough.webp', quality=86, method=6)
if os.environ.get('ONLY') == 'trough': sys.exit()
cells = [back(i) for i in (4, 3, 2, 1, 0)] + [front()]; sh = Image.new('RGBA', (W * 6, H)); [sh.paste(c, (i * W, 0)) for i, c in enumerate(cells)]; sh.save(OUT + '/bowl.webp', quality=86, method=6)

# ---------- мячик из шерсти ----------
N = 160; R = 72; P = Pic(N, N, 21); cx = cy = N / 2; m = ell(P, cx, cy, R, R, wob(P.x.shape, .8, 9, 8), 1.4); base = ramp(eng.noise2(N * S, N * S, 30 * S, np.random.default_rng(4), 2), '#d9543f', '#e9705a', '#f08a70'); P.fill(m, base)
r = np.random.default_rng(9)
for k, (an, off) in enumerate([(20, .0), (100, .1), (-35, -.25), (65, .35), (150, -.1), (5, .3), (-70, .15), (35, -.4)]):   # пряди: пучки дуг в разные стороны, как намотано
    a_ = np.deg2rad(an); u = np.array([np.cos(a_), np.sin(a_)]); v = np.array([-u[1], u[0]])
    for q in range(-4, 5):
        o = off * R + q * 5.6
        if abs(o) > R * .93: continue
        L = np.sqrt(R * R - o * o) * .97; t = np.linspace(-1, 1, 24) * r.uniform(.72, 1); bow = np.sign(off + .01) * 13 * (1 - t ** 2); p = np.array([cx, cy]) + u * (t * L)[:, None] + v * (o + bow * (1 - abs(o) / R))[:, None]; d = np.hypot(*(p - [cx, cy]).T); p = p[d < R - 1.5]
        if len(p) < 6: continue
        P.line(p + v * 1.6, 5.6, '#a8323a', .55, .2, .25); P.line(p, 4.6, r.choice(['#ee7a62', '#f28e73', '#e5654f', '#f49a80']), .92, .25, .25, .07); P.line(p - v * 1.1, 1.5, '#ffc4a6', .5, .6, .5)
wool = P.out(m)
Q = Pic(N, N, 22); x, y = (Q.x - cx) / R, (Q.y - cy) / R; d = np.hypot(x, y); lit = -(x * .55 + y * .75); dark = sst(-lit + d * .25, .15, 1.05) * .62; hi = np.exp(-((x + .34) ** 2 + (y + .42) ** 2) / .10) * .42; a_ = np.maximum(dark, hi) * m; col = np.where((hi > dark)[..., None], hx('#ffe9cf'), hx('#4a2a63')); Q.C = col.astype(f4); Q.A = a_.astype(f4)
s2 = Image.new('RGBA', (N * 2, N)); s2.paste(wool, (0, 0)); s2.paste(Q.out(), (N, 0)); s2.save(OUT + '/ball.webp', quality=88, method=6)
print({f: os.path.getsize(OUT + '/' + f) for f in os.listdir(OUT)})
