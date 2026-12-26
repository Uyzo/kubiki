"""Кадры WebP с тонкой настройкой: у обычного сохранения фильтр размывает мазки, здесь он почти выключен.
enc(rgba uint8 HxWx4, quality) -> bytes. Берёт libwebp из Pillow; если не вышло — сохраняет обычным способом."""
import ctypes as C, glob, io, os, numpy as np, PIL
from PIL import Image
I, F, P = C.c_int, C.c_float, C.c_void_p
class Cfg(C.Structure): _fields_ = [('lossless', I), ('quality', F), ('method', I), ('hint', I), ('size', I), ('psnr', F), ('segments', I), ('sns', I), ('fstr', I), ('fsharp', I), ('ftype', I), ('autof', I), ('acomp', I), ('afilt', I), ('aq', I), ('passes', I), ('show', I), ('prep', I), ('parts', I), ('plim', I), ('emu', I), ('thr', I), ('low', I), ('near', I), ('exact', I), ('pal', I), ('sharp', I), ('qmin', I), ('qmax', I), ('_', I * 16)]
class Pic(C.Structure): _fields_ = [('argb_on', I), ('cs', I), ('w', I), ('h', I), ('y', P), ('u', P), ('v', P), ('ys', I), ('uvs', I), ('a', P), ('as_', I), ('p1', I * 2), ('argb', P), ('argbs', I), ('p2', I * 3), ('writer', P), ('ptr', P), ('ext', I), ('exti', P), ('stats', P), ('err', I), ('hook', P), ('ud', P), ('p3', I * 3), ('p4', P), ('p5', P), ('p6', I * 8), ('m1', P), ('m2', P), ('p7', P * 2), ('_', I * 32)]
W = C.CFUNCTYPE(I, P, C.c_size_t, P); L = None
try:
    d = os.path.join(os.path.dirname(os.path.dirname(PIL.__file__)), 'pillow.libs'); [C.CDLL(f, C.RTLD_GLOBAL) for f in glob.glob(d + '/libsharpyuv*')]; L = C.CDLL([f for f in glob.glob(d + '/libwebp-*')][0]); VER = next(v for v in range(0x0200, 0x0220) if L.WebPPictureInitInternal(C.byref(Pic()), v)) & 0xff00 | 0x10
except Exception as e: L = None; print('webp: обычное сохранение,', e)
def enc(a, q, aq=40, sns=20, fstr=8, fsharp=6, method=6):
    if L is None: b = io.BytesIO(); Image.fromarray(a).save(b, 'WEBP', quality=q, alpha_quality=aq, method=5); return b.getvalue()
    c, p, out = Cfg(), Pic(), []; assert L.WebPConfigInitInternal(C.byref(c), 0, F(q), VER); assert L.WebPPictureInitInternal(C.byref(p), VER)
    c.method, c.sns, c.fstr, c.fsharp, c.aq, c.passes, c.sharp = method, sns, fstr, fsharp, aq, 4, 1; a = np.ascontiguousarray(a); p.h, p.w = a.shape[:2]; p.argb_on = 1
    cb = W(lambda d, n, _: (out.append(C.string_at(d, n)), 1)[1]); p.writer = C.cast(cb, P); L.WebPPictureImportRGBA.argtypes = [P, P, I]; assert L.WebPPictureImportRGBA(C.byref(p), a.ctypes.data, p.w * 4)
    ok = L.WebPEncode(C.byref(c), C.byref(p)); L.WebPPictureFree(C.byref(p)); assert ok, f'webp: ошибка {p.err}'
    return b''.join(out)
