// Loads, validates and orders the expedition files edited through Pages CMS.
// Any invalid file fails the build with its file name, so a bad save in the
// CMS stops the deploy instead of publishing a broken page.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";

const schemaPath = fileURLToPath(new URL("../content/expeditions.schema.json", import.meta.url));
const ajv = new Ajv({ allErrors: false });
const validate = ajv.compile(JSON.parse(readFileSync(schemaPath, "utf8")));

/** Turn ajv's first error into a sentence an admin can act on. */
function describe(error) {
  const where = error.instancePath
    ? error.instancePath
      .replace(/^\//, "")
      .replace(/(blocks|images)\/(\d+)/g, (_, list, i) => `${list === "blocks" ? "block" : "photo"} ${Number(i) + 1}`)
      .replace(/\//g, " → ")
    : "the file";
  if (error.keyword === "required") return `${where} is missing "${error.params.missingProperty}"`;
  if (error.keyword === "additionalProperties") return `${where} has an unknown field "${error.params.additionalProperty}"`;
  if (error.keyword === "minItems" && /blocks$/.test(error.instancePath)) return "needs at least one block";
  if (error.keyword === "pattern" && /\\S/.test(error.params.pattern)) return `${where} must not be empty`;
  return `${where} ${error.message}`;
}

/**
 * Read every *.json file in dir.
 * @param {string} dir
 * @returns {{ published: object[], years: {year: number, anchor: string}[], latest: object | null }}
 */
export function loadExpeditions(dir) {
  // Git drops empty folders: when the admin deletes the last entry, the folder goes too.
  if (!existsSync(dir)) return { published: [], years: [], latest: null };
  const files = readdirSync(dir).filter((name) => name.endsWith(".json")).sort();
  const all = files.map((name) => {
    const file = join(dir, name);
    let data;
    try {
      data = JSON.parse(readFileSync(file, "utf8"));
    } catch (error) {
      throw new Error(`${file}: not valid JSON (${error.message})`);
    }
    if (!validate(data)) {
      throw new Error(`${file}: ${describe(validate.errors[0])}`);
    }
    const expected = basename(name, ".json");
    if (data.slug !== expected) {
      throw new Error(`${file}: slug "${data.slug}" must match the file name "${expected}". Change the slug back, or rename the entry so the two agree.`);
    }
    if (data.end_date && data.end_date < data.start_date) {
      throw new Error(`${file}: end_date ${data.end_date} is before start_date ${data.start_date}`);
    }
    return data;
  });

  const published = all
    .filter((expedition) => expedition.published)
    .sort((a, b) => (a.start_date === b.start_date
      ? a.title.localeCompare(b.title)
      : b.start_date.localeCompare(a.start_date)));

  // Record numbers run in the order the expeditions happened: the earliest is No. 1.
  [...published].reverse().forEach((expedition, i) => { expedition.number = i + 1; });

  // Year groups for the index and its year links, newest first.
  const years = [];
  for (const expedition of published) {
    const year = Number(expedition.start_date.slice(0, 4));
    let group = years.find((entry) => entry.year === year);
    if (!group) years.push(group = { year, anchor: `year-${year}`, expeditions: [] });
    group.expeditions.push(expedition);
  }

  return { published, years, latest: published[0] ?? null };
}

/** Every photo in an expedition, in page order, as { image, alt }. */
export function photos(expedition) {
  return expedition.blocks.flatMap((block) => (block.images ? block.images : block.image ? [block] : []))
    .map(({ image, alt }) => ({ image, alt }));
}

/**
 * The photo behind an expedition's window on the index and at the top of its
 * page: the cover chosen in the CMS, or else the first photo. The cover's alt
 * text comes from the block that shows it; a cover used nowhere else is
 * described by the expedition's title.
 * @returns {{ image: string, alt: string } | null}
 */
export function coverPhoto(expedition) {
  const all = photos(expedition);
  if (expedition.cover) {
    return all.find((photo) => photo.image === expedition.cover) ?? { image: expedition.cover, alt: `A view from ${expedition.title}` };
  }
  return all[0] ?? null;
}

/**
 * The first photo shown on the Expeditions page, so that one image can load
 * eagerly with fetchpriority="high" (PRD R-6.6). Text blocks have no photo.
 * @param {object[]} expeditions published expeditions in page order
 * @returns {string | null}
 */
export function firstImage(expeditions) {
  for (const expedition of expeditions) {
    for (const block of expedition.blocks) {
      if (block.image) return block.image;
      if (block.images && block.images.length) return block.images[0].image;
    }
  }
  return null;
}
