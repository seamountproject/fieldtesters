// Run after the build: removes cached renditions of photos no page uses.
import { pruneImages } from "../lib/prune.js";

const removed = pruneImages("_site", { prefix: "/fieldtesters/" });
console.log(removed.length ? `Pruned ${removed.length} unused image file(s):\n  ${removed.join("\n  ")}` : "No unused image files.");
