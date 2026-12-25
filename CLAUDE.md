<!--
MONTHLY BEST-PRACTICE REVIEW
Claude Code strips this comment before loading the file, so it costs nothing in
normal sessions. A monthly scheduled task reads it from disk and follows it.

Last reviewed: 2026-12-25

Look for changes since that date in:
1. Official docs (these win any disagreement)
   https://code.claude.com/docs/en/best-practices
   https://code.claude.com/docs/en/memory
   https://code.claude.com/docs/en/changelog
2. The people who build Claude Code: new posts by @bcherny on X, and recent
   YouTube talks by the Claude Code team. Baseline:
   https://x.com/bcherny/status/2135821781680509089 (23 Dec 2026)
   https://www.youtube.com/watch?v=vlfCjWuv4es (Nov 2026)
3. Measured studies: search for new papers on CLAUDE.md / AGENTS.md. Baseline:
   arXiv 2602.11988, 2605.10039, 2607.27250, 2610.30571, 2611.13709
4. Experienced users: top posts of the month on r/ClaudeCode and r/ClaudeAI, and
   popular YouTube workflow videos.

Adopt something only if official guidance or a measured result supports it.
Popularity alone is not proof: report those ideas, but don't add them here.
Also remove lines that no longer match the repo or that current models don't need.
Keep only what Claude can't learn from the code. Plain wording, no "IMPORTANT".
-->

# Seamount Field Tester site

If a convention described here disagrees with the existing code, follow the code and point out the mismatch. The publishing and content rules below still apply.

## Checking your work

Before calling a change done, run these and show the results:

- `npm test`
- `npm run build && npm run prune && npm run check`: the same gate as the deploy, in the same order. The first build takes a few minutes.
- `npm run test:e2e` after changing templates, CSS or browser JS. It needs a build first, and CI doesn't run it.

For visual changes, also look at screenshots at phone and desktop widths.

## Publishing

- Anything that lands on `main` goes live. Work on a branch.
- The owner edits content in Pages CMS, which commits straight to `main`, so fetch `main` before starting.

## Content

- Everything Pages CMS edits belongs to the owner: `content/`, `src/media/`, `src/assets/img/`, `src/_data/whatsnew.json` and `src/_data/rotunda.json`. Change it only when asked.
- Keep existing expedition slugs as they are: they are public links.
- The expedition format is defined twice, in `content/expeditions.schema.json` and `.pages.yml`. Change both together, and update `docs/ADMIN.md` if the owner's editing steps change.
- If `check` reports an oversized image, lighten the photo. The limits in `lib/check.js` are the owner's decision.

## Not the live site

`docs/design-language/mocks/` and `docs/superpowers/plans/` are history. Don't copy patterns from them.

## Best-practice reviews

When asked to review Claude best practices, open this file and follow the checklist in its top comment.
