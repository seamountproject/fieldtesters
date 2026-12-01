import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // Rewrites every root-relative URL ("/expeditions/") to sit under pathPrefix.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Turns every <img> into a responsive <picture> (AVIF, WebP, JPEG) at build time.
  // Root-relative src values ("/media/expeditions/x.jpg") resolve against src/.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp", "jpeg"],
    widths: [800, 1600, 2400],
    urlPath: "/img/",
    outputDir: "_site/img/",
    cacheOptions: { directory: ".cache" },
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
