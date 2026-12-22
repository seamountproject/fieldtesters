"""Seamount photo grades.

Usage: python3 grade.py calm|harsh <src> <dst>

calm  : REJECTED in round 3 (calm photos are now chosen, not graded; see
        palette_fit.py). Kept to show the old look. Light tone. Saturation ~38%, a gradient map toward Moss (#9DB8B4),
        lifted blacks, whites capped near Ash. No grain. For product-led work.
harsh : a feeling, not a subject. Warm hues kept and nudged toward Lava,
        greens half kept and pulled to Moss (#56622A, dark olive, never neon),
        everything else desaturated, S-curve, crushed blacks with Spruce
        (#2A2F1C) shadows, vignette, fine grain. For event-led work. (Round 4.)
Needs numpy and Pillow.
"""
import numpy as np, sys
from PIL import Image, ImageFilter
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
def blur(m,r): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),float)/255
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
def harsh(im, grain=0.05, seed=1):
    im=im.convert('RGB'); a=np.asarray(im,float)/255
    hsv=np.asarray(im.convert('HSV'),float)/255; h=hsv[...,0]; sat=hsv[...,1]
    warm=np.clip(1-np.minimum(np.abs(h-0.03),np.abs(h-1.03))/0.09,0,1)*np.clip(sat*2.5,0,1)
    green=np.clip(1-np.abs(h-0.24)/0.12,0,1)*np.clip(sat*2.0,0,1)
    warm=blur(warm,6)[...,None]; green=blur(green,6)[...,None]
    L=lum(a)[...,None]
    d=L+(0.18+0.95*warm+0.45*green)*(a-L)              # warm kept, green half kept, rest desaturated
    d=d+warm*0.25*(hx('#E0583F')-d)*d
    mo=hx('#56622A')/lum(hx('#56622A'))*L               # Moss at the pixel's own lightness
    d=d+green*0.35*(mo-d)                                # greens pulled toward Moss: olive, not neon
    x=np.clip(d,0,1); s=x*x*(3-2*x); o=0.35*x+0.65*s
    o=np.clip((o-0.04)/0.96,0,1)
    sh=(1-lum(o))[...,None]**3; o=o*(1-sh*0.4)+hx('#2A2F1C')*sh*0.4   # Spruce in the shadows
    H,W=L.shape[:2]; yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)
    o=o*(1-0.35*np.clip(r-0.55,0,1)[...,None])
    rng=np.random.default_rng(seed); o=o+rng.normal(0,grain,(H,W,1))
    return Image.fromarray((np.clip(o,0,1)*255).astype('uint8'))
if __name__=='__main__':
    mode,src,dst=sys.argv[1:4]
    im=Image.open(src); im=(calm if mode=='calm' else harsh)(im); im.save(dst,quality=88)
