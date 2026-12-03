// Rotunda (#what): eased wheel scrolling with a soft landing on each photo.
// The turn itself is CSS scroll-driven; this only shapes how the page scrolls.
// - A mouse wheel moves in steps. Each step sets a target and the page glides to
//   it, so the turn, focus and light glide instead of jumping.
// - Soft landing: when scrolling stops within a third of the way from a photo,
//   the page eases onto it. Stopping mid-turn, or outside the ring, is left alone.
// Touch, trackpad momentum, keys and the scrollbar stay native (they only get the
// soft landing once they end). Off with reduced motion, or without scroll-driven
// animations (the section is then a plain list).

const section = document.querySelector(".rotunda");
const supported = window.CSS && CSS.supports("animation-timeline: view()");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

if (section && supported && !reduce.matches) {
  const rooms = section.querySelectorAll(".room").length;
  let target = null;
  let raf = 0;
  let ease = 0.1;
  let idle = 0;

  // The page has `scroll-behavior: smooth`; every step here must be instant.
  const jump = (y) => window.scrollTo({ top: y, behavior: "instant" });

  const glide = () => {
    const d = target - window.scrollY;
    if (Math.abs(d) < 1) {
      jump(target);
      target = null;
      raf = 0;
      return;
    }
    // At least a pixel per frame: scroll positions round to whole pixels.
    const move = d * ease;
    jump(window.scrollY + (Math.abs(move) < 1 ? Math.sign(d) : move));
    raf = requestAnimationFrame(glide);
  };

  const go = (y, e) => {
    target = Math.round(y);
    ease = e;
    if (!raf) raf = requestAnimationFrame(glide);
  };

  // Scroll positions where each photo faces you: the turn runs over the
  // section's "contain" range, from its top at the top of the view to its
  // bottom at the bottom.
  const landing = (y) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const step = (section.offsetHeight - window.innerHeight) / (rooms - 1);
    if (step <= 0 || y < top || y > top + step * (rooms - 1)) return null;
    const stop = top + Math.round((y - top) / step) * step;
    return Math.abs(stop - y) < step / 3 ? stop : null;
  };

  const settle = () => {
    const from = target ?? window.scrollY;
    const stop = landing(from);
    // Already gliding: keep its pace and aim at the photo. At rest: ease on gently.
    if (stop !== null && Math.abs(Math.round(stop) - from) > 1) go(stop, raf ? ease : 0.05);
  };

  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    go(Math.max(0, Math.min(max, (target ?? window.scrollY) + e.deltaY * unit)), 0.1);
    clearTimeout(idle);
    idle = setTimeout(settle, 180);
  }, { passive: false });

  window.addEventListener("scrollend", () => { if (!raf) settle(); });

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    target = null;
    clearTimeout(idle);
  };
  window.addEventListener("keydown", stop);
  // A link, the Join pop-up or the browser may scroll the page: let it.
  window.addEventListener("hashchange", stop);
}
