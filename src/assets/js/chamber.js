// One expedition's page (Design System: "Chamber windows"). Arriving through a
// window on the index (chambers.js), the photo starts exactly where the zoomed
// window left it and settles back to its place, and the notes rise in after.
// "All expeditions" plays it the other way before going back. Transform and
// opacity only; nothing happens without the hand-off or with reduced motion.

const STORE = "seamount:chamber";

/**
 * Scale and offset that make the hero photo look like the zoomed window: same
 * size on screen, centred in the view.
 * @param {{w:number, h:number}} zoomed the window's size at the end of the zoom
 * @param {{left:number, top:number, width:number, height:number}} hero the hero's rect
 * @param {{width:number, height:number}} photo the photo's natural size
 * @param {{width:number, height:number}} view the viewport
 */
export function startFrom(zoomed, hero, photo, view) {
  const cover = (w, h) => Math.max(w / photo.width, h / photo.height);
  const scale = cover(zoomed.w, zoomed.h) / cover(hero.width, hero.height);
  const x = view.width / 2 - (hero.left + hero.width / 2);
  const y = view.height / 2 - (hero.top + hero.height / 2);
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

function init() {
  const page = document.querySelector(".chamber-page");
  const hero = page && page.querySelector(".ch-hero");
  if (!hero) return;
  const img = hero.querySelector("img");
  const veil = hero.querySelector(".ch-veil");
  const rest = [document.querySelector("body > header"), page.querySelector(".ch-body"), document.querySelector("body > footer")].filter(Boolean);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const photoSize = () => ({
    width: img.naturalWidth || Number(img.getAttribute("width")) || 4,
    height: img.naturalHeight || Number(img.getAttribute("height")) || 3,
  });
  const view = () => ({ width: document.documentElement.clientWidth, height: innerHeight });

  let entry = null;
  try { entry = JSON.parse(sessionStorage.getItem(STORE)); sessionStorage.removeItem(STORE); } catch { entry = null; }
  const arrived = entry && entry.slug === page.dataset.slug && Date.now() - entry.at < 5000 && !reduce.matches;

  if (arrived) {
    const start = startFrom(entry, hero.getBoundingClientRect(), photoSize(), view());
    // Hold the first frame until the photo can paint, for at most a second.
    img.style.transform = start;
    veil.style.opacity = "0";
    rest.forEach((el) => { el.style.opacity = "0"; });
    const ready = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
    Promise.race([ready, new Promise((ok) => setTimeout(ok, 1000))]).then(() => {
      img.style.transform = "";
      veil.style.opacity = "";
      img.animate([{ transform: start }, { transform: "none" }], { duration: 1500, easing: "cubic-bezier(.2,.7,.2,1)" });
      veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: "ease-out" });
      rest.forEach((el) => {
        el.style.opacity = "";
        el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
          { duration: 900, delay: 450, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
      });
    });
  }

  // "All expeditions": the notes fade, the photo grows back into the window's
  // size, then the index opens inside that window and pulls back (chambers.js).
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-chamber-back]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reduce.matches) return;
    event.preventDefault();
    try { sessionStorage.setItem(`${STORE}:back`, JSON.stringify({ slug: page.dataset.slug, at: Date.now() })); } catch { /* plain navigation */ }
    const go = () => { location.href = link.href; };
    const steps = rest.concat(veil).map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease-in", fill: "forwards" }).finished);
    if (scrollY < 60) {
      const size = entry || { w: innerWidth * 1.06, h: innerHeight * 1.06 };
      const end = startFrom(size, hero.getBoundingClientRect(), photoSize(), view());
      steps.push(img.animate([{ transform: "none" }, { transform: end }], { duration: 650, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" }).finished);
    } else {
      steps.push(hero.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease-in", fill: "forwards" }).finished);
    }
    Promise.all(steps).then(go, go);
  });

  // Coming back here with the browser's forward/back button restores the faded
  // page from the cache: show it again.
  addEventListener("pageshow", (event) => {
    if (event.persisted) document.getAnimations().forEach((a) => { if (a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest(".chamber-page, body > header, body > footer")) a.cancel(); });
  });
}

if (typeof document !== "undefined") init();
