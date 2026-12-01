// Deletes resized photos no page uses any more. The deploy workflow restores
// _site/img from cache so unchanged photos aren't re-encoded; without this
// step, renditions of a photo the admin deleted (perhaps for privacy) would
// be restored and published again.
import { readdirSync, readFileSync, existsSync, unlinkSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parse } from "node-html-parser";
import { referencedUrls } from "./check.js";

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

/**
 * @param {string} dir the build output, e.g. "_site"
 * @param {{prefix: string}} options the GitHub Pages sub-path, e.g. "/fieldtesters/"
 * @returns {string[]} removed files, relative to dir
 */
export function pruneImages(dir, { prefix }) {
  const root = resolve(dir);
  const imgDir = join(root, "img");
  if (!existsSync(imgDir)) return [];

  const used = new Set();
  for (const file of walk(root).filter((f) => f.endsWith(".html"))) {
    for (const url of referencedUrls(parse(readFileSync(file, "utf8"), { comment: false }))) {
      const path = url.split("#")[0].split("?")[0];
      if (path.startsWith(prefix)) used.add(decodeURI(path.slice(prefix.length)));
    }
  }

  const removed = [];
  for (const file of walk(imgDir)) {
    const name = relative(root, file).split("\\").join("/");
    if (!used.has(name)) {
      unlinkSync(file);
      removed.push(name);
    }
  }
  return removed;
}
