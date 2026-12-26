"""Название Petwo, написанное кистью: буквы заданы ходом руки (точки и нажим), объём и мазки кладёт paint-icons.py.
  from lettering import word;  word(height) -> RGBA. Внутри последней «o» — сердце."""
import os, sys, importlib.util, numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
def _pi(): s = importlib.util.spec_from_file_location('paint_icons', H + '/paint-icons.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
# клетка 640: строчные от 210 до 520, выносные от 90; ход: [(x, y, половина толщины)…]
L = {
 'P': (430, [[(150, 120, 38), (158, 250, 46), (152, 390, 47), (166, 528, 40)], [(108, 158, 30), (200, 100, 42), (330, 112, 46), (392, 208, 48), (330, 306, 46), (226, 330, 38), (168, 318, 30)]]),
 'e': (352, [[(92, 392, 32), (190, 378, 38), (292, 344, 38), (276, 252, 40), (186, 222, 43), (92, 296, 47), (84, 416, 49), (164, 510, 47), (262, 502, 40), (318, 448, 27)]]),
 't': (300, [[(158, 118, 34), (148, 250, 45), (142, 400, 47), (176, 498, 44), (254, 488, 28)], [(48, 246, 30), (140, 232, 37), (262, 214, 29)]]),
 'w': (440, [[(66, 236, 36), (86, 380, 46), (142, 504, 46), (204, 430, 41), (238, 300, 36), (262, 420, 41), (322, 506, 46), (396, 410, 45), (424, 226, 34)]]),
 'o': (420, [[(236, 226, 42), (118, 266, 47), (78, 380, 49), (146, 498, 48), (262, 506, 47), (346, 416, 48), (322, 288, 46), (222, 224, 40)]])}
def curve(p, n=26): # плавная линия через точки
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i - 1:i + 3]; t = np.linspace(0, 1, n, endpoint=False)[:, None]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.vstack(out + [p[-1:]])
def flat(strokes, col, grow=0, K=2):
    m = Image.new('L', (640 * K, 640 * K)); d = ImageDraw.Draw(m)
    for s in strokes:
        for x, y, r in curve(s): r += grow; d.ellipse(((x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K), fill=255)
    m = m.resize((640, 640), Image.LANCZOS); o = Image.new('RGBA', (640, 640), col); o.putalpha(m); return o
def word(h, col=('#fff7e4', '#fff7e4', '#ffcf5c', '#ffcf5c', '#ffcf5c'), edge='#6b2f3f'):
    PI = _pi(); S = 640; K = 1.; W = 2300; o = Image.new('RGBA', (W, 760)); sh = Image.new('RGBA', (W, 760)); x = 60; heart = Image.open(H + '/../art/src/heart.png')
    for i, (c, dy, rot) in enumerate(zip('Petwo', (30, 8, 22, 4, 16), (-3, 3, -2, 2, -4))):
        w, s = L[c]; rgb = tuple(int(col[i][j:j + 2], 16) for j in (1, 3, 5)); e = tuple(int(edge[j:j + 2], 16) for j in (1, 3, 5))
        b = flat(s, e, 14).rotate(rot, Image.BICUBIC); a = PI.cell(PI.paint(flat(s, rgb), 60 + i, soft=.5), 640).rotate(rot, Image.BICUBIC); sh.alpha_composite(b, (x, dy)); o.alpha_composite(a, (x, dy))
        if c == 'o': q = PI.cell(PI.paint(heart, 44), 250); o.alpha_composite(q, (x + 212 - 125, dy + 372 - 132))
        x += w
    r = Image.new('RGBA', (W, 760)); g = sh.getchannel('A'); t = Image.new('RGBA', (W, 760), (50, 16, 30, 0)); t.putalpha(Image.fromarray((np.asarray(Image.new('L', (W, 760)))).copy())); t.paste((50, 16, 30, 120), (0, 16), g); r.alpha_composite(t.filter(ImageFilter.GaussianBlur(12))); r.alpha_composite(sh); r.alpha_composite(o)
    r = r.crop(r.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox()); return r.resize((round(r.width * h / r.height), h), Image.LANCZOS)
if __name__ == '__main__': w = word(500); b = Image.new('RGBA', (w.width + 80, 580), (122, 170, 110, 255)); b.alpha_composite(w, (40, 40)); b.convert('RGB').save(sys.argv[1])
