import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadExpeditions } from "../lib/expeditions.js";

function expedition(slug, overrides = {}) {
  return {
    title: `Trip ${slug}`,
    slug,
    location: "Somewhere",
    start_date: "2026-09-26",
    published: true,
    blocks: [{ type: "full", image: "/media/expeditions/a.jpg", alt: "A view" }],
    ...overrides,
  };
}

function dirWith(entries) {
  const dir = mkdtempSync(join(tmpdir(), "exp-"));
  for (const [file, data] of Object.entries(entries)) {
    writeFileSync(join(dir, file), typeof data === "string" ? data : JSON.stringify(data));
  }
  return dir;
}

test("loads published expeditions newest first, with years and latest", () => {
  const dir = dirWith({
    "a-2026-09.json": expedition("a-2026-09", { start_date: "2026-09-26" }),
    "b-2026-10.json": expedition("b-2026-10", { start_date: "2026-10-04" }),
    "c-2025-06.json": expedition("c-2025-06", { start_date: "2025-06-01" }),
    "draft-2027-01.json": expedition("draft-2027-01", { start_date: "2027-01-01", published: false }),
  });
  const result = loadExpeditions(dir);
  assert.deepEqual(result.published.map((e) => e.slug), ["b-2026-10", "a-2026-09", "c-2025-06"]);
  assert.deepEqual(result.years.map(({ year, anchor, expeditions }) => ({ year, anchor, slugs: expeditions.map((e) => e.slug) })), [
    { year: 2026, anchor: "year-2026", slugs: ["b-2026-10", "a-2026-09"] },
    { year: 2025, anchor: "year-2025", slugs: ["c-2025-06"] },
  ]);
  assert.equal(result.latest.slug, "b-2026-10");
});

test("record numbers count up from the earliest published expedition", () => {
  const dir = dirWith({
    "a.json": expedition("a", { start_date: "2026-09-26" }),
    "b.json": expedition("b", { start_date: "2026-10-04" }),
    "c.json": expedition("c", { start_date: "2025-06-01" }),
    "d.json": expedition("d", { start_date: "2024-01-01", published: false }),
  });
  assert.deepEqual(loadExpeditions(dir).published.map((e) => [e.slug, e.number]), [["b", 3], ["a", 2], ["c", 1]]);
});

test("same start date sorts by title", () => {
  const dir = dirWith({
    "zed.json": expedition("zed", { title: "Zed" }),
    "alp.json": expedition("alp", { title: "Alp" }),
  });
  assert.deepEqual(loadExpeditions(dir).published.map((e) => e.slug), ["alp", "zed"]);
});

test("an empty folder gives no expeditions", () => {
  const result = loadExpeditions(dirWith({}));
  assert.deepEqual(result.published, []);
  assert.deepEqual(result.years, []);
  assert.equal(result.latest, null);
});

test("ignores files that are not JSON", () => {
  const dir = dirWith({ "a.json": expedition("a"), "README.md": "# notes", ".gitkeep": "" });
  assert.equal(loadExpeditions(dir).published.length, 1);
});

test("all five block types validate", () => {
  const dir = dirWith({
    "all.json": expedition("all", {
      blocks: [
        { type: "full", height: "full", image: "/media/expeditions/a.jpg", alt: "A", place: "P", date: "2026-09-26", title: "T", caption: "C", coords: "45.5°N" },
        { type: "image-left", image: "/media/expeditions/b.jpg", alt: "B" },
        { type: "image-right", height: "short", image: "/media/expeditions/c.jpg", alt: "C" },
        { type: "pair", images: [{ image: "/media/expeditions/d.jpg", alt: "D" }, { image: "/media/expeditions/e.jpg", alt: "E" }] },
        { type: "text", title: "Notes", caption: "Words only." },
      ],
    }),
  });
  assert.equal(loadExpeditions(dir).published[0].blocks.length, 5);
});

const bad = {
  "no blocks": expedition("x", { blocks: [] }),
  "pair with one photo": expedition("x", { blocks: [{ type: "pair", images: [{ image: "/media/expeditions/d.jpg", alt: "D" }] }] }),
  "missing alt": expedition("x", { blocks: [{ type: "full", image: "/media/expeditions/a.jpg" }] }),
  "empty alt": expedition("x", { blocks: [{ type: "full", image: "/media/expeditions/a.jpg", alt: "  " }] }),
  "pair photo without alt": expedition("x", { blocks: [{ type: "pair", images: [{ image: "/a.jpg", alt: "A" }, { image: "/b.jpg" }] }] }),
  "unknown block type": expedition("x", { blocks: [{ type: "video", image: "/a.jpg", alt: "A" }] }),
  "bad height": expedition("x", { blocks: [{ type: "full", image: "/a.jpg", alt: "A", height: "huge" }] }),
  "text block with nothing": expedition("x", { blocks: [{ type: "text" }] }),
  "bad slug": expedition("Bad Slug"),
  "bad date": expedition("x", { start_date: "26/09/2026" }),
  "missing title": (() => { const e = expedition("x"); delete e.title; return e; })(),
  "missing published": (() => { const e = expedition("x"); delete e.published; return e; })(),
  "unknown field": expedition("x", { colour: "red" }),
  "not JSON": "{ nope",
};

for (const [name, data] of Object.entries(bad)) {
  test(`rejects ${name}, naming the file`, () => {
    const dir = dirWith({ "x.json": data });
    assert.throws(() => loadExpeditions(dir), (error) => {
      assert.match(error.message, /x\.json/);
      return true;
    });
  });
}

test("rejects a slug that differs from the file name", () => {
  const dir = dirWith({ "vallandry.json": expedition("somewhere-else") });
  assert.throws(() => loadExpeditions(dir), /vallandry\.json.*slug/);
});

test("rejects an end date before the start date", () => {
  const dir = dirWith({ "x.json": expedition("x", { start_date: "2026-09-26", end_date: "2026-09-20" }) });
  assert.throws(() => loadExpeditions(dir), /x\.json.*end_date/);
});

test("validates drafts too, so a broken draft can't hide", () => {
  const dir = dirWith({ "x.json": expedition("x", { published: false, blocks: [] }) });
  assert.throws(() => loadExpeditions(dir), /x\.json/);
});

import { firstImage, photos, coverPhoto } from "../lib/expeditions.js";

const trip = {
  title: "Ridge",
  blocks: [
    { type: "text", title: "Intro" },
    { type: "full", image: "/a.jpg", alt: "A" },
    { type: "pair", images: [{ image: "/b.jpg", alt: "B" }, { image: "/c.jpg", alt: "C" }] },
  ],
};

test("photos lists every photo in page order with its alt text", () => {
  assert.deepEqual(photos(trip), [{ image: "/a.jpg", alt: "A" }, { image: "/b.jpg", alt: "B" }, { image: "/c.jpg", alt: "C" }]);
});

test("coverPhoto is the CMS cover with the alt text of the block that shows it", () => {
  assert.deepEqual(coverPhoto({ ...trip, cover: "/c.jpg" }), { image: "/c.jpg", alt: "C" });
});

test("coverPhoto falls back to the first photo, and describes a cover used nowhere else", () => {
  assert.deepEqual(coverPhoto(trip), { image: "/a.jpg", alt: "A" });
  assert.deepEqual(coverPhoto({ ...trip, cover: "/z.jpg" }), { image: "/z.jpg", alt: "A view from Ridge" });
  assert.equal(coverPhoto({ title: "Words", blocks: [{ type: "text", title: "Only words" }] }), null);
});

test("firstImage finds the first photo on the page, skipping text blocks", () => {
  const list = [
    { blocks: [{ type: "text", title: "Intro" }, { type: "pair", images: [{ image: "/p1.jpg", alt: "1" }, { image: "/p2.jpg", alt: "2" }] }] },
    { blocks: [{ type: "full", image: "/later.jpg", alt: "L" }] },
  ];
  assert.equal(firstImage(list), "/p1.jpg");
  assert.equal(firstImage([{ blocks: [{ type: "image-left", image: "/a.jpg", alt: "A" }] }]), "/a.jpg");
});

test("firstImage is null when there are no photos", () => {
  assert.equal(firstImage([]), null);
  assert.equal(firstImage([{ blocks: [{ type: "text", title: "Only words" }] }]), null);
});

test("a missing expeditions folder (every entry deleted) gives the empty state, not a crash", () => {
  const result = loadExpeditions(join(mkdtempSync(join(tmpdir(), "exp-")), "expeditions"));
  assert.deepEqual(result, { published: [], years: [], latest: null });
});
