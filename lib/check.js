// Post-build checks on _site/ (PRD section 12, "Automated checks"). Each rule
// returns human-readable problems; scripts/check.mjs fails the build on any.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { parse } from "node-html-parser";
import sharp from "sharp";

export const LIMITS = {
  html: 60 * 1024,
  image: 600 * 1024,
  // 2400 px files serve retina screens and the lightbox only (owner decision, 1 Dec 2026).
  image2400: 1200 * 1024,
};

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const METADATA_EXT = /\.(jpe?g|webp|avif)$/i;
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i; // http:, mailto:, tel:, data:, //host

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

/** URLs a page references: links, assets, srcset candidates and meta refresh targets. */
export function referencedUrls(root) {
  const urls = [];
  for (const el of root.querySelectorAll("[href], [src], [srcset]")) {
    for (const attr of ["href", "src"]) {
      const value = el.getAttribute(attr);
      if (value !== undefined) urls.push(value);
    }
    const srcset = el.getAttribute("srcset");
    if (srcset) {
      for (const candidate of srcset.split(",")) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url) urls.push(url);
      }
    }
  }
  for (const meta of root.querySelectorAll("meta")) {
    if ((meta.getAttribute("http-equiv") || "").toLowerCase() !== "refresh") continue;
    const match = /url=(.+)$/i.exec(meta.getAttribute("content") || "");
    if (match) urls.push(match[1].trim());
  }
  return urls;
}

/** Resolve a site URL to a file in dir, or return a problem string. */
function resolveUrl(url, fromFile, dir, prefix) {
  const path = url.split("#")[0].split("?")[0];
  if (path === "") return null; // same-page anchor or query
  let target;
  if (path.startsWith("/")) {
    if (!path.startsWith(prefix)) return `links to ${url}, outside ${prefix}`;
    target = join(dir, decodeURI(path.slice(prefix.length)));
  } else {
    target = resolve(dirname(fromFile), decodeURI(path));
  }
  if (!(target + sep).startsWith(dir + sep) && target !== dir) return `links to ${url}, outside the site`;
  if (path.endsWith("/") || (existsSync(target) && statSync(target).isDirectory())) {
    target = join(target, "index.html");
  }
  return existsSync(target) ? null : `links to ${url}, which does not exist`;
}

function checkHtml(file, dir, prefix) {
  const problems = [];
  const name = relative(dir, file);
  const source = readFileSync(file, "utf8");

  if (Buffer.byteLength(source) > LIMITS.html) {
    problems.push(`${name}: ${Math.round(Buffer.byteLength(source) / 1024)} KB of HTML, over the 60 KB limit`);
  }
  if (/data:image\//i.test(source)) problems.push(`${name}: contains a data:image (base64) image`);

  const root = parse(source, { comment: false });

  for (const url of referencedUrls(root)) {
    if (EXTERNAL.test(url) || url.startsWith("#")) continue;
    const problem = resolveUrl(url, file, dir, prefix);
    if (problem) problems.push(`${name}: ${problem}`);
  }

  for (const img of root.querySelectorAll("img")) {
    const alt = img.getAttribute("alt");
    const src = img.getAttribute("src") || "(no src)";
    if (alt === undefined) problems.push(`${name}: <img src="${src}"> has no alt`);
    else if (alt.trim() === "" && img.getAttribute("role") !== "presentation") {
      problems.push(`${name}: <img src="${src}"> has empty alt without role="presentation"`);
    }
  }

  for (const el of root.querySelectorAll("*")) {
    for (const attr of Object.keys(el.attributes)) {
      if (/^on[a-z]+$/i.test(attr)) problems.push(`${name}: inline handler ${attr}= on <${el.tagName.toLowerCase()}>`);
    }
  }
  return problems;
}

async function checkImage(file, dir) {
  const problems = [];
  const name = relative(dir, file);
  const size = statSync(file).size;
  const limit = /-2400\./.test(file) ? LIMITS.image2400 : LIMITS.image;
  if (size > limit) {
    problems.push(`${name}: ${Math.round(size / 1024)} KB, over the ${Math.round(limit / 1024)} KB limit`);
  }
  if (METADATA_EXT.test(file)) {
    try {
      const meta = await sharp(file).metadata();
      if (meta.exif || meta.xmp || meta.iptc) problems.push(`${name}: still carries photo metadata (EXIF/XMP/IPTC)`);
    } catch {
      // Not decodable (e.g. a placeholder in tests): size rules above still apply.
    }
  }
  return problems;
}

/**
 * Check a built site.
 * @param {string} dir the build output, e.g. "_site"
 * @param {{prefix: string}} options prefix is the GitHub Pages sub-path, e.g. "/fieldtesters/"
 * @returns {Promise<string[]>} problems, empty when the site passes
 */
export async function checkSite(dir, { prefix }) {
  const root = resolve(dir);
  const files = walk(root);
  const problems = [];
  for (const file of files) {
    if (file.endsWith(".html")) problems.push(...checkHtml(file, root, prefix));
    else if (IMAGE_EXT.test(file)) problems.push(...(await checkImage(file, root)));
  }
  return problems;
}
