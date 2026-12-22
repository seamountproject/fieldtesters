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

## Palette — Fixed colours, shares Proposed

| Colour | Hex | Harsh share / job | Calm share / job |
|---|---|---|---|
| Basalt | #15171A | 50% ground | 9% type |
| Night | #172131 | 16% shadows | 3% deep shadow |
| Lava | #E0583F | 14% accent | 2% seed, fill only |
| Ash | #DDE3DA | 11% type | 52% ground |
| Pumice | #8F968A | 6% secondary type | 6% haze, hairlines, never text |
| Moss | #9DB8B4 | 2% seed | 16% fills |
| Vent | #1D6467 | 1% rare | 12% accent, labels, links |

Contrast: on Basalt, Ash 13.75, Moss 8.51, Pumice 5.9, Lava 4.82 pass; Vent
2.63 fails. On Ash, Basalt 13.75, Night 12.38, Vent 5.23 pass; Lava 2.85,
Pumice 2.33, Moss 1.62 fail (fills and hairlines only).

## Photo grades — Fixed
- **Calm:** light tone, not a filter look. Desaturated (~38%), pulled toward
  Moss grey sage-blue, lifted blacks, whites capped near Ash, low contrast,
  no grain. `scripts/grade.py calm`.
- **Harsh:** warm hues kept toward Lava, the rest desaturated, S-curve, crushed
  blacks with Night shadows, vignette, fine grain. `scripts/grade.py harsh`.

## Type — Proposed (Dec 2026): one family, two widths, one mono hinge
All free Google Fonts (SIL OFL).

| Role | Face | Setting |
|---|---|---|
| Harsh display | Archivo, wdth 62, wght 900 | CAPS, line-height .88, tracking -0.5% |
| Calm display | Archivo, wdth 125, wght 300 | Sentence case, line-height 1.1, tracking -1% |
| Body, both sides | Archivo, wdth 100, wght 400 | 17/1.55 web, 9.5pt print min |
| Data, labels, IDs (the hinge) | IBM Plex Mono 500 | CAPS, tracked +8%, 11px min |

No italics as a calm device. Calm is set wide, light and upright; harsh is
compressed, heavy and in caps. Same skeleton, so they read as one family.
Alternatives shown on the Dec 2026 board: IBM Plex system (Sans Condensed /
Sans / Mono) and Big Shoulders Display + Hanken Grotesk + Plex Mono.

## Spacing and grid — Proposed
- Base unit 4 px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Web grid: 12 columns, page 1440, margin 80, gutter 24.
- **Harsh:** dense. Full-bleed images, gutters 8, sections 64 apart, tight
  crops, type can sit on the image.
- **Calm:** air. Margins 128+, gutters 32, sections 128–192 apart, one image
  at a time, type never on the image.

## Shapes and symbols — Proposed
- Logo: S3 soft-rim volcano with the lava-chamber circle. Never redrawn.
- The circle (lava chamber) is the one brand shape: a dot marker, the seed
  tag, the event clock.
- Lines: 1 px hairlines; harsh lines cut edge to edge, calm lines stop at the
  margin. Corners square on harsh, 2 px radius on calm.
- Expedition ID (for example CANTAL-2026-11) in Plex Mono on both sides.

## Never
- Generated images. Unlicensed references in production.
- Generic sustainability words ("eco-friendly", "revolutionary").
- Invented numbers, quotes or test results.
- A yin-yang symbol, or the words, in public work.
