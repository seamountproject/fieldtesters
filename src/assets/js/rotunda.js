// Rotunda (#what): turn the ring sideways.
// The turn itself is CSS: a sideways scroller (.ro-track) with one snap stop per
// room drives it, so touch swipes and trackpads work natively, and vertical
// scrolling passes over the stage to the page. This script adds:
// - previous / next buttons (also the arrow keys while one has focus),
// - dragging with a mouse, landing on the nearest room in the drag's direction.
// Off with reduced motion, or without scroll-driven animations (the section is
// then a plain list and the controls are hidden).

const section = document.querySelector(".rotunda");
const track = section && section.querySelector(".ro-track");
const supported = window.CSS && CSS.supports("animation-timeline: scroll()");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

if (track && supported && !reduce.matches) {
  const buttons = [...section.querySelectorAll("[data-turn]")];
  const last = track.children.length - 1;
  const width = () => track.clientWidth || 1;
  const current = () => Math.round(track.scrollLeft / width());
  const clamp = (i) => Math.max(0, Math.min(last, i));

  const turnTo = (i) => track.scrollTo({ left: clamp(i) * width(), behavior: "smooth" });

  // Buttons stay focusable at the ends (aria-disabled), so focus is never lost.
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    for (const b of buttons) {
      const dir = Number(b.dataset.turn);
      const end = dir < 0 ? track.scrollLeft < 2 : track.scrollLeft > max - 2;
      b.setAttribute("aria-disabled", String(end));
    }
  };
  let ticking = false;
  track.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  addEventListener("resize", update);
  update();

  for (const b of buttons) {
    b.addEventListener("click", () => turnTo(current() + Number(b.dataset.turn)));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      turnTo(current() + (e.key === "ArrowRight" ? 1 : -1));
    });
  }

  // Mouse drag. Snapping is off while dragging (it would fight the pointer); on
  // release the ring eases onto a room: the next one if dragged far enough.
  let drag = null;
  let glide = 0;
  const easeTo = (i) => {
    const from = track.scrollLeft;
    const to = clamp(i) * width();
    const t0 = performance.now();
    const ms = 420;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      track.scrollLeft = from + (to - from) * (1 - (1 - t) ** 3);
      if (t < 1) glide = requestAnimationFrame(step);
      else track.classList.remove("is-dragging");
    };
    glide = requestAnimationFrame(step);
  };

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(glide);
    drag = { x: e.clientX, left: track.scrollLeft, from: current(), moved: false };
    track.classList.add("is-dragging");
    track.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  track.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 3) drag.moved = true;
    track.scrollLeft = drag.left - dx;
  });
  const release = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const far = Math.abs(dx) > Math.min(80, width() * 0.08);
    const target = far ? drag.from - Math.sign(dx) : Math.round(track.scrollLeft / width());
    drag = null;
    easeTo(target);
  };
  track.addEventListener("pointerup", release);
  track.addEventListener("pointercancel", release);
}
