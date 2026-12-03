// Build stamp added to CSS and JS URLs (?v=...) so browsers fetch new files
// after each deploy instead of reusing a cached copy next to new HTML.
// GitHub Pages lets browsers cache assets for 10 minutes; without this, a
// visitor right after a deploy can get new pages with old styles.
const sha = process.env.GITHUB_SHA;

export default {
  version: sha ? sha.slice(0, 8) : Date.now().toString(36),
};
