// One-off migration helper (PRD task T3): pulls the base64-embedded images out
// of the legacy HTML pages into real files.
// Usage: node scripts/extract-base64.mjs <html file> <out dir> <name>...
// Images are written in document order, one name per data URI.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const [html, outDir, ...names] = process.argv.slice(2);
if (!html || !outDir || names.length === 0) {
  console.error("Usage: node scripts/extract-base64.mjs <html> <outdir> <name>...");
  process.exit(1);
}

const source = readFileSync(html, "utf8");
const pattern = /data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)/g;
const matches = [...source.matchAll(pattern)];
if (matches.length !== names.length) {
  console.error(`Found ${matches.length} embedded images in ${html}, but ${names.length} names were given.`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
matches.forEach((match, i) => {
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const file = join(outDir, `${names[i]}.${ext}`);
  const bytes = Buffer.from(match[2], "base64");
  writeFileSync(file, bytes);
  console.log(`${file}  ${bytes.length} bytes`);
});
