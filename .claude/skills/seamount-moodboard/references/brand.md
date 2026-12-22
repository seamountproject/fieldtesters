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

## Palette — Fixed (22 Dec 2026): Basalt, seven colours
The values (hex), the shares per side and the job of each colour live in one
place only: `docs/brand/palette.json` in the fieldtesters repo
(https://github.com/seamountproject/fieldtesters/blob/main/docs/brand/palette.json).
Never write a hex value in this skill, on a board's notes or in Notion: read the
file (`scripts/brand_palette.py` does it) and name the colour.

The seven: Basalt, Night, Lava, Ash, Pumice, Moss, Vent. Tints Paper, Ember and
Pumice dark exist for legibility only.
- **Harsh** is mostly Basalt and Night, with Lava as the one accent and Ash for
  type. Moss is the seed (one calm trace), Vent is rare.
- **Calm** is mostly Ash, with Vent and Moss as full-width colour fields, so it
  reads full of colour, not washed out. Basalt for type, one Lava sun dot.
- Rounds 4 and 5 (green-led and the seamount lifecycle) were tried and dropped
  on 22 Dec 2026: the user found the original palette more intentional. They
  stay on the moodboard canvas and in git history only.

Contrast: run `python3 scripts/brand_palette.py` for every text/ground pair that
passes 4.5:1. Lava text only on Basalt (it fails on Night); Vent text only on Ash
and Paper; Moss and Pumice are never text on light grounds.

## Photos — Fixed (round 3, Dec 2026)
- **Calm is found, not graded.** No grade, no tint (the round-2 calm grade was
  rejected: it made calm dull). Choose photos whose own colours already sit in
  the palette: slate and teal water, sage lichen, teal fog, ice, grey rock,
  pale blue. Check each with `scripts/palette_fit.py`: keep when fit >= 0.70
  (0.65 at a push for a key image), off <= 0.05, pop >= 15 (the colourfulness score; below that it is
  flat and dead even if it fits). Reject acid greens, yellows, golden light,
  saturated cyan. Calm should feel full of colour and satisfying, still quiet.
- **Harsh:** warm hues kept toward Lava, the rest desaturated, S-curve, crushed
  blacks with Night shadows, vignette, fine grain. `scripts/grade.py harsh`.

## Type — Proposed (Dec 2026): one family, two widths, one mono hinge
All free Google Fonts (SIL OFL).

| Role | Face | Setting |
|---|---|---|
| Harsh display | Archivo, wdth 62, wght 900 | CAPS, line-height .88, tracking -0.5% |
| Calm display | Archivo, wdth 125, wght 420 (round 3, was 300) | Sentence case, line-height 1.1, tracking -1%, often in Vent |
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
  apart, big photos with 16 px corners, Vent and Moss colour blocks, one Lava
  sun dot per view, type never on the image.

## Shapes and symbols — Proposed
- Logo: S3 soft-rim volcano with the lava-chamber circle. Never redrawn.
- The circle (lava chamber) is the one brand shape: a dot marker, the seed
  tag, the event clock.
- Lines: 1 px hairlines; harsh lines cut edge to edge, calm lines stop at the
  margin. Corners square on harsh; on calm, 16 px on photos and cards and
  pills for buttons, tags and size chips (round 3, Proposed).
- Calm "sun dot": a small Lava circle, one per view. The chamber filled Vent
  with the sun dot is the calm version of the brand shape.
- Expedition ID (for example CANTAL-2026-11) in Plex Mono on both sides.

## Never
- Generated images. Unlicensed references in production.
- Generic sustainability words ("eco-friendly", "revolutionary").
- Invented numbers, quotes or test results.
- A yin-yang symbol, or the words, in public work.
