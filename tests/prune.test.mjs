import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pruneImages } from "../lib/prune.js";

function site() {
  const dir = mkdtempSync(join(tmpdir(), "prune-"));
  mkdirSync(join(dir, "img"));
  mkdirSync(join(dir, "expeditions"));
  for (const name of ["keep-800.jpeg", "keep-2400.avif", "hero-800.webp", "gone-800.jpeg", "gone-2400.avif"]) {
    writeFileSync(join(dir, "img", name), "x");
  }
  writeFileSync(join(dir, "index.html"),
    '<picture><source srcset="/ft/img/hero-800.webp 800w"><img src="/ft/img/hero-800.webp" alt="a"></picture>');
  writeFileSync(join(dir, "expeditions", "index.html"),
    '<img src="/ft/img/keep-800.jpeg" srcset="/ft/img/keep-800.jpeg 800w, /ft/img/keep-2400.avif 2400w" alt="b">');
  return dir;
}

test("pruneImages deletes img/ files no page references and keeps the rest", () => {
  const dir = site();
  const removed = pruneImages(dir, { prefix: "/ft/" });
  assert.deepEqual(removed.sort(), ["img/gone-2400.avif", "img/gone-800.jpeg"]);
  for (const kept of ["keep-800.jpeg", "keep-2400.avif", "hero-800.webp"]) assert.ok(existsSync(join(dir, "img", kept)), kept);
  assert.ok(!existsSync(join(dir, "img", "gone-800.jpeg")));
});

test("pruneImages does nothing without an img/ folder", () => {
  const dir = mkdtempSync(join(tmpdir(), "prune-"));
  assert.deepEqual(pruneImages(dir, { prefix: "/ft/" }), []);
});
