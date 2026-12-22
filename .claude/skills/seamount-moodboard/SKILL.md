---
name: seamount-moodboard
description: Build or revise any Seamount moodboard, mood board, design board, visual direction, artistic direction board or brand universe board. It covers what every board must contain (images, text, colour palette, textures/shapes/symbols, UI components, layout and spacing) and the brand rules behind each one. Use it whenever the user asks for a moodboard, a new direction, a round of iteration on the look of Seamount, or "show me what this would look like" for the brand, even if they don't say "moodboard".
---

# Seamount moodboard

A Seamount moodboard is not a pile of nice pictures. It has to show a designer
everything they need to build the universe: what it looks like, what it says,
which colours do what, what it is made of, which components it uses, and how
the pieces sit on a page. If a section is missing, someone will have to guess,
and guessing is how a brand drifts. So every board, every round, holds all six
sections below.

## Before you start

1. Read the current brief and the latest direction. The brief is the Claude Doc
   "Seamount: artistic direction and design language brief"
   (https://claude.ai/artifact/PxdzerhhMsaodPBQ2FyZi2). Read `references/brand.md`
   for the decisions taken since, which win over the brief where they differ.
2. Write down, in one line each, what this round changes. Feedback from the
   user is the brief for this round: apply every point of it, and list in your
   reply how each point was handled.
3. Note where the new direction disagrees with the brief. Show it on the board
   ("brief says X, this round proposes Y") and say so in your reply. Don't
   silently rewrite the brief.

## The six required sections

Each section below says what it must contain and what "done" looks like.

### 1. Relevant images
- Real photographs, never generated. AI images are what makes outdoor brands
  look generic, which is the opposite of what Seamount wants. Adding "35mm film
  photography" or "film photo" to searches surfaces real photos; reject
  anything with AI tells (plastic skin, impossible light, melted detail).
- Use our own photos first (for example `src/assets/img/oreamnos.jpg`), then
  references.
- **Harsh images are made:** grade them with `scripts/grade.py harsh`.
- **Calm images are found:** never grade or tint them. Pick photos whose own
  colours already sit in the palette and check each one with
  `scripts/palette_fit.py` (thresholds in `references/brand.md`). A tinted calm
  photo looks dull; the user rejected that. Show a few kept and rejected
  candidates with their colour bars so the rule stays visible.
- Label each image with a code (H1, C1, S1…) and keep an image list on the
  board: subject, source, "maker unknown, reference only" for anything that
  isn't ours.

### 2. Relevant text
- The headline idea of the round, plus real example copy in each voice
  (a headline, a line of body, a label or two). Copy shows the tone better
  than describing it.
- Use the brief's tone rules and claims rules. No invented numbers, quotes or
  test results: use [PLACEHOLDERS].

### 3. Colour palette
- The seven Basalt colours by name, with the share of each per side and the
  job of each colour on each side, read from `docs/brand/palette.json` (the
  only place colour values are written; `scripts/brand_palette.py` loads it).
  Show the shares as a bar, not just numbers.
- A contrast check (WCAG 4.5:1 for text) for every text/ground pair you use.

### 4. Textures, shapes and symbols
- Textures: the surfaces of the universe (grain, basalt, mist, knit, paper).
- Shapes: the recurring forms (the circle of the lava chamber, the seam, the
  contour line…) and how they are drawn (stroke weight, corners).
- Symbols: the logo mark (S3 soft-rim volcano, never redrawn), expedition ID,
  markers and tags. Show each at real size with a one-line rule.

### 5. UI components
- Real, styled components in each side's language: buttons, tags, cards,
  a product card, an event or ticket card, a spec or data row, a field-note
  card, navigation. Each with its states where it matters (default, hover,
  disabled).
- Use real `<button>`, `<a>` and labels so the board is also a correct spec.

### 6. Layout and spacing
- At least one full page layout per side, built from the components above,
  that delivers the experience the brief describes (for example: an event page
  that hits like a race start, a product page that reads like a calm bench
  sheet).
- The spacing scale, the grid, and how each side uses them (density, margins,
  image size). Show it with guides or annotations, not just prose.

## How to build the board

- Default tool: a Design canvas (Claude artifacts, Design type). Boards 1600 px
  wide, x step 1680, height at most 8000 per board. One board per section group
  is fine; a typical round is 4–5 boards.
- Keep earlier rounds on their own canvas page so the user can compare.
- After saving, look at the rendered result (all images load, no clipped text,
  no overlaps) before replying.

## The reply

- The link, then the concept in two or three sentences.
- How each point of the user's feedback was handled.
- Anything that disagrees with the brief, and what you assumed.
- Image provenance caveat: references are for mood only, not for publication.

## Files

- `references/brand.md`: the current brand decisions (palette roles, fonts,
  grades, spacing, roles). Update it when the user confirms a new decision.
- `scripts/grade.py`: `python3 grade.py harsh <src> <dst>` (calm photos are
  never graded).
- `scripts/brand_palette.py`: loads `docs/brand/palette.json` (from the repo,
  or from GitHub when run elsewhere). `python3 brand_palette.py` prints every
  text/ground pair that passes 4.5:1.
- `scripts/palette_fit.py`: `python3 palette_fit.py <img>...` prints fit, off,
  pop (colourfulness) and contrast; `chips(path)` gives the five main colours and their
  nearest palette names.
