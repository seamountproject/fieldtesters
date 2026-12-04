// "Through the window" (Design System: "Chamber windows"): the photo layer that
// carries a window's photo between the Expeditions index (chambers.js) and an
// expedition's page (chamber.js).
//
// The layer is laid out at full screen with the full-size photo, and is only
// ever shown smaller than that: a clip-path cuts it to the window's or hero's
// shape, and a scale below 1 matches that shape's crop. So the photo stays
// sharp all the way (scaling a small thumbnail up is what made it pixelate),
// and only transform, clip-path and opacity animate.

export const STORE = "seamount:chamber";
export const BACK = `${STORE}:back`;
export const EASE = "cubic-bezier(.7,0,.16,1)";
export const SETTLE = "cubic-bezier(.22,.7,.12,1)";

const cover = (width, height, photo) => Math.max(width / photo.width, height / photo.height);

/**
 * Transform for the full-screen layer so its photo sits exactly as in `box`,
 * shown with object-fit: cover. The scale is below 1 whenever the box is
 * smaller than the view, so nothing is ever enlarged past its own pixels.
 * @param {{left:number, top:number, width:number, height:number}} box
 * @param {{width:number, height:number}} view the viewport
 * @param {{width:number, height:number}} photo the photo's natural size (any rendition: same ratio)
 */
export function crop(box, view, photo) {
  const s = cover(box.width, box.height, photo) / cover(view.width, view.height, photo);
  const x = box.left + box.width / 2 - view.width / 2;
  const y = box.top + box.height / 2 - view.height / 2;
  return `translate(${round(x)}px, ${round(y)}px) scale(${round(s, 5)})`;
}

/**
 * The clip-path that cuts the full-screen layer to `box`, with rounded corners.
 * Edges off screen are clamped to the screen.
 */
export function clip(box, view, radius = 0) {
  const top = Math.max(0, box.top);
  const left = Math.max(0, box.left);
  const right = Math.max(0, view.width - box.left - box.width);
  const bottom = Math.max(0, view.height - box.top - box.height);
  return `inset(${round(top)}px ${round(right)}px ${round(bottom)}px ${round(left)}px round ${radius}px)`;
}

export const FULL = "inset(0px 0px 0px 0px round 0px)";

function round(n, places = 2) {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}

export const viewport = () => ({ width: document.documentElement.clientWidth, height: innerHeight });

/** An <img> for a known URL, already asked to load. */
export function plainImage(src) {
  const img = new Image();
  img.decoding = "async";
  img.alt = "";
  img.src = src;
  return img;
}

/**
 * The layer: a quick, already loaded photo (`lo`, optional) under the full-size
 * one (`hi`), which fades in as soon as it can paint.
 * The photo is laid out whole, at the size that covers the screen (so it can
 * spill past the edges), not cropped to the screen: scaled down, it must still
 * reach the edges of whatever box it is being shown in.
 * @param {{hi: HTMLImageElement | HTMLPictureElement, lo?: string, under?: boolean,
 *   photo: {width:number, height:number}, view: {width:number, height:number}}} parts
 */
export function layer({ hi, lo, under = false, photo, view }) {
  const el = document.createElement("div");
  el.className = under ? "through under" : "through";
  el.setAttribute("aria-hidden", "true");
  const pic = document.createElement("div");
  pic.className = "through-pic";
  const size = cover(view.width, view.height, photo);
  const width = photo.width * size;
  const height = photo.height * size;
  Object.assign(pic.style, {
    width: `${width}px`, height: `${height}px`,
    left: `${(view.width - width) / 2}px`, top: `${(view.height - height) / 2}px`,
  });
  if (lo) pic.append(plainImage(lo));
  const img = hi instanceof HTMLImageElement ? hi : hi.querySelector("img");
  img.classList.add("hi");
  pic.append(hi);
  const dim = document.createElement("span");
  dim.className = "through-dim";
  el.append(pic, dim);

  const sharp = () => el.classList.add("sharp");
  if (!lo) sharp();
  const ready = (img.complete && img.naturalWidth ? Promise.resolve() : img.decode()).then(sharp, () => {});
  return { el, pic, dim, img, ready };
}

/** Resolves after `promise`, or after `ms` if that comes first. */
export const atMost = (promise, ms) => Promise.race([promise, new Promise((ok) => setTimeout(ok, ms))]);

/** Remove the head script's cover (base.njk), which holds the photo up until the layer is built. */
export function uncover() {
  document.documentElement.classList.remove("through-in");
  document.documentElement.style.removeProperty("--through");
}

/** Read and clear a hand-off note, if it is fresh. */
export function take(key) {
  try {
    const note = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    return note && Date.now() - note.at < 5000 ? note : null;
  } catch {
    return null;
  }
}

export function leave(key, note) {
  try { sessionStorage.setItem(key, JSON.stringify({ ...note, at: Date.now() })); } catch { /* the next page just opens plainly */ }
}
