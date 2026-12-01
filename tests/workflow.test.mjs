import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import yaml from "js-yaml";

const wf = yaml.load(readFileSync(".github/workflows/deploy.yml", "utf8"));
const steps = wf.jobs.build.steps;
const index = (pred) => steps.findIndex(pred);

test("the image cache holds the built renditions, keyed on photos and image settings", () => {
  const cache = steps.find((s) => String(s.uses).startsWith("actions/cache@"));
  assert.equal(cache.with.path, "_site/img");
  for (const input of ["src/media/**", "src/assets/img/**", "eleventy.config.js", "package-lock.json"]) {
    assert.ok(cache.with.key.includes(input), `key misses ${input}`);
  }
  assert.ok(index((s) => s === cache) < index((s) => s.run && s.run.startsWith("npm run build")), "cache restored after build");
});

test("renditions of deleted photos are pruned after the build, before the check and upload", () => {
  const build = index((s) => s.run && s.run.startsWith("npm run build"));
  const prune = index((s) => s.run && s.run.startsWith("npm run prune"));
  const check = index((s) => s.run && s.run.startsWith("npm run check"));
  assert.ok(build < prune && prune < check, `build ${build}, prune ${prune}, check ${check}`);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.ok(pkg.scripts.prune, "no prune script");
});

test("only the deploy job can write to Pages or mint an OIDC token", () => {
  assert.deepEqual(wf.permissions, { contents: "read" });
  assert.equal(wf.jobs.build.permissions, undefined);
  assert.deepEqual(wf.jobs.deploy.permissions, { pages: "write", "id-token": "write" });
});
