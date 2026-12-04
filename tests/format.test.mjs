import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, formatDateRange, formatMonthYear, formatCoords, pad, spell } from "../lib/format.js";

test("pad gives record and entry numbers their leading zeros", () => {
  assert.equal(pad(4, 3), "004");
  assert.equal(pad(1), "01");
  assert.equal(pad(12), "12");
  assert.equal(pad(1234, 3), "1234");
});

test("spell writes small counts as words", () => {
  assert.equal(spell(5), "five");
  assert.equal(spell(10), "ten");
  assert.equal(spell(12), "12");
});

test("formatDate prints day, short month and year", () => {
  assert.equal(formatDate("2026-09-26"), "26 Sep 2026");
  assert.equal(formatDate("2026-01-01"), "1 Jan 2026");
  assert.equal(formatDate("2026-12-31"), "31 Dec 2026");
});

test("formatDate does not shift with the local time zone", () => {
  // Dates are calendar dates, not instants: they must never move a day.
  const original = process.env.TZ;
  for (const tz of ["Pacific/Honolulu", "Europe/London", "Pacific/Kiritimati"]) {
    process.env.TZ = tz;
    assert.equal(formatDate("2026-01-01"), "1 Jan 2026", tz);
    assert.equal(formatDate("2026-09-26"), "26 Sep 2026", tz);
  }
  process.env.TZ = original;
});

test("formatDateRange collapses shared month and year", () => {
  assert.equal(formatDateRange("2026-09-26"), "26 Sep 2026");
  assert.equal(formatDateRange("2026-09-26", "2026-09-26"), "26 Sep 2026");
  assert.equal(formatDateRange("2026-09-26", "2026-09-28"), "26–28 Sep 2026");
  assert.equal(formatDateRange("2026-09-30", "2026-10-02"), "30 Sep – 2 Oct 2026");
  assert.equal(formatDateRange("2026-12-30", "2027-01-02"), "30 Dec 2026 – 2 Jan 2027");
});

test("formatMonthYear prints the full month", () => {
  assert.equal(formatMonthYear("2026-09-26"), "September 2026");
});

test("formatCoords matches the v1 coordinate line", () => {
  assert.equal(formatCoords(45.5, 6.7, 1800), "45.5°N · 6.7°E · 1800m");
  assert.equal(formatCoords(45.51, 6.68, 1930), "45.51°N · 6.68°E · 1930m");
});

test("formatCoords handles the southern and western hemispheres", () => {
  assert.equal(formatCoords(-33.9, -70.2), "33.9°S · 70.2°W");
});

test("formatCoords omits missing parts", () => {
  assert.equal(formatCoords(undefined, undefined, 1800), "1800m");
  assert.equal(formatCoords(45.5, 6.7), "45.5°N · 6.7°E");
  assert.equal(formatCoords(), "");
  assert.equal(formatCoords(0, 0, 0), "0°N · 0°E · 0m");
});
