// Expeditions index (Design System: "Chamber windows"). Each window is a plain
// link to its expedition's page. With JavaScript, choosing one opens the window
// up: its photo grows out of the glass to fill the screen while the room falls
// away behind it, then the expedition's page takes over from that same photo
// (chamber.js). Coming back plays it in reverse. The photo is a full-size layer
// that is only ever shown smaller than itself (through.js), so it stays sharp.
// Reduced motion gets plain links.

import { STORE, BACK, EASE, crop, clip, FULL, viewport, plainImage, layer, atMost, uncover, take, leave } from "./through.js";

const DURATION = 1050;

/**
 * The full-size version of a window's photo: the same sources, sized for the
 * whole screen, so the browser picks the rendition the expedition page's hero
 * will ask for too (and finds it cached).
 */
function fullSize(win) {
  const picture = document.createElement("picture");
  for (const s of win.querySelectorAll(".pane source")) {
    const source = document.createElement("source");
    source.type = s.type;
    source.sizes = "100vw";
    source.srcset = s.srcset;
    picture.append(source);
  }
  const thumb = win.querySelector(".pane img");
  const img = document.createElement("img");
  img.loading = "eager";
  img.decoding = "async";
  img.alt = "";
  img.sizes = "100vw";
  if (thumb.srcset) img.srcset = thumb.srcset;
  img.src = thumb.src;
  picture.append(img);
  return picture;
}

function init() {
  const main = document.querySelector(".chambers-page");
  if (!main) { uncover(); return; }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let dive = null; // the running or finished opening, so it can be played back

  // Old links (/expeditions/#vallandry-2026-09) open that expedition's own page.
  const fromHash = decodeURIComponent(location.hash.slice(1));
  const linked = fromHash && document.querySelector(`.win[data-slug="${CSS.escape(fromHash)}"]`);
  if (linked) { location.replace(linked.href); return; }

  // Start loading a window's full-size photo as soon as it is likely to be chosen.
  const ready = new WeakMap();
  const prepare = (win) => {
    if (!ready.has(win)) ready.set(win, fullSize(win));
    return ready.get(win);
  };
  for (const type of ["pointerenter", "focusin", "touchstart"]) {
    main.addEventListener(type, (event) => {
      const win = event.target.closest && event.target.closest(".win");
      if (win && !reduce.matches) prepare(win);
    }, { passive: true, capture: true });
  }

  /**
   * Build the opening of one window, paused at its start: the layer exactly
   * over the pane, the page as it is.
   * @param {Element} win
   * @param {string} [src] a full-size photo already in the cache (coming back)
   */
  function build(win, src) {
    const pane = win.querySelector(".pane");
    const thumb = pane.querySelector("img");
    const view = viewport();
    const paneBox = pane.getBoundingClientRect();
    const photo = { width: Number(thumb.getAttribute("width")) || thumb.naturalWidth || 4, height: Number(thumb.getAttribute("height")) || thumb.naturalHeight || 3 };
    const lay = src ? layer({ hi: plainImage(src), photo, view }) : layer({ hi: prepare(win), lo: thumb.currentSrc || thumb.src, photo, view });
    document.body.append(lay.el);

    const radius = parseFloat(getComputedStyle(pane).borderTopLeftRadius) || 0;
    const box = main.getBoundingClientRect();
    main.style.transformOrigin = `${paneBox.left + paneBox.width / 2 - box.left}px ${paneBox.top + paneBox.height / 2 - box.top}px`;
    const dimFrom = Number(getComputedStyle(pane.querySelector(".dim")).opacity);
    const timing = { duration: DURATION, easing: EASE, fill: "both" };
    const fade = { duration: DURATION * 0.5, easing: "cubic-bezier(.4,0,.6,1)", fill: "both" };
    const edges = [document.querySelector("body > header"), document.querySelector("body > footer")].filter(Boolean);

    const list = [
      lay.el.animate([{ clipPath: clip(paneBox, view, radius) }, { clipPath: FULL }], timing),
      lay.pic.animate([{ transform: crop(thumb.getBoundingClientRect(), view, photo) }, { transform: "none" }], timing),
      lay.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, easing: "linear", fill: "both" }),
      lay.dim.animate([{ opacity: dimFrom }, { opacity: 0 }], { duration: DURATION * 0.6, easing: "ease-out", fill: "both" }),
      // The room falls away: a little closer and gone. Opacity and transform only.
      main.animate([{ transform: "none", opacity: 1 }, { transform: "scale(1.12)", opacity: 0 }],
        { duration: DURATION * 0.8, easing: "cubic-bezier(.5,0,.75,0)", fill: "both" }),
      ...edges.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], fade)),
    ];
    list.forEach((a) => a.pause());
    return { list, lay, win };
  }

  function reset() {
    if (!dive) return;
    dive.list.forEach((a) => a.cancel());
    dive.lay.el.remove();
    main.style.transformOrigin = "";
    dive = null;
  }

  /** Play the opening backwards: the photo shrinks into its window, the room comes back. */
  function pullBack() {
    if (!dive) return;
    const current = dive;
    current.list.forEach((a) => { a.finish(); a.reverse(); });
    Promise.all(current.list.map((a) => a.finished)).then(() => { if (dive === current) reset(); }, () => {});
  }

  document.addEventListener("click", (event) => {
    const win = event.target.closest(".win");
    if (!win || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reduce.matches) return;
    const rect = win.querySelector(".pane").getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    event.preventDefault();
    if (dive) return;
    dive = build(win);
    const { lay } = dive;
    dive.list.forEach((a) => a.play());
    // Leave once the photo fills the screen and the full-size one can paint
    // (it is what the next page shows first), waiting at most a little longer.
    dive.list[0].finished.then(() => atMost(lay.ready, 900)).then(() => {
      leave(STORE, { slug: win.dataset.slug, src: lay.img.currentSrc || lay.img.src });
      location.href = win.href;
    }, () => {});
  });

  // Back from an expedition with the browser's back button: the page comes back
  // as it was left, opened into the window, so pull back out.
  addEventListener("pageshow", (event) => { if (event.persisted) pullBack(); });

  // Back from an expedition with its "All expeditions" link (chamber.js): the
  // photo still fills the screen; shrink it back into its window.
  const back = take(BACK);
  const from = back && back.src && !reduce.matches && document.querySelector(`.win[data-slug="${CSS.escape(back.slug)}"]`);
  if (from) {
    const rect = from.querySelector(".pane").getBoundingClientRect();
    scrollTo({ top: Math.max(0, scrollY + rect.top - (innerHeight - rect.height) / 2), behavior: "instant" });
    dive = build(from, back.src);
    dive.list.forEach((a) => a.finish());
  }
  uncover();
  if (from) requestAnimationFrame(() => pullBack());
}

if (typeof document !== "undefined") init();
