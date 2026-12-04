# Admin guide: publishing expeditions

You edit the site in **Pages CMS**, a free web app that saves your changes
straight into this GitHub repository. Every save starts an automatic rebuild,
and the site updates **2–5 minutes later**. You never edit code or resize photos.

> Screenshots: add them after the first sign-in (marked 📷 below). Pages CMS
> needs the account owner's GitHub login, so they couldn't be taken in advance.

## 1. Sign in

1. Go to **https://app.pagescms.org** and choose **Sign in with GitHub**.
   Use the `seamountproject` account, or your own GitHub account if you've been
   added as a collaborator.
2. Open the **fieldtesters** project. 📷

The left sidebar shows **Expeditions**, **What's new (landing page)**,
**Expedition photos** and **Site images**.

## 2. Create an expedition

1. **Expeditions → New entry.** 📷
2. Fill in the top fields:
   - **Title**: shown as the heading, e.g. *Vallandry, French Alps*.
   - **Slug**: lowercase, numbers and hyphens, e.g. `chamonix-2026-11`. It
     becomes the link to this expedition's page (`…/expeditions/chamonix-2026-11/`)
     and the file name. **Don't change it later.** The build checks that the
     slug and the file name match, and a mismatch stops the update.
   - **Location**, **Start date** (required). **End date**: leave empty for a
     one-day trip.
   - **Latitude / Longitude / Elevation**: optional. Shown as
     `45.5°N · 6.7°E · 1800m`. South and west are negative numbers.
   - **Intro**: an optional short paragraph under the heading.
   - **Cover image**: the photo behind the expedition's window on the
     Expeditions page and across the top of its own page. Leave it empty to
     use the first photo. If it's also used in a block, that block shows its
     text only, so the photo isn't shown twice.
   - **Published**: leave **off** while you work. Drafts never appear on the site.
3. Add **Blocks**, in the order they should appear. Drag to reorder. 📷

| Block | What it shows |
| --- | --- |
| Full-width photo | One photo on the left, slightly larger, text on the right |
| Photo left, text right | Photo on the left, text on the right |
| Text left, photo right | Text on the left, photo on the right |
| Two photos side by side | Exactly two photos, text underneath |
| Text only | A title and/or a paragraph, no photo |

Every photo on an expedition's page is shown square, cropped from the centre,
so keep the subject near the middle. Each block can have **Place**, **Date**,
**Title**, **Caption** and a **Coordinates line** (free text, e.g.
`45.51°N · 6.68°E · 1930m`). Blocks are numbered 01, 02… in order, with the
date and place beside the number. **Height** is no longer used by the page.

## 3. Add photos

- Click the photo field, then **Upload**, and drag in photos straight from
  the drone, camera or phone. You can upload several at once. **Don't resize
  anything**: the build makes sharp, fast versions for every screen size. 📷
- **Alt text is required** for every photo. Describe what's in the picture for
  someone who can't see it, e.g. *"Two field testers on the trail to the
  chapel"*. You can't save a block without it.
- **iPhone photos:** HEIC isn't supported. Set *Settings → Camera → Formats →
  Most Compatible*, or export as JPEG before uploading. Allowed: JPG, PNG, WebP.
- Location data (GPS) and camera details are stripped from every published
  photo automatically.
- **People in photos:** ask anyone recognisable in a group shot before you
  publish it.

## 4. Publish

1. Switch **Published** on and **Save**. 📷
2. In about 2–5 minutes the expedition appears at the top of
   https://seamountproject.github.io/fieldtesters/expeditions/ (newest start
   date first).
3. To watch progress, open the repository's **Actions** tab on GitHub and find
   the **Deploy site** run. Green means it's live. If it's red, open the run:
   the **Check** step says which file and field to fix, for example
   `content/expeditions/chamonix-2026-11.json: block 3 is missing "alt"`.

## 5. Change, hide or delete

- **Edit:** open the entry, change it, **Save**.
- **Hide (unpublish):** switch **Published** off and **Save**. It leaves the
  site on the next update; nothing is deleted.
- **Delete:** delete the entry. Its photos stay in **Expedition photos** until
  you delete them there too.

## 6. What's new (landing page)

**What's new (landing page)** edits the product card: label, name,
description, photo (in **Site images**), alt text and the product link.

## Tips

- One expedition is roughly 8 photos of 7–10 MB each. The repository can hold
  roughly 100 more drone photos before it needs the upgrade described in the
  PRD (section 7).
- If something looks wrong after saving, everything is in Git history: nothing
  is lost, and a developer can roll it back.
