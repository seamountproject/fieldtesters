"""Seamount harsh photo grade.

Usage: python3 grade.py harsh <src> <dst>

harsh : a feeling, not a subject. Warm hues kept and nudged toward Lava,
        everything else desaturated, S-curve, crushed blacks with Night
        shadows, vignette, fine grain. For event-led work.
Calm photos are never graded: they are chosen with palette_fit.py.
Colours come from docs/brand/palette.json (brand_palette.py). Needs numpy and Pillow.
"""
import numpy as np, sys
from PIL import Image, ImageFilter
from brand_palette import hex_of
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
def lum(a): return a@np.array([.2126,.7152,.0722])
def harsh(im, grain=0.055, seed=1):
    lava, night = hx(hex_of('Lava')), hx(hex_of('Night'))
    a=np.asarray(im.convert('RGB'),float)/255
    hsv=np.asarray(im.convert('RGB').convert('HSV'),float)/255
    h=hsv[...,0]; sat=hsv[...,1]
    warm=np.clip(1-np.minimum(np.abs(h-0.03),np.abs(h-1.03))/0.09,0,1)*np.clip(sat*2.5,0,1)
    warm=np.asarray(Image.fromarray((warm*255).astype('uint8')).filter(ImageFilter.GaussianBlur(6)),float)[...,None]/255  # smooth mask: no blotches
    L=lum(a)[...,None]
    d=L+(0.18+0.95*warm)*(a-L)                       # warm kept, rest desaturated
    d=d+warm*0.25*(lava-d)*d                         # nudge warm toward Lava
    x=np.clip(d,0,1); s=x*x*(3-2*x); o=0.35*x+0.65*s  # S-curve
    o=np.clip((o-0.04)/0.96,0,1)                     # crush blacks
    sh=(1-lum(o))[...,None]**3; o=o*(1-sh*0.35)+night*sh*0.35  # Night in shadows
    H,W=L.shape[:2]; yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)
    o=o*(1-0.35*np.clip(r-0.55,0,1)[...,None])       # vignette
    rng=np.random.default_rng(seed); o=o+rng.normal(0,grain,(H,W,1))
    return Image.fromarray((np.clip(o,0,1)*255).astype('uint8'))
if __name__=='__main__':
    mode,src,dst=sys.argv[1:4]
    if mode!='harsh': raise SystemExit('Only "harsh" exists: calm photos are chosen with palette_fit.py, never graded.')
    harsh(Image.open(src)).save(dst,quality=88)
