// One expedition's page (Design System: "Chamber windows"). Arriving through a
// window on the index (chambers.js), the page opens on the same full-screen
// photo the window grew into, which settles into the hero while the notes rise
// in. "All expeditions" plays it the other way: the hero grows back to full
// screen before the index takes over. The photo is a full-size layer only ever
// shown smaller than itself (through.js); nothing happens with reduced motion.

import { STORE, BACK, EASE, SETTLE, crop, clip, FULL, viewport, plainImage, layer, atMost, uncover, take, leave } from "./through.js";

function init() {
  const page = document.querySelector(".chamber-page");
  const hero = page && page.querySelector(".ch-hero");
  if (!hero) { uncover(); return; }
  const img = hero.querySelector("img");
  const veil = hero.querySelector(".ch-veil");
  const rest = [document.querySelector("body > header"), page.querySelector(".ch-body"), document.querySelector("body > footer")].filter(Boolean);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const photo = () => ({
    width: Number(img.getAttribute("width")) || img.naturalWidth || 4,
    height: Number(img.getAttribute("height")) || img.naturalHeight || 3,
  });
  let lay = null;

  const entry = take(STORE);
  if (entry && entry.src && entry.slug === page.dataset.slug && !reduce.matches) {
    // The layer goes under the veil and the notes, so they can come in over it.
    const view = viewport();
    lay = layer({ hi: plainImage(entry.src), under: true, photo: photo(), view });
    hero.prepend(lay.el);
    img.style.visibility = "hidden";
    const box = hero.getBoundingClientRect();
    const settle = { duration: 1300, easing: SETTLE, fill: "both" };
    const steps = [
      lay.el.animate([{ clipPath: FULL }, { clipPath: clip(box, view) }], settle),
      lay.pic.animate([{ transform: "none" }, { transform: crop(box, view, photo()) }], settle),
      veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000, delay: 150, easing: "ease-out", fill: "both" }),
      ...rest.map((el) => el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
        { duration: 900, delay: 420, easing: SETTLE, fill: "both" })),
    ];
    uncover();
    // Hand over to the page's own hero once it can paint (it is the same rendition, so usually at once).
    const done = () => {
      img.style.visibility = "";
      if (lay) { lay.el.remove(); lay = null; }
      steps.forEach((a) => a.cancel());
    };
    Promise.all([...steps.map((a) => a.finished), atMost(img.decode ? img.decode().catch(() => {}) : Promise.resolve(), 1500)]).then(done, done);
  } else {
    uncover();
  }

  // "All expeditions": the notes fade and the hero's photo opens back out to
  // full screen, then the index takes over and shrinks it into its window.
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-chamber-back]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reduce.matches || lay) return;
    event.preventDefault();
    const src = img.currentSrc || img.src;
    const view = viewport();
    lay = layer({ hi: plainImage(src), photo: photo(), view });
    document.body.append(lay.el);
    const box = hero.getBoundingClientRect();
    const steps = rest.concat(veil).map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-in", fill: "forwards" }).finished);
    if (box.bottom > 80) {
      // The hero is on screen: grow it from where it is.
      const grow = { duration: 800, easing: EASE, fill: "forwards" };
      steps.push(lay.el.animate([{ clipPath: clip(box, view) }, { clipPath: FULL }], grow).finished);
      steps.push(lay.pic.animate([{ transform: crop(box, view, photo()) }, { transform: "none" }], grow).finished);
    } else {
      // Scrolled away: the photo comes up over the page instead.
      steps.push(lay.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: "ease-in-out", fill: "forwards" }).finished);
    }
    const go = () => {
      leave(BACK, { slug: page.dataset.slug, src });
      location.href = link.href;
    };
    Promise.all([...steps, atMost(lay.ready, 600)]).then(go, go);
  });

  // Coming back here with the browser's forward/back button restores the page
  // as it was left: clear the layer and show the page again.
  addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    if (lay) { lay.el.remove(); lay = null; }
    img.style.visibility = "";
    document.getAnimations().forEach((a) => {
      const target = a.effect && a.effect.target;
      if (target && target.closest && target.closest(".chamber-page, body > header, body > footer")) a.cancel();
    });
  });
}

if (typeof document !== "undefined") init();
