// Expeditions index (Design System: "Chamber windows"). Each window is a plain
// link to its expedition's page. With JavaScript, choosing one zooms the whole
// page into that window until the glass fills the screen, then opens the page,
// which settles the same photo into place (chamber.js). Coming back plays it
// in reverse. Transform and opacity only; reduced motion gets plain links.

export const STORE = "seamount:chamber";

/**
 * The transform that scales the page around a window until it covers the view.
 * @param {{left:number, top:number, width:number, height:number}} pane the window's rect
 * @param {{width:number, height:number}} view the viewport
 * @param {number} margin extra scale, so the frame's edges end up off screen
 * @returns {{scale:number, x:number, y:number, cx:number, cy:number}}
 */
export function zoomInto(pane, view, margin = 1.06) {
  const cx = pane.left + pane.width / 2;
  const cy = pane.top + pane.height / 2;
  const scale = Math.max(view.width / pane.width, view.height / pane.height) * margin;
  return { scale, x: view.width / 2 - cx, y: view.height / 2 - cy, cx, cy };
}

const DURATION = 1100;

function init() {
  const main = document.querySelector(".chambers-page");
  if (!main) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let dive = null; // the running or finished zoom, so it can be played back

  // Old links (/expeditions/#vallandry-2026-09) open that expedition's own page.
  const fromHash = decodeURIComponent(location.hash.slice(1));
  const linked = fromHash && document.querySelector(`.win[data-slug="${CSS.escape(fromHash)}"]`);
  if (linked) { location.replace(linked.href); return; }

  /** Build the zoom into one window, paused at its start. */
  function build(win) {
    const pane = win.querySelector(".pane");
    const rect = pane.getBoundingClientRect();
    const box = main.getBoundingClientRect();
    const z = zoomInto(rect, { width: innerWidth, height: innerHeight });
    main.style.transformOrigin = `${z.cx - box.left}px ${z.cy - box.top}px`;
    const ease = "cubic-bezier(.66,0,.2,1)";
    const fades = [
      document.querySelector("body > header"),
      document.querySelector("body > footer"),
      ...main.querySelectorAll("[data-fade], .win"),
    ].filter((el) => el && el !== win).concat(win.querySelector(".win-label"));
    const list = [
      main.animate([{ transform: "none" }, { transform: `translate(${z.x}px, ${z.y}px) scale(${z.scale})` }],
        { duration: DURATION, easing: ease, fill: "forwards" }),
      ...fades.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DURATION * 0.45, easing: "ease-out", fill: "forwards" })),
      ...[...pane.querySelectorAll(".dim, .glass")].map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }],
        { duration: DURATION * 0.55, delay: DURATION * 0.1, easing: "ease-in-out", fill: "forwards" })),
    ];
    list.forEach((a) => a.pause());
    return { list, win, size: { w: rect.width * z.scale, h: rect.height * z.scale } };
  }

  function reset() {
    if (!dive) return;
    dive.list.forEach((a) => a.cancel());
    main.style.transformOrigin = "";
    dive = null;
  }

  /** Play the zoom backwards: the page pulls away from the window. */
  function pullBack() {
    if (!dive) return;
    const current = dive;
    current.list.forEach((a) => { a.finish(); a.reverse(); });
    Promise.all(current.list.map((a) => a.finished)).then(() => { if (dive === current) reset(); });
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
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ slug: win.dataset.slug, w: dive.size.w, h: dive.size.h, at: Date.now() }));
    } catch { /* storage off: the next page just opens without the settle */ }
    dive.list.forEach((a) => a.play());
    dive.list[0].finished.then(() => { location.href = win.href; });
  });

  // Back from an expedition with the browser's back button: the page comes back
  // as it was left, zoomed into the window, so pull back out.
  addEventListener("pageshow", (event) => { if (event.persisted) pullBack(); });

  // Back from an expedition with its "All expeditions" link (chamber.js):
  // start inside that window and pull back out.
  let back = null;
  try { back = JSON.parse(sessionStorage.getItem(`${STORE}:back`)); sessionStorage.removeItem(`${STORE}:back`); } catch { back = null; }
  const from = back && Date.now() - back.at < 5000 && document.querySelector(`.win[data-slug="${CSS.escape(back.slug)}"]`);
  if (from && !reduce.matches) {
    const rect = from.getBoundingClientRect();
    scrollTo({ top: Math.max(0, scrollY + rect.top - (innerHeight - rect.height) / 2), behavior: "instant" });
    dive = build(from);
    pullBack();
  }
}

if (typeof document !== "undefined") init();
