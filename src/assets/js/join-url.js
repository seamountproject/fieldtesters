// Pure URL helpers for the join pop-up (PRD R-5.1, R-5.2). No DOM access, so
// they run unchanged under node:test.

const JOIN_KEY = "join";

/** Split a raw query string ("?a=1&b=2" or "a=1&b=2") into its "k=v" parts. */
function queryParts(search) {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  return raw === "" ? [] : raw.split("&");
}

function partKey(part) {
  const key = part.split("=")[0];
  try {
    return decodeURIComponent(key.replace(/\+/g, " "));
  } catch {
    return key;
  }
}

/**
 * Should the pop-up open on page load?
 * join=1 (shared links, /join/): only while the visitor hasn't joined yet.
 * join=open (the Join button on other pages, R-5.4): always.
 * @param {string} search location.search
 * @param {boolean} joined whether localStorage holds ft_joined
 */
export function shouldAutoOpen(search, joined) {
  const value = new URLSearchParams(search).get(JOIN_KEY);
  if (value === "open") return true;
  return !joined && value === "1";
}

/**
 * Remove every join parameter from a URL, leaving the other parameters
 * byte-for-byte as they were, and the hash in place.
 * @param {string} href a full URL
 * @returns {string}
 */
export function stripJoinParam(href) {
  const hashAt = href.indexOf("#");
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  const beforeHash = hashAt === -1 ? href : href.slice(0, hashAt);
  const queryAt = beforeHash.indexOf("?");
  if (queryAt === -1) return href;

  const path = beforeHash.slice(0, queryAt);
  const parts = queryParts(beforeHash.slice(queryAt));
  const kept = parts.filter((part) => partKey(part) !== JOIN_KEY);
  if (kept.length === parts.length) return href;
  return path + (kept.length ? `?${kept.join("&")}` : "") + hash;
}
