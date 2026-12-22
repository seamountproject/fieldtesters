// Brand colours, read from the single source docs/brand/palette.json.
// Never write a colour value in the site: add or change it there.
import { readFileSync } from "node:fs";

const palette = JSON.parse(readFileSync(new URL("../../docs/brand/palette.json", import.meta.url), "utf8"));

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
const all = [...palette.colours, ...palette.tints].map((c) => ({ ...c, rgb: rgb(c.hex) }));

export default {
  ...palette,
  all,
  byId: Object.fromEntries(all.map((c) => [c.id, c])),
};
