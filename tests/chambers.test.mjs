import { test } from "node:test";
import assert from "node:assert/strict";
import { zoomInto } from "../src/assets/js/chambers.js";
import { startFrom } from "../src/assets/js/chamber.js";

const view = { width: 1440, height: 900 };

test("zoomInto centres the window and scales it past the edges of the view", () => {
  const pane = { left: 100, top: 300, width: 280, height: 350 };
  const z = zoomInto(pane, view);
  assert.equal(z.cx, 240);
  assert.equal(z.cy, 475);
  assert.equal(z.x, 720 - 240);
  assert.equal(z.y, 450 - 475);
  // Width is the tighter side: 1440 / 280, plus the margin.
  assert.ok(Math.abs(z.scale - (1440 / 280) * 1.06) < 1e-9);
  assert.ok(pane.width * z.scale > view.width && pane.height * z.scale > view.height);
});

test("startFrom makes the hero photo match the zoomed window, then 'none' is its resting place", () => {
  const photo = { width: 4000, height: 3000 };
  const hero = { left: 0, top: 52, width: 1440, height: 738 };
  // A 4:5 window zoomed to 1526 × 1908 shows the photo at 1908 / 3000 of its size.
  const t = startFrom({ w: 1526.4, h: 1908 }, hero, photo, view);
  const [, x, y, s] = /translate\((.+)px, (.+)px\) scale\((.+)\)/.exec(t).map(Number);
  assert.equal(x, 0);
  assert.equal(y, 450 - (52 + 369));
  // The hero box covers the photo at max(1440/4000, 738/3000) = 0.36.
  assert.ok(Math.abs(s - (1908 / 3000) / 0.36) < 1e-9);
});
