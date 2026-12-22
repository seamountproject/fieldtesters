"""Score how close a photo's own colours sit to the Seamount palette.

Usage: python3 palette_fit.py <img> [<img> ...]
Prints: fit (share of pixels within dE 12 (hue-weighted) of a palette colour, 0-1),
        off (share of strongly saturated pixels far from every palette colour),
        pop (colourfulness, Hasler-Suesstrunk), con (luminance contrast, p95-p5).
A good calm image: fit >= .70, off <= .05, pop >= 15, con >= .50.
"""
import sys
import numpy as np
from PIL import Image

# Round 5 palette (proposed): the life of a seamount, measured from photos of each stage.
PAL = {"Lava": "#E4531D", "Basalt": "#15171A", "Lichen": "#DCE0DB", "Fern": "#98A832", "Moss": "#56622A",
       "Canopy": "#2C3A2A", "Oxide": "#9A4731", "Deep": "#165A66", "Pumice": "#888B86"}
# Round 4 palette, kept for comparison: palette_fit.py --r4 <img>
PAL_R4 = {"Basalt": "#15171A", "Spruce": "#2A2F1C", "Moss": "#56622A", "Fern": "#A4B23F",
          "Pumice": "#8F968A", "Ash": "#DDE3DA", "Vent": "#1D6467", "Lava": "#E0583F"}
# Round 3 palette, kept so a photo can be compared old vs new: palette_fit.py --old <img>
PAL_R3 = {"Basalt": "#15171A", "Night": "#172131", "Ash": "#DDE3DA", "Pumice": "#8F968A",
          "Vent": "#1D6467", "Moss": "#9DB8B4", "Lava": "#E0583F"}


def lab(rgb):
    c = rgb / 255.0
    c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
    xyz = c @ M.T / np.array([.95047, 1, 1.08883])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


P = lab(np.array([[int(h[i:i + 2], 16) for i in (1, 3, 5)] for h in PAL.values()], float))


def score(path):
    im = Image.open(path).convert("RGB")
    im.thumbnail((200, 200))
    a = np.asarray(im, float).reshape(-1, 3)
    L = lab(a)
    # lightness matters less than hue: a dark sage is still sage
    dh = np.sqrt(((L[:, None, 1:] - P[None, :, 1:]) ** 2).sum(-1) + ((0.35 * (L[:, None, 0] - P[None, :, 0])) ** 2))
    near = dh.min(1)
    chroma = np.hypot(L[:, 1], L[:, 2])
    fit = float((near < 12).mean())
    off = float(((near > 28) & (chroma > 25)).mean())
    rg = a[:, 0] - a[:, 1]; yb = .5 * (a[:, 0] + a[:, 1]) - a[:, 2]
    pop = float(np.hypot(rg.std(), yb.std()) + .3 * np.hypot(rg.mean(), yb.mean()))
    lum = L[:, 0] / 100
    con = float(np.percentile(lum, 95) - np.percentile(lum, 5))
    return fit, off, pop, con


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] in ("--old", "--r4"):
        PAL = PAL_R3 if args[0] == "--old" else PAL_R4
        P = lab(np.array([[int(h[i:i + 2], 16) for i in (1, 3, 5)] for h in PAL.values()], float))
        args = args[1:]
    for p in args:
        f, o, pp, c = score(p)
        print(f"{p}\tfit {f:.2f}\toff {o:.2f}\tpop {pp:.0f}\tcon {c:.2f}")


def chips(path, n=5):
    """The photo's n main colours as (hex, share, nearest palette name)."""
    im = Image.open(path).convert("RGB")
    im.thumbnail((160, 160))
    q = im.quantize(n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:3 * n]
    cnt = sorted(q.getcolors(), reverse=True)
    tot = sum(c for c, _ in cnt)
    out = []
    names = list(PAL)
    for c, i in cnt:
        rgb = np.array(pal[3 * i:3 * i + 3], float)
        Lc = lab(rgb[None])[0]
        dh = np.sqrt(((Lc[1:] - P[:, 1:]) ** 2).sum(-1) + (0.35 * (Lc[0] - P[:, 0])) ** 2)
        out.append(("#%02X%02X%02X" % tuple(int(v) for v in rgb), c / tot, names[int(dh.argmin())], float(dh.min())))
    return out
