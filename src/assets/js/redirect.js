// Client-side redirect for the legacy URLs and /join/ (PRD R-4.6 to R-4.8).
// GitHub Pages can't send server redirects, so each redirect page carries a
// <meta http-equiv="refresh"> fallback and this script, which keeps the
// visitor's query string and hash.

function splitUrl(url) {
  const hashAt = url.indexOf("#");
  const hash = hashAt === -1 ? "" : url.slice(hashAt);
  const rest = hashAt === -1 ? url : url.slice(0, hashAt);
  const queryAt = rest.indexOf("?");
  return {
    path: queryAt === -1 ? rest : rest.slice(0, queryAt),
    query: queryAt === -1 ? "" : rest.slice(queryAt + 1),
    hash,
  };
}

function parts(query) {
  const raw = query.startsWith("?") ? query.slice(1) : query;
  return raw === "" ? [] : raw.split("&");
}

const keyOf = (part) => part.split("=")[0];

/**
 * Build the URL to redirect to.
 * @param {string} target where the redirect page points, e.g. "/fieldtesters/?join=1"
 * @param {string} search the current location.search
 * @param {string} hash the current location.hash
 * @param {boolean} merge true: keep the target's query and append the current
 *   parameters it doesn't already have. false: the current query, when there is
 *   one, replaces the target's.
 * @returns {string}
 */
export function buildRedirect(target, search, hash, merge) {
  const t = splitUrl(target);
  const current = parts(search);
  let query;
  if (merge) {
    const own = parts(t.query);
    const ownKeys = new Set(own.map(keyOf));
    query = [...own, ...current.filter((part) => !ownKeys.has(keyOf(part)))];
  } else {
    query = current.length ? current : parts(t.query);
  }
  const finalHash = t.hash || hash || "";
  return t.path + (query.length ? `?${query.join("&")}` : "") + finalHash;
}

if (typeof document !== "undefined") {
  const { redirectTo, mergeQuery } = document.body.dataset;
  if (redirectTo) {
    location.replace(buildRedirect(redirectTo, location.search, location.hash, mergeQuery === "true"));
  }
}
