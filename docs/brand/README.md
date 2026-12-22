# Seamount brand: single sources

| What | The one place it lives | Who reads it |
| --- | --- | --- |
| Colour palette (Basalt, seven colours and three tints: values, shares per side, jobs) | [`palette.json`](palette.json) | The site (`src/_data/brand.js` writes the colours as `--brand-*` CSS variables; `src/assets/css/site.css` gives them jobs), the moodboard skill (`.claude/skills/seamount-moodboard/scripts/brand_palette.py`), and people: Notion (Brand Identity, Design System), the brief and the moodboard canvas name the colours and link here |
| Logo sketches | [`logo-concepts/`](logo-concepts/) | Drawn in `currentColor` |

Rules:

- Change a colour value only in `palette.json`. Nowhere else writes a hex value
  for a brand colour; `tests/brand.test.mjs` fails if site CSS or templates do,
  and checks that site text reaches WCAG 4.5:1.
- `python3 .claude/skills/seamount-moodboard/scripts/brand_palette.py` prints every
  text/ground pair that passes 4.5:1.
- Moodboard: "Seamount: harsh and calm moodboard" (https://claude.ai/artifact/ELziP4zDUtVfSmBzWSwdds,
  private to the owner), page "Current: Basalt palette", with a copy of the boards
  in Notion (Brand Identity, Artistic Direction). The boards hold reference photos
  whose makers are unknown, so they are kept out of this public repo.
