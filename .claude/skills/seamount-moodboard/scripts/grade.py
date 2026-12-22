"""Seamount photo grades.

Usage: python3 grade.py calm|harsh <src> <dst>

calm  : REJECTED in round 3 (calm photos are now chosen, not graded; see
        palette_fit.py). Kept to show the old look. Light tone. Saturation ~38%, a gradient map toward Moss (#9DB8B4),
        lifted blacks, whites capped near Ash. No grain. For product-led work.
harsh : a feeling, not a subject. Warm hues kept and nudged toward Lava,
        everything else desaturated, S-curve, crushed blacks with Night
        (#172131) shadows, vignette, fine grain. For event-led work.
Needs numpy and Pillow.
"""
import numpy as np, sys
from PIL import Image, ImageFilter
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
def lum(a): return a@np.array([.2126,.7152,.0722])
def interp(L, stops):
    xs=[s[0] for s in stops]; out=np.zeros(L.shape+(3,))
    for c in range(3): out[...,c]=np.interp(L,xs,[s[1][c] for s in stops])
    return out
def calm(im):
    a=np.asarray(im.convert('RGB'),float)/255; L=lum(a)[...,None]
    d=L+0.38*(a-L)                                   # saturation ~30%
    gm=interp(lum(a),[(0,hx('#3A4A4B')),(0.45,hx('#8FA6A2')),(0.7,hx('#B4C6C1')),(1,hx('#E4E8E1'))])
    o=0.58*d+0.42*gm                                 # gradient map toward Moss
    o=0.07+0.88*o                                    # lifted blacks, whites capped near Ash
    return Image.fromarray((np.clip(o,0,1)*255).astype('uint8'))
def harsh(im, grain=0.055, seed=1):
    a=np.asarray(im.convert('RGB'),float)/255
    hsv=np.asarray(im.convert('RGB').convert('HSV'),float)/255
    h=hsv[...,0]; sat=hsv[...,1]
    warm=np.clip(1-np.minimum(np.abs(h-0.03),np.abs(h-1.03))/0.09,0,1)*np.clip(sat*2.5,0,1)
    warm=np.asarray(Image.fromarray((warm*255).astype('uint8')).filter(ImageFilter.GaussianBlur(6)),float)[...,None]/255  # smooth mask: no blotches
    L=lum(a)[...,None]
    d=L+(0.18+0.95*warm)*(a-L)                       # warm kept, rest desaturated
    d=d*(1-warm*0.0)+warm*0.25*(hx('#E0583F')-d)*d   # nudge warm toward Lava
    x=np.clip(d,0,1); s=x*x*(3-2*x); o=0.35*x+0.65*s  # S-curve
    o=np.clip((o-0.04)/0.96,0,1)                     # crush blacks
    sh=(1-lum(o))[...,None]**3; o=o*(1-sh*0.35)+hx('#172131')*sh*0.35  # Night in shadows
    H,W=L.shape[:2]; yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)
    o=o*(1-0.35*np.clip(r-0.55,0,1)[...,None])       # vignette
    rng=np.random.default_rng(seed); o=o+rng.normal(0,grain,(H,W,1))
    return Image.fromarray((np.clip(o,0,1)*255).astype('uint8'))
if __name__=='__main__':
    mode,src,dst=sys.argv[1:4]
    im=Image.open(src); im=(calm if mode=='calm' else harsh)(im); im.save(dst,quality=88)
