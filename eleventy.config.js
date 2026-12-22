import { mkdir } from "node:fs/promises";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import sharp from "sharp";
import { absoluteUrl } from "./lib/urls.js";
import { formatDate, formatDateRange, formatMonthYear, formatCoords, pad, spell } from "./lib/format.js";
import { firstImage, coverPhoto, photos } from "./lib/expeditions.js";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("absoluteUrl", absoluteUrl);
  eleventyConfig.addFilter("formatDate", formatDate);
  eleventyConfig.addFilter("formatDateRange", formatDateRange);
  eleventyConfig.addFilter("formatMonthYear", formatMonthYear);
  eleventyConfig.addFilter("formatCoords", formatCoords);
  eleventyConfig.addFilter("firstImage", firstImage);
  eleventyConfig.addFilter("coverPhoto", coverPhoto);
  eleventyConfig.addFilter("photos", photos);
  eleventyConfig.addFilter("pad", pad);
  eleventyConfig.addFilter("spell", spell);

  // Expedition files live outside src/ (Pages CMS edits content/); rebuild on change.
  eleventyConfig.addWatchTarget("content/");
  // Brand colours live in docs/brand/palette.json (src/_data/brand.js reads it).
  eleventyConfig.addWatchTarget("docs/brand/");

  // Social preview image: 1200 × 630 crop of the hero, metadata stripped.
  eleventyConfig.on("eleventy.before", async ({ directories }) => {
    const dir = `${directories.output}assets`;
    await mkdir(dir, { recursive: true });
    await sharp("src/assets/img/hero.jpg")
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(`${dir}/og.jpg`);
  });

  // Rewrites every root-relative URL ("/expeditions/") to sit under pathPrefix.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Turns every <img> into a responsive <picture> (AVIF, WebP, JPEG) at build time.
  // Root-relative src values ("/media/expeditions/x.jpg") resolve against src/.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp", "jpeg"],
    widths: [800, 1600, 2400],
    urlPath: "/img/",
    outputDir: "_site/img/",
    sharpJpegOptions: { quality: 85, mozjpeg: true },
    sharpWebpOptions: { quality: 82 },
    sharpAvifOptions: { quality: 60 },
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async" },
    },
  });

  // Only CSS and JS are copied as-is. Originals in src/media/ and src/assets/img/
  // are never copied: only the resized output in /img/ is published.
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
    includes: "_includes",
    data: "_data",
  },
  templateFormats: ["njk", "md"],
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
  pathPrefix: "/fieldtesters/",
};
