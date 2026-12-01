// Full-screen photo viewer on Expeditions (PRD T12). Each photo is a
// <button class="photo-btn">; opening one shows the largest file from its
// srcset, and previous/next stay within the same expedition <section>.

/**
 * The URL of the widest candidate in a srcset ("a-800.jpeg 800w, a-2400.jpeg 2400w").
 * @param {string|null} srcset
 * @param {string} src used when srcset has no candidates
 * @returns {string}
 */
export function largestCandidate(srcset, src) {
  let best = null;
  let bestWidth = -1;
  for (const candidate of (srcset || "").split(",")) {
    const [url, descriptor] = candidate.trim().split(/\s+/);
    if (!url) continue;
    const width = /^\d+w$/.test(descriptor || "") ? parseInt(descriptor, 10) : 0;
    if (width > bestWidth) {
      best = url;
      bestWidth = width;
    }
  }
  return best || src;
}

/** Move from index by delta, stopping at the first and last photo. */
export function step(index, length, delta) {
  return Math.min(length - 1, Math.max(0, index + delta));
}

const SWIPE_MIN = 50; // px

function init(dialog) {
  const figure = dialog.querySelector(".lb-figure");
  const text = dialog.querySelector(".lb-text");
  const count = dialog.querySelector(".lb-count");
  const prev = dialog.querySelector("[data-lb-prev]");
  const next = dialog.querySelector("[data-lb-next]");

  // Created here rather than in the page so the build's image transform leaves it alone.
  const img = document.createElement("img");
  img.className = "lb-img";
  img.alt = "";
  img.decoding = "async";
  img.draggable = false;
  figure.prepend(img);

  let photos = [];
  let index = 0;
  let opener = null;

  function show(i) {
    index = i;
    const source = photos[i].querySelector("img");
    img.src = largestCandidate(source.getAttribute("srcset"), source.currentSrc || source.src);
    img.alt = source.alt;
    text.textContent = source.alt;
    count.textContent = `${i + 1} / ${photos.length}`;
    // aria-disabled, not disabled: a disabled button would drop keyboard focus.
    prev.setAttribute("aria-disabled", String(i === 0));
    next.setAttribute("aria-disabled", String(i === photos.length - 1));
  }
  const move = (delta) => show(step(index, photos.length, delta));

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".photo-btn");
    if (!button) return;
    const section = button.closest("section[id]") || document;
    photos = [...section.querySelectorAll(".photo-btn")];
    opener = button;
    dialog.classList.toggle("lb-single", photos.length < 2);
    show(photos.indexOf(button));
    dialog.showModal();
  });

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  dialog.querySelector("[data-lb-close]").addEventListener("click", () => dialog.close());

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    else if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
  });

  // Swipe: a mostly-horizontal drag over SWIPE_MIN px. The click that follows
  // a swipe is swallowed so it can't close the viewer.
  let start = null;
  let swiped = false;
  dialog.addEventListener("pointerdown", (event) => {
    swiped = false;
    start = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
  });
  dialog.addEventListener("pointerup", (event) => {
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      move(dx < 0 ? 1 : -1);
    }
  });
  dialog.addEventListener("pointercancel", () => { start = null; });

  // A tap on the dark area around the photo closes the viewer.
  dialog.addEventListener("click", (event) => {
    if (swiped) { swiped = false; return; }
    if (event.target === dialog || event.target === figure) dialog.close();
  });

  dialog.addEventListener("close", () => {
    img.removeAttribute("src");
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
  });
}

if (typeof document !== "undefined") {
  const dialog = document.getElementById("lightbox");
  if (dialog) init(dialog);
}
