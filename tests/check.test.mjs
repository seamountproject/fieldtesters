import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { checkSite } from "../lib/check.js";

const PREFIX = "/fieldtesters/";
const page = (body) => `<!DOCTYPE html><html><head><title>t</title></head><body>${body}</body></html>`;

function site(files) {
  const dir = mkdtempSync(join(tmpdir(), "site-"));
  for (const [path, content] of Object.entries(files)) {
    const full = join(dir, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
  }
  return dir;
}

const run = (files) => checkSite(site(files), { prefix: PREFIX });

test("a clean site has no problems", async () => {
  const problems = await run({
    "index.html": page(`<a href="/fieldtesters/expeditions/">x</a><a href="/fieldtesters/expeditions/#a">x</a>
      <a href="expeditions/?q=1">x</a><a href="#top">x</a><a href="mailto:a@b.c">x</a><a href="https://example.com/">x</a>
      <img src="/fieldtesters/img/a-800.jpeg" alt="A" srcset="/fieldtesters/img/a-800.jpeg 800w">
      <img src="/fieldtesters/img/a-800.jpeg" alt="" role="presentation">`),
    "expeditions/index.html": page(`<a href="../">home</a>`),
    "img/a-800.jpeg": Buffer.alloc(10),
  });
  assert.deepEqual(problems, []);
});

test("reports a broken internal link", async () => {
  const problems = await run({ "index.html": page(`<a href="/fieldtesters/missing/">x</a>`) });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /index\.html.*\/fieldtesters\/missing\//);
});

test("reports a missing srcset candidate and a broken meta refresh", async () => {
  const problems = await run({
    "index.html": page(`<picture><source srcset="/fieldtesters/img/x-800.webp 800w"><img src="/fieldtesters/img/x-800.webp" alt="x"></picture>`),
    "old.html": `<meta http-equiv="refresh" content="0; url=/fieldtesters/nowhere/">`,
  });
  assert.equal(problems.filter((p) => /x-800\.webp/.test(p)).length, 2);
  assert.ok(problems.some((p) => /old\.html.*nowhere/.test(p)));
});

test("reports a root-relative link outside the project prefix", async () => {
  const problems = await run({ "index.html": page(`<a href="/expeditions/">x</a>`) });
  assert.match(problems.join("\n"), /outside \/fieldtesters\//);
});

test("reports HTML over 60 KB", async () => {
  const problems = await run({ "index.html": page("x".repeat(70 * 1024)) });
  assert.match(problems.join("\n"), /index\.html.*60 KB/);
});

test("reports a base64 image in HTML", async () => {
  const problems = await run({ "index.html": page(`<div style="background:url(data:image/jpeg;base64,AAAA)"></div>`) });
  assert.match(problems.join("\n"), /data:image/);
});

test("reports an img without alt, or with empty alt and no presentation role", async () => {
  const problems = await run({
    "index.html": page(`<img src="/fieldtesters/a.png"><img src="/fieldtesters/a.png" alt="">`),
    "a.png": Buffer.alloc(10),
  });
  assert.equal(problems.filter((p) => /alt/.test(p)).length, 2);
});

test("reports inline event handlers", async () => {
  const problems = await run({ "index.html": page(`<button onclick="go()">x</button>`) });
  assert.match(problems.join("\n"), /onclick/);
});

test("caps images at 600 KB, and 2400 px files at 1.2 MB", async () => {
  const big = Buffer.alloc(700 * 1024);
  const problems = await run({
    "index.html": page(""),
    "img/a-800.jpeg": big,
    "img/a-2400.jpeg": big,
    "img/b-2400.webp": Buffer.alloc(1300 * 1024),
  });
  assert.ok(problems.some((p) => /a-800\.jpeg/.test(p)));
  assert.ok(!problems.some((p) => /a-2400\.jpeg/.test(p)));
  assert.ok(problems.some((p) => /b-2400\.webp/.test(p)));
});

test("reports a published photo that still carries EXIF metadata", async () => {
  const withExif = await sharp({ create: { width: 8, height: 8, channels: 3, background: "#888" } })
    .jpeg().withExif({ IFD0: { Copyright: "camera serial 123" } }).toBuffer();
  const clean = await sharp({ create: { width: 8, height: 8, channels: 3, background: "#888" } }).jpeg().toBuffer();
  const problems = await run({ "index.html": page(""), "img/dirty-800.jpeg": withExif, "img/clean-800.jpeg": clean });
  assert.ok(problems.some((p) => /dirty-800\.jpeg.*metadata/.test(p)));
  assert.ok(!problems.some((p) => /clean-800\.jpeg/.test(p)));
});
