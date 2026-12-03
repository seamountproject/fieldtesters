// Rotunda (#what): eased wheel scrolling with a soft landing on each photo.
// The turn itself is CSS scroll-driven; this only shapes how the page scrolls.
// - A mouse wheel moves in steps. Each step sets a target and the page glides to
//   it, so the turn, focus and light glide instead of jumping.
// - Soft landing: when scrolling stops within a third of the way from a photo,
//   the page eases onto it. Stopping mid-turn, or outside the ring, is left alone.
// - Touch (phones): scrolling stays native, and when a swipe ends the page carries
//   on to the next photo in the swipe's direction once it has moved a little past
//   the photo it started on, so a light swipe is enough. A tiny nudge goes back.
// Trackpad momentum, keys and the scrollbar stay native (they get the soft landing
// once they end). Off with reduced motion, or without scroll-driven animations
// (the section is then a plain list).

const section = document.querySelector(".rotunda");
const supported = window.CSS && CSS.supports("animation-timeline: view()");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

if (section && supported && !reduce.matches) {
  const rooms = section.querySelectorAll(".room").length;
  let target = null;
  let raf = 0;
  let ease = 0.1;
  let idle = 0;
  // Touch gestures: where the swipe started, and whether a finger is down.
  let touchFrom = null;
  let touching = false;
  let stopped = 0;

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
  const ring = () => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const step = (section.offsetHeight - window.innerHeight) / (rooms - 1);
    return { top, step, end: top + step * (rooms - 1) };
  };

  const landing = (y) => {
    const { top, step, end } = ring();
    if (step <= 0 || y < top || y > end) return null;
    const stop = top + Math.round((y - top) / step) * step;
    return Math.abs(stop - y) < step / 3 ? stop : null;
  };

  // After a swipe: go on to the next photo in the swipe's direction once the page
  // is 12% of the way past a photo; closer than that, settle back on it.
  const swipeLanding = (from, y) => {
    const { top, step, end } = ring();
    if (step <= 0 || y < top || y > end) return null;
    const pos = (y - top) / step;
    const dir = Math.sign(y - from);
    let i;
    if (!dir) i = Math.round(pos);
    else {
      const base = dir > 0 ? Math.floor(pos) : Math.ceil(pos);
      i = Math.abs(pos - base) > 0.12 ? base + dir : base;
    }
    // Arriving from above or below the ring: show the first (or last) photo first.
    // (A few pixels of slack: scroll positions are whole pixels, the stops are not.)
    if (dir > 0 && from < top - 2 && pos < 0.5) i = 0;
    if (dir < 0 && from > end + 2 && pos > rooms - 1.5) i = rooms - 1;
    return top + Math.max(0, Math.min(rooms - 1, i)) * step;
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
    touchFrom = null;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    go(Math.max(0, Math.min(max, (target ?? window.scrollY) + e.deltaY * unit)), 0.1);
    clearTimeout(idle);
    idle = setTimeout(settle, 180);
  }, { passive: false });

  // Touch: a finger on the screen stops any glide; when the swipe (and its
  // momentum) has ended, land on a photo in the swipe's direction.
  window.addEventListener("touchstart", () => {
    touching = true;
    cancelAnimationFrame(raf);
    raf = 0;
    target = null;
    touchFrom = window.scrollY;
  }, { passive: true });
  window.addEventListener("touchend", () => { touching = false; }, { passive: true });

  const scrollStopped = () => {
    if (raf || touching) return;
    if (touchFrom !== null) {
      const from = touchFrom;
      touchFrom = null;
      const stop = swipeLanding(from, window.scrollY);
      if (stop !== null && Math.abs(Math.round(stop) - window.scrollY) > 1) go(stop, 0.12);
      return;
    }
    settle();
  };
  // Not every browser has scrollend yet (Safari): fall back to a pause in scrolling.
  if ("onscrollend" in window) window.addEventListener("scrollend", scrollStopped);
  else window.addEventListener("scroll", () => {
    clearTimeout(stopped);
    stopped = setTimeout(scrollStopped, 150);
  }, { passive: true });

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    target = null;
    touchFrom = null;
    clearTimeout(idle);
  };
  window.addEventListener("keydown", stop);
  // A link, the Join pop-up or the browser may scroll the page: let it.
  window.addEventListener("hashchange", stop);
}
