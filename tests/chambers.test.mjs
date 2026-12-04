import { test } from "node:test";
import assert from "node:assert/strict";
import { crop, clip, FULL } from "../src/assets/js/through.js";

const view = { width: 1440, height: 900 };
const photo = { width: 2400, height: 1350 };
const parse = (t) => /translate\((.+)px, (.+)px\) scale\((.+)\)/.exec(t).slice(1).map(Number);

test("crop shows the full-screen photo as a small window would, scaled down, never up", () => {
  const pane = { left: 100, top: 300, width: 280, height: 350 };
  const [x, y, s] = parse(crop(pane, view, photo));
  assert.equal(x, 240 - 720);
  assert.equal(y, 475 - 450);
  // The 4:5 pane covers the photo at 350/1350; the screen at 900/1350.
  assert.ok(Math.abs(s - 350 / 900) < 1e-4);
  assert.ok(s < 1);
});

test("crop of the whole screen is no change at all", () => {
  assert.deepEqual(parse(crop({ left: 0, top: 0, ...view }, view, photo)), [0, 0, 1]);
});

test("crop of a full-width hero scales down a little and moves up", () => {
  const [x, y, s] = parse(crop({ left: 0, top: 0, width: 1440, height: 738 }, view, photo));
  assert.equal(x, 0);
  assert.equal(y, 369 - 450);
  assert.ok(s <= 1);
});

test("clip cuts the layer to the box with rounded corners, clamped to the screen", () => {
  assert.equal(clip({ left: 100, top: 300, width: 280, height: 350 }, view, 18), "inset(300px 1060px 250px 100px round 18px)");
  assert.equal(clip({ left: 0, top: -200, width: 1440, height: 738 }, view), "inset(0px 0px 362px 0px round 0px)");
  assert.equal(FULL, "inset(0px 0px 0px 0px round 0px)");
});
