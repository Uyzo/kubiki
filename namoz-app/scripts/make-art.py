# Рисует иконку, картинку для магазина и мягкий сигнал без внешних файлов (Pillow + numpy).
# Запуск: python3 scripts/make-art.py → art/… и ../namoz/icon-192.png
# Сюжет: арка михраба, в ней небо перед рассветом, молодой месяц и солнце у горизонта.
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, os, wave
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'art'); S = 4
BG1, BG2 = (15, 92, 84), (7, 52, 56); GOLD = (244, 206, 128)
SKY = [(0, (13, 22, 58)), (.45, (52, 52, 110)), (.72, (196, 104, 104)), (.86, (247, 178, 106)), (1, (250, 214, 150))]

def grad(w, h, stops):
    y = np.linspace(0, 1, h)[:, None]; a = np.zeros((h, w, 3))
    for k in range(3): a[:, :, k] = np.interp(y, [s[0] for s in stops], [s[1][k] for s in stops])
    return Image.fromarray(a.astype('uint8')).convert('RGBA')

def arch(w, h, x, y, aw, ah, grow=0):  # стрельчатая арка: прямые стены и две дуги
    m = Image.new('L', (w, h), 0); d = ImageDraw.Draw(m)
    x -= grow; y -= grow; aw += 2 * grow; ah += 2 * grow
    R = aw * 0.82; top = Image.new('L', (w, h), 0); a = Image.new('L', (w, h), 0); b = Image.new('L', (w, h), 0)
    rise = (R * R - (R - aw / 2) ** 2) ** .5; cy = y + rise
    ImageDraw.Draw(a).ellipse([x, cy - R, x + 2 * R, cy + R], fill=255); ImageDraw.Draw(b).ellipse([x + aw - 2 * R, cy - R, x + aw, cy + R], fill=255)
    top = Image.composite(a, Image.new('L', (w, h), 0), b); ImageDraw.Draw(top).rectangle([0, cy, w, h], fill=0)
    d.rounded_rectangle([x, cy - 2, x + aw, y + ah], aw * .06, fill=255); d.rectangle([x, cy - 2, x + aw, cy + aw * .1], fill=255)
    return Image.fromarray(np.maximum(np.array(m), np.array(top)))

def scene(W, H, cx, cy, k):  # k — ширина арки
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); aw, ah = k, k * 1.32; x, y = cx - aw / 2, cy - ah / 2
    out, inn = arch(W, H, x, y, aw, ah), arch(W, H, x, y, aw, ah, -k * .075)
    L.paste(Image.new('RGBA', (W, H), GOLD + (255,)), (0, 0), out)
    sky = Image.new('RGBA', (W, H)); g = grad(int(aw), int(ah), SKY); sky.paste(g, (int(x), int(y)))
    gl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(gl).ellipse([cx - k * .34, y + ah * .80 - k * .34, cx + k * .34, y + ah * .80 + k * .34], fill=(255, 226, 160, 190)); sky.alpha_composite(gl.filter(ImageFilter.GaussianBlur(k * .07)))
    d = ImageDraw.Draw(sky); r = k * .17; d.ellipse([cx - r, y + ah * .80 - r, cx + r, y + ah * .80 + r], fill=(255, 247, 222, 255))
    d.rectangle([x, y + ah * .80, x + aw, y + ah], fill=(20, 62, 72, 255))
    mo = Image.new('L', (W, H), 0); q = k * .15; mx, my = cx, y + ah * .37; ImageDraw.Draw(mo).ellipse([mx - q, my - q, mx + q, my + q], fill=255); ImageDraw.Draw(mo).ellipse([mx - q * .45, my - q * 1.05, mx + q * 1.35, my + q * .75], fill=0)
    sky.paste(Image.new('RGBA', (W, H), (255, 246, 224, 255)), (0, 0), mo)
    L.paste(sky, (0, 0), inn); return L

def icon(n, bg=True, k=.55, round_=False):
    W = n * S; im = grad(W, W, [(0, BG1), (1, BG2)]) if bg else Image.new('RGBA', (W, W), (0, 0, 0, 0)); im.alpha_composite(scene(W, W, W / 2, W / 2, W * k))
    if round_: m = Image.new('L', (W, W), 0); ImageDraw.Draw(m).ellipse([0, 0, W, W], fill=255); im.putalpha(m)
    return im.resize((n, n), Image.LANCZOS)

def feature():
    W, H = 1024 * 2, 500 * 2; im = grad(W, H, [(0, (11, 20, 48)), (.5, (44, 45, 98)), (.8, (178, 92, 96)), (1, (240, 168, 104))])
    t = np.linspace(-np.pi, np.pi, 200); pts = [(W * (.02 + .96 * (a + np.pi) / (2 * np.pi)), H * (.66 - .40 * np.cos(a))) for a in t]
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); d.line(pts, fill=(255, 255, 255, 120), width=6, joint='curve')
    for u in (.24, .30, .53, .66, .72, .79): x, y = pts[int(u * 199)]; d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=(255, 255, 255, 235))
    im.alpha_composite(lay); im.alpha_composite(scene(W, H, W / 2, H * .52, H * .56)); return im.resize((1024, 500), Image.LANCZOS)

def chime(path):  # мягкий сигнал: три спокойных удара колокольчика
    sr = 22050; t = np.arange(int(sr * 4.2)) / sr; s = np.zeros_like(t)
    for at, f in ((0, 392.0), (.9, 523.25), (1.8, 587.33)):
        u = np.clip(t - at, 0, None); on = (t >= at)
        for h, a, dec in ((1, 1, 1.5), (2, .35, 2.4), (3.01, .14, 3.6), (4.2, .06, 5)): s += on * a * np.sin(2 * np.pi * f * h * u) * np.exp(-dec * u) * np.clip(u / .012, 0, 1)
    s *= np.clip((4.2 - t) / .4, 0, 1); s = (s / abs(s).max() * .7 * 32767).astype('<i2')
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(s.tobytes())

os.makedirs(OUT, exist_ok=True)
icon(512).save(os.path.join(OUT, 'icon-512.png')); icon(192).save(os.path.join(HERE, '..', '..', 'namoz', 'icon-192.png')); feature().convert('RGB').save(os.path.join(OUT, 'feature-1024x500.png'))
for q, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    d = os.path.join(OUT, 'android', 'mipmap-' + q); os.makedirs(d, exist_ok=True)
    icon(n).save(os.path.join(d, 'ic_launcher.png')); icon(n, round_=True).save(os.path.join(d, 'ic_launcher_round.png')); icon(n * 108 // 48, bg=False, k=.39).save(os.path.join(d, 'ic_launcher_foreground.png'))
os.makedirs(os.path.join(OUT, 'android', 'raw'), exist_ok=True); chime(os.path.join(OUT, 'android', 'raw', 'soft.wav'))
