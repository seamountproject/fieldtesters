import { loadExpeditions } from "../../lib/expeditions.js";

// Published expeditions, newest first, plus the year nav. Throws (failing the
// build) if any file in content/expeditions/ is invalid.
export default function () {
  return loadExpeditions("content/expeditions");
}
