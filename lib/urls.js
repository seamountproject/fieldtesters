/**
 * Resolve a site URL against the absolute site base.
 * Root-relative URLs ("/expeditions/") are treated as relative to the base, so
 * they land under the project sub-path rather than at the domain root.
 * @param {string} url
 * @param {string} base e.g. "https://seamountproject.github.io/fieldtesters/"
 * @returns {string}
 */
export function absoluteUrl(url, base) {
  return new URL(String(url).replace(/^\//, ""), base).href;
}
