# Seamount brand decisions (current)

Decisions here win over the brief where they differ. Status: **Fixed** means
the user decided it; **Proposed** means it is on the latest board and awaits a
yes. Change a line only when the user confirms.

## The idea — Fixed (Dec 2026)
- **Nature doesn't care.** That is what links everything. The eruption doesn't
  care that you are there, and neither does the butterfly by the waterfall.
  Nature is complete because it holds both, and it is indifferent to us either
  way. Our job: go out, notice, bring what we learn back into the gear.
- Two feelings of one nature: **harsh** (adrenaline) and **calm** (peace). They
  harmonise like yin and yang. Use that as a model only, never draw the symbol.
- **Harsh is a feeling, not a subject.** It comes from light, grade, camera,
  edit, sound, words, not from lava. A runner on a wet road, wind on a ridge,
  mud on a face can all be harsh. The same place can be shot both ways.
- The story stays: we go out in nature → we learn → we build our gear.
- **Harsh leads events** (the Regen Backyard Series, event content, films).
  **Calm leads products** (product pages, tags, packaging, retail).
- Each side carries a small trace of the other (the seed).

## Palette — round 5 (Dec 2026), Proposed: the life of a seamount, measured
Why: every colour comes from one stage of a seamount's life, from the Hawaiian–
Emperor chain: 01 hot spot and active volcano (Lava, Basalt), 02 dormant (Lichen,
Fern, Moss: pioneer lichen, ferns, moss on new lava), 03 extinct (Canopy, Oxide:
forest on old flanks, red iron-oxide soil), 04 seamount (Deep, Oxide again: the
drowned summit, iron and manganese crust). Pumice is the neutral for small type.
A seamount is a volcano at both ends of its life; iron is the thread (glows,
cools black, rusts red, crusts the summit).
How it was measured: Lab k-means (5 colours per frame) on 3 to 6 reference
photos per material, median per material; Lava hue checked against the Planck
colour of 900 to 1,000 °C. Measured medians: Lava #D33F20, Basalt #191A1A,
Lichen #C0C3C1, Fern #7F8D27, Moss #596431, Canopy #2E3B2C, Oxide #9E4532,
Deep #254B55, Pumice #888B8A. Lava, Lichen, Fern and Deep are nudged (ΔE 8 to 12)
for contrast or to read as a colour; the rest sit within ΔE 3.
Sources: O'Connor 2013 (chain ages), Kurina & Vitousek 1999 and Jackson 1971
(lichen first), Kitayama & Mueller-Dombois 1995 (succession), Ingimundardóttir
2014 (moss on Surtsey), Vitousek & Chadwick 2013 (red soils), Wilson 1998
(guyots), Karl 1989 and Toner 2012 (iron on young seamounts). DOIs on board 01.
Renamed from round 4: Ash → Lichen (volcanic ash is dark; the pale grey on lava is
lichen), Spruce → Canopy (no spruce on a seamount), Vent → Deep. New: Oxide.
Left out on purpose: reef-lagoon turquoise (postcard), bright-orange iron mats
(no trustworthy photo), the blue sheen on fresh glass (too rare).
Test: green photos 50 of 70 pass (round 4: 48); lifecycle photos 20 of 40 (16).
The brief says seven colours; this is nine.

| Colour | Hex | Stage | Harsh share / job | Calm share / job |
|---|---|---|---|---|
| Basalt | #15171A | 01 | 44% ground | 10% type |
| Canopy | #2C3A2A | 03 | 18% shadows, night in the forest | 7% deep fields |
| Lava | #E4531D | 01 | 12% accent | 2% the sun dot, one per view |
| Lichen | #DCE0DB | 02 | 10% type | 32% ground, paper, fog |
| Pumice | #888B86 | neutral | 5% secondary type | 4% hairlines, never text |
| Oxide | #9A4731 | 03, 04 | 5% iron: rust, scoria, mud | 4% earth: one warm field or tag ("From the field") |
| Moss | #56622A | 02 | 3% greens kept in the grade | 20% colour fields, buttons, headlines |
| Fern | #98A832 | 02 | 2% the seed, one living trace | 12% bright fields, tags, callouts |
| Deep | #165A66 | 04 | 1% rare, deep water | 9% one deep band per page |

Contrast (WCAG): on Basalt, Lichen 13.5, Fern 6.8, Pumice 5.2, Lava 4.7 pass;
Oxide 2.8, Moss 2.7, Deep 2.3 fail (fills only). On Canopy, Lichen 9.0, Fern 4.6
pass; Pumice 3.5 and Lava 3.2 large type only. On Lichen, Basalt 13.5, Canopy 9.0,
Deep 5.9, Moss 5.0, Oxide 4.7 pass; Lava 2.8, Pumice 2.6, Fern 2.0 fail. Fields:
Lichen on Moss 5.0, on Deep 5.9, on Oxide 4.7; Basalt on Fern 6.8, Canopy on Fern
4.6 pass. Never Fern on Moss (2.5); never Oxide, Moss and Deep on each other
(1.0 to 1.2, same lightness). Small grey text on Lichen: #5A6157 (4.8).
Round 4 (green-led, eight colours) and round 3 stay in palette_fit.py for comparison.

## Photos — Fixed (round 3, Dec 2026)
- **Calm is found, not graded.** No grade, no tint (the round-2 calm grade was
  rejected: it made calm dull). Choose photos whose own colours already sit in
  the palette: slate and teal water, sage lichen, teal fog, ice, grey rock,
  pale blue. Check each with `scripts/palette_fit.py`: keep when fit >= 0.70
  (0.65 at a push for a key image), off <= 0.05, pop >= 15 (the colourfulness score; below that it is
  flat and dead even if it fits). Still reject neon blue-sky greens, golden dry grass, yellows and saturated
  cyan; prefer overcast greens. Calm should feel full of colour and satisfying, still quiet.
- **Harsh:** warm hues kept toward Lava, greens half kept as dark olive Moss,
  the rest desaturated, S-curve, crushed blacks with dark-green shadows (#2A2F1C, close to Canopy), vignette,
  fine grain. `scripts/grade.py harsh`.

## Type — Proposed (Dec 2026): one family, two widths, one mono hinge
All free Google Fonts (SIL OFL).

| Role | Face | Setting |
|---|---|---|
| Harsh display | Archivo, wdth 62, wght 900 | CAPS, line-height .88, tracking -0.5% |
| Calm display | Archivo, wdth 125, wght 420 (round 3, was 300) | Sentence case, line-height 1.1, tracking -1%, often in Moss or Deep |
| Body, both sides | Archivo, wdth 100, wght 400 | 17/1.55 web, 9.5pt print min |
| Data, labels, IDs (the hinge) | IBM Plex Mono 500 | CAPS, tracked +8%, 11px min |

No italics as a calm device. Calm is set wide, regular and upright; harsh is
compressed, heavy and in caps. Same skeleton, so they read as one family.
Alternatives shown on the Dec 2026 board: IBM Plex system (Sans Condensed /
Sans / Mono) and Big Shoulders Display + Hanken Grotesk + Plex Mono.

## Spacing and grid — Proposed
- Base unit 4 px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Web grid: 12 columns, page 1440, margin 80, gutter 24.
- **Harsh:** dense. Full-bleed images, gutters 8, sections 64 apart, tight
  crops, type can sit on the image.
- **Calm:** air, but full colour. Margins 128+, gutters 24–32, sections 128–192
  apart, big photos with 16 px corners, Moss and Fern colour blocks, one Deep band, at most one Oxide field, one Lava
  sun dot per view, type never on the image.

## Shapes and symbols — Proposed
- Logo: S3 soft-rim volcano with the lava-chamber circle. Never redrawn.
- The circle (lava chamber) is the one brand shape: a dot marker, the seed
  tag, the event clock.
- Lines: 1 px hairlines; harsh lines cut edge to edge, calm lines stop at the
  margin. Corners square on harsh; on calm, 16 px on photos and cards and
  pills for buttons, tags and size chips (round 3, Proposed).
- Calm "sun dot": a small Lava circle, one per view. The chamber filled Deep
  with the sun dot is the calm version of the brand shape.
- Expedition ID (for example CANTAL-2026-11) in Plex Mono on both sides.

## Never
- Generated images. Unlicensed references in production.
- Generic sustainability words ("eco-friendly", "revolutionary").
- Invented numbers, quotes or test results.
- A yin-yang symbol, or the words, in public work.
