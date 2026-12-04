// Display formatting for expedition data. Dates are calendar dates
// ("2026-09-26"), never instants, so they are parsed by hand and never pass
// through the local time zone.

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** @returns {{year: number, month: number, day: number}} month is 0-based */
function parts(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
  if (!match) throw new Error(`Not a YYYY-MM-DD date: ${iso}`);
  return { year: Number(match[1]), month: Number(match[2]) - 1, day: Number(match[3]) };
}

/** "2026-09-26" → "26 Sep 2026" */
export function formatDate(iso) {
  const { year, month, day } = parts(iso);
  return `${day} ${SHORT_MONTHS[month]} ${year}`;
}

/** "2026-09-26", "2026-09-28" → "26–28 Sep 2026"; no end → "26 Sep 2026" */
export function formatDateRange(start, end) {
  if (!end || end === start) return formatDate(start);
  const a = parts(start);
  const b = parts(end);
  if (a.year !== b.year) return `${formatDate(start)} – ${formatDate(end)}`;
  if (a.month !== b.month) {
    return `${a.day} ${SHORT_MONTHS[a.month]} – ${b.day} ${SHORT_MONTHS[b.month]} ${b.year}`;
  }
  return `${a.day}–${b.day} ${SHORT_MONTHS[a.month]} ${a.year}`;
}

/** "2026-09-26" → "September 2026" */
export function formatMonthYear(iso) {
  const { year, month } = parts(iso);
  return `${LONG_MONTHS[month]} ${year}`;
}

const isNumber = (value) => typeof value === "number" && Number.isFinite(value);

/** (4, 3) → "004"; record and entry numbers on the Expeditions pages. */
export function pad(value, width = 2) {
  return String(value).padStart(width, "0");
}

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** 5 → "five", 12 → "12": small counts read as words, like a handwritten label. */
export function spell(value) {
  return WORDS[value] ?? String(value);
}

/** (45.5, 6.7, 1800) → "45.5°N · 6.7°E · 1800m"; missing parts are left out. */
export function formatCoords(lat, lon, elevation) {
  const out = [];
  if (isNumber(lat)) out.push(`${Math.abs(lat)}°${lat < 0 ? "S" : "N"}`);
  if (isNumber(lon)) out.push(`${Math.abs(lon)}°${lon < 0 ? "W" : "E"}`);
  if (isNumber(elevation)) out.push(`${elevation}m`);
  return out.join(" · ");
}
