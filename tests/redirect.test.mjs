import { test } from "node:test";
import assert from "node:assert/strict";
import { buildRedirect } from "../src/assets/js/redirect.js";

test("buildRedirect carries the current query and hash to a plain target", () => {
  assert.equal(buildRedirect("/fieldtesters/", "?join=1", "#new", false), "/fieldtesters/?join=1#new");
  assert.equal(buildRedirect("/fieldtesters/", "", "", false), "/fieldtesters/");
  assert.equal(
    buildRedirect("/fieldtesters/expeditions/", "", "#vallandry-2026-09", false),
    "/fieldtesters/expeditions/#vallandry-2026-09",
  );
});

test("buildRedirect merges the current query after the target's own", () => {
  assert.equal(buildRedirect("/fieldtesters/?join=1", "?utm_source=ig", "", true), "/fieldtesters/?join=1&utm_source=ig");
  assert.equal(
    buildRedirect("/fieldtesters/?join=1", "?join=1&utm_source=ig", "#x", true),
    "/fieldtesters/?join=1&utm_source=ig#x",
  );
  assert.equal(buildRedirect("/fieldtesters/?join=1", "", "", true), "/fieldtesters/?join=1");
});

test("buildRedirect keeps the target's hash when it has one", () => {
  assert.equal(buildRedirect("/fieldtesters/#top", "", "#other", false), "/fieldtesters/#top");
});
