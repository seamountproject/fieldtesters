// Keeps .pages.yml (what the CMS lets the admin save) in step with
// content/expeditions.schema.json (what the build accepts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import yaml from "js-yaml";
import { loadExpeditions } from "../lib/expeditions.js";

const config = yaml.load(readFileSync(new URL("../.pages.yml", import.meta.url), "utf8"));
const schema = JSON.parse(readFileSync(new URL("../content/expeditions.schema.json", import.meta.url), "utf8"));
const collection = config.content.find((item) => item.name === "expeditions");
const names = (fields) => fields.map((field) => field.name).sort();
const required = (fields) => fields.filter((field) => field.required === true).map((field) => field.name).sort();
const blockSchema = (type) => schema.definitions.block.allOf
  .find((rule) => [].concat(rule.if.properties.type.enum || rule.if.properties.type.const).includes(type)).then;

test("media library stores originals in src/media/expeditions and writes /media/expeditions paths", () => {
  const library = config.media.find((m) => m.name === "expeditions");
  assert.equal(library.input, "src/media/expeditions");
  assert.equal(library.output, "/media/expeditions");
  assert.equal(library.rename, "safe");
  assert.ok(!library.extensions.includes("heic"), "sharp in CI can't read HEIC");
  assert.ok(existsSync(library.input));
});

test("the CMS folders stay in Git when the admin deletes every entry or photo", () => {
  // Git drops empty folders; a .gitkeep keeps them (the CMS ignores it: wrong extension).
  for (const dir of ["src/media/expeditions", "content/expeditions"]) {
    assert.ok(existsSync(`${dir}/.gitkeep`), `${dir}/.gitkeep missing`);
  }
});

test("expeditions collection points at content/expeditions and names files by the slug field", () => {
  assert.equal(collection.type, "collection");
  assert.equal(collection.path, "content/expeditions");
  // {slug} is Pages CMS's alias for the primary field (the title); the slug field is {fields.slug}.
  assert.equal(collection.filename, "{fields.slug}.json");
});

test("collection fields match the schema's properties", () => {
  assert.deepEqual(names(collection.fields), Object.keys(schema.properties).sort());
});

test("fields the schema requires are required in the CMS", () => {
  // published is a boolean the CMS always writes; blocks is enforced by list.min.
  const expected = schema.required.filter((key) => !["published", "blocks"].includes(key)).sort();
  assert.deepEqual(required(collection.fields), expected);
  const published = collection.fields.find((f) => f.name === "published");
  assert.equal(published.type, "boolean");
  assert.equal(published.default, false);
});

test("slug pattern is the schema's", () => {
  const slug = collection.fields.find((f) => f.name === "slug");
  assert.equal(slug.pattern.regex, schema.properties.slug.pattern);
});

test("blocks are a list of at least one, keyed by type", () => {
  const blocks = collection.fields.find((f) => f.name === "blocks");
  assert.equal(blocks.type, "block");
  assert.equal(blocks.blockKey, "type");
  assert.equal(blocks.list.min, 1);
  assert.deepEqual(blocks.blocks.map((b) => b.name).sort(), schema.definitions.block.properties.type.enum.slice().sort());
});

test("each block type offers exactly the schema's fields, with photos and alt text required", () => {
  const blocks = collection.fields.find((f) => f.name === "blocks").blocks;
  for (const block of blocks) {
    const rule = blockSchema(block.name);
    const allowed = Object.keys(rule.properties).filter((key) => key !== "type").sort();
    assert.deepEqual(names(block.fields), allowed, block.name);
    if (["full", "image-left", "image-right"].includes(block.name)) {
      assert.deepEqual(required(block.fields), ["alt", "image"], block.name);
    }
    if (block.name === "pair") {
      const images = block.fields.find((f) => f.name === "images");
      assert.equal(images.type, "object");
      assert.deepEqual([images.list.min, images.list.max], [2, 2]);
      assert.deepEqual(required(images.fields), ["alt", "image"]);
    }
    const height = block.fields.find((f) => f.name === "height");
    if (height) assert.deepEqual(height.options.values.slice().sort(), schema.definitions.height.enum.slice().sort(), block.name);
  }
});

test("an entry shaped the way the CMS saves it passes the build's validation", () => {
  // Pages CMS writes configured keys only, drops empty values, stores dates as yyyy-MM-dd.
  const entry = {
    title: "Test trip", slug: "test-trip", location: "Chamonix, French Alps",
    start_date: "2026-11-02", lat: 45.92, lon: 6.87, published: false,
    blocks: [
      { type: "full", image: "/media/expeditions/img-1.jpg", alt: "Ridge at dawn", height: "full", title: "Dawn" },
      { type: "image-left", image: "/media/expeditions/img-2.jpg", alt: "Hut", height: "tall", date: "2026-11-02" },
      { type: "image-right", image: "/media/expeditions/img-3.jpg", alt: "Path", height: "tall" },
      { type: "pair", images: [{ image: "/media/expeditions/a.jpg", alt: "A" }, { image: "/media/expeditions/b.jpg", alt: "B" }], height: "mid" },
      { type: "text", caption: "Notes from the day." },
    ],
  };
  const dir = mkdtempSync(join(tmpdir(), "cms-"));
  writeFileSync(join(dir, "test-trip.json"), JSON.stringify(entry));
  assert.doesNotThrow(() => loadExpeditions(dir));
});

test("What's new file entry edits every key of whatsnew.json", () => {
  const file = config.content.find((item) => item.name === "whatsnew");
  assert.equal(file.type, "file");
  assert.equal(file.path, "src/_data/whatsnew.json");
  const data = JSON.parse(readFileSync(new URL("../src/_data/whatsnew.json", import.meta.url), "utf8"));
  assert.deepEqual(names(file.fields), Object.keys(data).sort());
  const image = file.fields.find((f) => f.name === "image");
  const library = config.media.find((m) => m.name === image.options.media);
  assert.ok(data.image.startsWith(`${library.output}/`), "product image not in its media library");
});

test("Rotunda file entry edits exactly three rooms, every key, photos from a media library", () => {
  const file = config.content.find((item) => item.name === "rotunda");
  assert.equal(file.type, "file");
  assert.equal(file.path, "src/_data/rotunda.json");
  const data = JSON.parse(readFileSync(new URL("../src/_data/rotunda.json", import.meta.url), "utf8"));
  assert.deepEqual(Object.keys(data), ["rooms"]);
  const rooms = file.fields.find((f) => f.name === "rooms");
  // The ring is built for three rooms (72° apart, a 144° turn).
  assert.deepEqual(rooms.list, { min: 3, max: 3 });
  assert.equal(data.rooms.length, 3);
  const outputs = config.media.map((m) => `${m.output}/`);
  for (const room of data.rooms) {
    assert.deepEqual(Object.keys(room).sort(), names(rooms.fields));
    assert.ok(outputs.some((o) => room.img.startsWith(o)), `${room.img} is not in a media library`);
  }
  const img = rooms.fields.find((f) => f.name === "img");
  assert.ok(config.media.some((m) => m.name === img.options.media), "photo field points at an unknown library");
});
