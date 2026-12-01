import { test } from "node:test";
import assert from "node:assert/strict";
import { absoluteUrl } from "../lib/urls.js";

const base = "https://seamountproject.github.io/fieldtesters/";

test("absoluteUrl puts a root-relative page URL under the site base", () => {
  assert.equal(absoluteUrl("/", base), "https://seamountproject.github.io/fieldtesters/");
  assert.equal(absoluteUrl("/expeditions/", base), "https://seamountproject.github.io/fieldtesters/expeditions/");
  assert.equal(absoluteUrl("/assets/og.jpg", base), "https://seamountproject.github.io/fieldtesters/assets/og.jpg");
});

test("absoluteUrl keeps query and hash", () => {
  assert.equal(absoluteUrl("/?join=1#new", base), "https://seamountproject.github.io/fieldtesters/?join=1#new");
});

test("absoluteUrl leaves absolute URLs alone", () => {
  assert.equal(absoluteUrl("https://seamountlab.com/x", base), "https://seamountlab.com/x");
});
