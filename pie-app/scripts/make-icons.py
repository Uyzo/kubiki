# node scripts/make-icons.js && python3 scripts/make-icons.py → art/*.png и art/android/mipmap-*/… (нужен cairosvg и шрифт Rubik в системе)
import cairosvg, os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art'); s = lambda n: os.path.join(A, 'src', n + '.svg')
png = lambda src, dst, w, h: cairosvg.svg2png(url=s(src), write_to=dst, output_width=w, output_height=h)
png('icon', os.path.join(A, 'icon-512.png'), 512, 512); png('icon', os.path.join(A, 'icon-192.png'), 192, 192); png('feature', os.path.join(A, 'feature-1024x500.png'), 1024, 500)
for name, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    d = os.path.join(A, 'android', 'mipmap-' + name); os.makedirs(d, exist_ok=True); w = int(48 * k); f = int(108 * k)
    png('icon', os.path.join(d, 'ic_launcher.png'), w, w); png('icon', os.path.join(d, 'ic_launcher_round.png'), w, w); png('fore', os.path.join(d, 'ic_launcher_foreground.png'), f, f)
print('ok')
