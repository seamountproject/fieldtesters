// npm run check: fails (exit 1) if the built site breaks any rule in lib/check.js,
// or if any expedition file is invalid. Run after `npm run build`.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { checkSite } from "../lib/check.js";
import { loadExpeditions } from "../lib/expeditions.js";

const SITE = "_site";
const PREFIX = "/fieldtesters/";

if (!existsSync(SITE)) {
  console.error(`No ${SITE}/ folder: run npm run build first.`);
  process.exit(1);
}

const problems = await checkSite(SITE, { prefix: PREFIX });

try {
  loadExpeditions("content/expeditions");
} catch (error) {
  problems.push(error.message);
}

const sizeOf = (dir) => readdirSync(dir, { withFileTypes: true })
  .reduce((sum, e) => sum + (e.isDirectory() ? sizeOf(join(dir, e.name)) : statSync(join(dir, e.name)).size), 0);
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
const html = ["index.html", "expeditions/index.html", "privacy/index.html"].filter((f) => existsSync(join(SITE, f)));
console.log("Build sizes:");
for (const file of html) console.log(`  ${file.padEnd(24)} ${kb(statSync(join(SITE, file)).size)}`);
if (existsSync(join(SITE, "img"))) {
  console.log(`  ${"img/".padEnd(24)} ${(sizeOf(join(SITE, "img")) / 1024 / 1024).toFixed(1)} MB in ${readdirSync(join(SITE, "img")).length} files`);
}
console.log(`  ${"site total".padEnd(24)} ${(sizeOf(SITE) / 1024 / 1024).toFixed(1)} MB`);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}
console.log("\n✓ All checks passed.");
