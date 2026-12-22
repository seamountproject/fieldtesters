"""Load the Seamount palette from its single source, docs/brand/palette.json.

Looks for the file in the fieldtesters repo (walking up from the current
directory and from this script), else downloads it from the public repo.
Never copy colour values into this skill: read them through load().
"""
import json, os, urllib.request

REL = os.path.join("docs", "brand", "palette.json")
URLS = ["https://raw.githubusercontent.com/seamountproject/fieldtesters/main/docs/brand/palette.json",
        "https://raw.githubusercontent.com/seamountproject/fieldtesters/ccr-ab5d9bc3-pxplqm/docs/brand/palette.json"]


def _find():
    for start in (os.getcwd(), os.path.dirname(os.path.abspath(__file__))):
        d = start
        while True:
            p = os.path.join(d, REL)
            if os.path.isfile(p):
                return p
            up = os.path.dirname(d)
            if up == d:
                break
            d = up
    return None


def load():
    p = _find()
    if p:
        with open(p, encoding="utf8") as f:
            return json.load(f)
    for u in URLS:
        try:
            with urllib.request.urlopen(u, timeout=20) as r:
                return json.loads(r.read().decode("utf8"))
        except Exception:
            continue
    raise SystemExit("Seamount palette not found: open the fieldtesters repo, or check docs/brand/palette.json on GitHub.")


def colours():
    """{name: hex} for the brand colours, in palette order."""
    return {c["name"]: c["hex"] for c in load()["colours"]}


def hex_of(name):
    d = load()
    for c in d["colours"] + d["tints"]:
        if c["name"].lower() == name.lower() or c["id"] == name.lower():
            return c["hex"]
    raise KeyError(name)


def contrast(a, b):
    def lum(h):
        c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        c = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
        return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)


if __name__ == "__main__":
    # python3 brand_palette.py : every text/ground pair and whether it passes WCAG 4.5:1.
    d = load(); cs = d["colours"] + d["tints"]
    for g in cs:
        ok = [f'{t["name"]} {contrast(t["hex"], g["hex"]):.2f}' for t in cs if t is not g and contrast(t["hex"], g["hex"]) >= 4.5]
        print(f'on {g["name"]}: ' + (", ".join(ok) or "no text passes (fills only)"))
