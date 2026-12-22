// Brand colours: one source (docs/brand/palette.json), and readable text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const palette = JSON.parse(readFileSync("docs/brand/palette.json", "utf8"));
const brand = Object.fromEntries([...palette.colours, ...palette.tints].map((c) => [c.id, c.hex]));
const css = readFileSync("src/assets/css/site.css", "utf8");
const root = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
// Resolve a site token to an sRGB triple: var(--brand-x) or color-mix(in srgb, a N%, b).
function resolve(name) {
  const m = root.match(new RegExp(`--${name}:\\s*([^;]+);`));
  assert.ok(m, `token --${name} is defined`);
  const v = m[1].trim();
  const ref = (s) => {
    const b = s.match(/^var\(--brand-([a-z-]+)\)$/);
    if (b) { assert.ok(brand[b[1]], `brand colour ${b[1]} exists`); return toRgb(brand[b[1]]); }
    const t = s.match(/^var\(--([a-z-]+)\)$/);
    assert.ok(t, `--${name} uses only brand colours, got ${s}`);
    return resolve(t[1]);
  };
  const mix = v.match(/^color-mix\(in srgb, (var\([^)]+\)) (\d+)%, (var\([^)]+\))\)$/);
  if (mix) {
    const [a, p, b] = [ref(mix[1]), Number(mix[2]) / 100, ref(mix[3])];
    return a.map((x, i) => Math.round(x * p + b[i] * (1 - p)));
  }
  return ref(v);
}
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test("palette has seven brand colours with valid hex", () => {
  assert.equal(palette.colours.length, 7);
  for (const c of [...palette.colours, ...palette.tints]) assert.match(c.hex, /^#[0-9A-F]{6}$/);
  for (const side of ["harsh", "calm"]) assert.equal(palette.colours.reduce((s, c) => s + c[side].share, 0), 100);
});

test("site text reaches WCAG AA 4.5:1 on its grounds", () => {
  const pairs = [
    ...["ink", "soft", "mid", "dim", "faint", "note", "accent", "error"].map((t) => [t, "paper"]),
    ...["ink", "soft", "mid", "dim", "note"].map((t) => [t, "raised"]),
    ["on-note", "note"],
  ];
  for (const [fg, bg] of pairs) {
    const r = contrast(resolve(fg), resolve(bg));
    assert.ok(r >= 4.5, `--${fg} on --${bg} is ${r.toFixed(2)}:1`);
  }
});

test("site CSS and templates write no colour values of their own", () => {
  const files = [
    ...readdirSync("src/assets/css").map((f) => `src/assets/css/${f}`),
    ...readdirSync("src/_includes").map((f) => `src/_includes/${f}`),
  ];
  for (const f of files) {
    // #000 is only used as a mask (alpha), never as a colour you see.
    const hex = readFileSync(f, "utf8").match(/#(?!000\b)[0-9a-fA-F]{3,8}\b/g);
    assert.equal(hex, null, `${f} has colour values ${hex}; put colours in docs/brand/palette.json`);
  }
});
