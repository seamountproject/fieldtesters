import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldAutoOpen, stripJoinParam } from "../src/assets/js/join-url.js";

test("shouldAutoOpen opens only for join=1 exactly", () => {
  assert.equal(shouldAutoOpen("?join=1", false), true);
  assert.equal(shouldAutoOpen("?join=1&utm_source=ig", false), true);
  assert.equal(shouldAutoOpen("?utm_source=ig&join=1", false), true);
  for (const search of ["", "?", "?join=0", "?join=true", "?JOIN=1", "?join=", "?join=1x", "?join"]) {
    assert.equal(shouldAutoOpen(search, false), false, `search ${JSON.stringify(search)}`);
  }
});

test("shouldAutoOpen is skipped once the visitor has joined", () => {
  assert.equal(shouldAutoOpen("?join=1", true), false);
});

test("stripJoinParam removes join and keeps other params and the hash", () => {
  assert.equal(
    stripJoinParam("https://x.io/ft/?a=1&join=1&utm_source=x#contact"),
    "https://x.io/ft/?a=1&utm_source=x#contact",
  );
  assert.equal(stripJoinParam("https://x.io/ft/?join=1&utm_source=test"), "https://x.io/ft/?utm_source=test");
});

test("stripJoinParam leaves no dangling question mark", () => {
  assert.equal(stripJoinParam("https://x.io/ft/?join=1"), "https://x.io/ft/");
  assert.equal(stripJoinParam("https://x.io/ft/?join=1#new"), "https://x.io/ft/#new");
});

test("stripJoinParam leaves a URL without join untouched", () => {
  assert.equal(stripJoinParam("https://x.io/ft/?a=b%20c#x"), "https://x.io/ft/?a=b%20c#x");
  assert.equal(stripJoinParam("https://x.io/ft/"), "https://x.io/ft/");
});

test("shouldAutoOpen opens for join=open (a deliberate Join click) even after joining", () => {
  assert.equal(shouldAutoOpen("?join=open", true), true);
  assert.equal(shouldAutoOpen("?join=open", false), true);
  assert.equal(shouldAutoOpen("?join=OPEN", true), false);
});

test("stripJoinParam removes join=open too", () => {
  assert.equal(stripJoinParam("https://x.io/ft/?join=open#new"), "https://x.io/ft/#new");
});
