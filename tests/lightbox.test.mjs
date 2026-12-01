import { test } from "node:test";
import assert from "node:assert/strict";
import { largestCandidate, step } from "../src/assets/js/lightbox.js";

test("largestCandidate picks the widest w descriptor in a srcset", () => {
  assert.equal(
    largestCandidate("/img/a-800.jpeg 800w, /img/a-2400.jpeg 2400w, /img/a-1600.jpeg 1600w", "/img/a-800.jpeg"),
    "/img/a-2400.jpeg",
  );
});

test("largestCandidate falls back to src without a usable srcset", () => {
  assert.equal(largestCandidate("", "/img/a.jpeg"), "/img/a.jpeg");
  assert.equal(largestCandidate(null, "/img/a.jpeg"), "/img/a.jpeg");
  assert.equal(largestCandidate("/img/a.jpeg", "/img/b.jpeg"), "/img/a.jpeg");
});

test("step moves within the section and stops at either end", () => {
  assert.equal(step(0, 5, 1), 1);
  assert.equal(step(4, 5, 1), 4);
  assert.equal(step(0, 5, -1), 0);
  assert.equal(step(3, 5, -1), 2);
});
