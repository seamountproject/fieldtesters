// End-to-end checks for the built site (PRD section 12), run locally:
//   npm run build && npm run test:e2e
// Serves _site/ under /fieldtesters/ like GitHub Pages, drives Chromium with
// Playwright, and intercepts the Google Form so no real sign-up is sent.
// Not run in CI: it needs a browser. Items that need the deployed site
// (Lighthouse, a real Form row) are listed in the PR instead.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const SITE = path.resolve(__dirname, "../../_site");
const PREFIX = "/fieldtesters/";
const FORM = "https://docs.google.com/forms/";
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".jpeg": "image/jpeg", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif",
  ".xml": "application/xml", ".txt": "text/plain",
};

function serve() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (!url.pathname.startsWith(PREFIX)) { res.writeHead(404).end(); return; }
    let file = path.join(SITE, decodeURIComponent(url.pathname.slice(PREFIX.length)));
    if (!file.startsWith(SITE)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404).end("not found"); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const results = [];
// Pages a check opened. Closed when it ends, so earlier pages (and their
// endless background animations) don't slow down later checks.
const openContexts = [];
async function check(name, fn) {
  try {
    await fn();
    results.push([true, name]);
    console.log(`  ✓ ${name}`);
  } catch (error) {
    results.push([false, name]);
    console.log(`  ✗ ${name}\n      ${String(error.message).split("\n")[0]}`);
  } finally {
    await Promise.all(openContexts.splice(0).map((c) => c.close().catch(() => {})));
  }
}
function assert(condition, message) { if (!condition) throw new Error(message); }

(async () => {
  if (!fs.existsSync(path.join(SITE, "index.html"))) {
    console.error("No _site/: run npm run build first.");
    process.exit(1);
  }
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}${PREFIX}`;
  const browser = await chromium.launch();

  // Each check gets a fresh context: empty storage, like a private window.
  async function newPage({ width = 1440, height = 900, javaScriptEnabled = true, form = "ok", touch = false } = {}) {
    const context = await browser.newContext({ viewport: { width, height }, javaScriptEnabled, hasTouch: touch, isMobile: touch });
    openContexts.push(context);
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
    await context.addInitScript(() => { try { delete Navigator.prototype.share; } catch {} });
    const page = await context.newPage();
    page.formPosts = [];
    page.errors = [];
    page.on("pageerror", (e) => page.errors.push(e.message));
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort());
    await page.route(`${FORM}**`, (route) => {
      page.formPosts.push(route.request().postData() || "");
      if (form === "hang") return; // never answers, like a stalled mobile connection
      return form === "offline" ? route.abort("internetdisconnected") : route.fulfill({ status: 200, body: "" });
    });
    return page;
  }
  const dialogOpen = (page) => page.$eval("#join-dialog", (d) => d.open);
  const settle = (page) => page.waitForTimeout(250);

  console.log("Pop-up and join link");

  await check("plain URL shows no pop-up", async () => {
    const page = await newPage();
    await page.goto(base);
    await settle(page);
    assert(!(await dialogOpen(page)), "dialog is open");
    assert(page.errors.length === 0, `page errors: ${page.errors}`);
  });

  await check("/join/ lands on the landing page with the pop-up open and no join in the URL", async () => {
    const page = await newPage();
    await page.goto(`${base}join/`);
    await page.waitForURL((u) => u.pathname === PREFIX && !u.search.includes("join"));
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
    assert(page.url() === base, `url is ${page.url()}`);
  });

  await check("?join=1&utm_source=test opens the pop-up and keeps utm_source", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1&utm_source=test`);
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
    assert(page.url() === `${base}?utm_source=test`, `url is ${page.url()}`);
  });

  await check("/join/?utm_source=ig carries utm_source through", async () => {
    const page = await newPage();
    await page.goto(`${base}join/?utm_source=ig`);
    await page.waitForURL((u) => u.pathname === PREFIX && u.search === "?utm_source=ig");
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
  });

  await check("?join=0 does not open the pop-up", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=0`);
    await settle(page);
    assert(!(await dialogOpen(page)), "dialog is open");
  });

  for (const width of [1440, 375]) {
    await check(`the Expeditions button replaces the Field Tester tag and opens Expeditions (${width} px)`, async () => {
      const page = await newPage({ width, height: 812 });
      await page.goto(base);
      const tags = await page.$$eval("header .ft-tag", (els) => els.map((e) => e.textContent.trim()));
      assert(!tags.includes("Field Tester"), `still shows: ${tags.join(", ")}`);
      assert(await page.isVisible("header .expeditions-link"), "button not visible");
      const navLinks = await page.$$eval("header .header-nav a", (as) => as.map((a) => a.textContent.trim()));
      assert(!navLinks.includes("Expeditions"), "Expeditions shown twice (nav and button)");
      await page.click("header .expeditions-link");
      await page.waitForURL((u) => u.pathname === `${PREFIX}expeditions/`);
    });
  }

  await check("on a phone the pop-up is a card over the home page, closed by tapping outside", async () => {
    const page = await newPage({ width: 375, height: 812 });
    await page.goto(`${base}?join=1`);
    await settle(page);
    const box = await page.$eval("#join-dialog", (d) => { const r = d.getBoundingClientRect(); return { top: r.top, left: r.left, right: r.right, bottom: r.bottom }; });
    assert(box.left >= 12 && box.right <= 375 - 12, `card fills the width: ${box.left}–${box.right}`);
    assert(box.top >= 12 && box.bottom <= 812 - 12, `card fills the height: ${box.top}–${box.bottom}`);
    await page.mouse.click(187, Math.max(4, box.top / 2));
    await settle(page);
    assert(!(await dialogOpen(page)), "tap outside did not close");
    const hero = await page.$eval(".hero-title", (h) => h.getBoundingClientRect().height > 0);
    assert(hero, "home page not shown");
  });

  for (const how of ["×", "Esc", "backdrop"]) {
    await check(`${how} closes the pop-up and focus returns to Join`, async () => {
      const page = await newPage();
      await page.goto(base);
      await page.click("header [data-join]");
      await settle(page);
      assert(await dialogOpen(page), "dialog not open");
      if (how === "×") await page.click("[data-join-close]");
      if (how === "Esc") await page.keyboard.press("Escape");
      if (how === "backdrop") await page.mouse.click(20, 450);
      await settle(page);
      assert(!(await dialogOpen(page)), "dialog still open");
      const focused = await page.evaluate(() => document.activeElement && document.activeElement.matches("header [data-join]"));
      assert(focused, "focus did not return to Join");
      const locked = await page.evaluate(() => document.documentElement.classList.contains("join-open"));
      assert(!locked, "page still scroll-locked");
    });
  }

  await check("refreshing after closing does not re-open it", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await page.keyboard.press("Escape");
    await page.reload();
    await settle(page);
    assert(!(await dialogOpen(page)), "dialog re-opened");
  });

  await check("Join opens the pop-up at 375 px", async () => {
    const page = await newPage({ width: 375, height: 812 });
    await page.goto(base);
    assert(await page.isVisible("header [data-join]"), "Join not visible");
    await page.click("header [data-join]");
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
    // Owner change (Dec 2026): a card with the page visible around it, not full screen.
    const width = await page.$eval("#join-dialog", (d) => d.getBoundingClientRect().width);
    assert(width >= 330 && width <= 351, `dialog width ${width}`);
  });

  await check("Join on Expeditions goes to the landing page with the pop-up open", async () => {
    const page = await newPage();
    await page.goto(`${base}expeditions/`);
    await page.click("header [data-join]");
    await page.waitForURL((u) => u.pathname === PREFIX);
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
  });

  await check("Tab never leaves the dialog, and the page behind can't scroll", async () => {
    const page = await newPage();
    await page.goto(base);
    await page.click("header [data-join]");
    await settle(page);
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "outside-document";
        return document.getElementById("join-dialog").contains(el) ? "inside" : el.outerHTML.slice(0, 80);
      });
      assert(where === "inside" || where === "outside-document", `focus escaped to ${where}`);
    }
    const overflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
    assert(overflow === "hidden", `html overflow is ${overflow}`);
  });

  await check("empty submit shows inline errors and sends nothing", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await page.click(".join-form .form-submit");
    await settle(page);
    const errors = await page.$$eval(".join-form .field-error", (els) => els.filter((e) => e.textContent.trim()).length);
    assert(errors === 3, `${errors} inline errors`);
    assert(page.formPosts.length === 0, "a request was sent");
  });

  async function fill(page) {
    await page.fill("#join-name", "Test Person");
    await page.fill("#join-email", "test@example.com");
    await page.check("#join-consent");
  }

  await check("a valid submit posts name and email (only) and shows the success state", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await fill(page);
    await page.click(".join-form .form-submit");
    await page.waitForSelector("[data-join-success]:not([hidden])");
    assert(page.formPosts.length === 1, `${page.formPosts.length} requests`);
    const body = page.formPosts[0];
    assert(/name="entry\.166510064"\r\n\r\nTest Person/.test(body), "name entry missing");
    assert(/name="entry\.908785507"\r\n\r\ntest@example\.com/.test(body), "email entry missing");
    assert(!/consent|website/.test(body), "consent or honeypot was sent");
    const joined = await page.evaluate(() => localStorage.getItem("ft_joined"));
    assert(joined === "1", "ft_joined not set");

    await page.goto(`${base}join/`);
    await page.waitForURL((u) => u.pathname === PREFIX);
    await settle(page);
    assert(!(await dialogOpen(page)), "join link auto-opened after joining");
    await page.click("header [data-join]");
    await settle(page);
    assert(await dialogOpen(page), "Join did not open after joining");
    assert(await page.isVisible(".join-form"), "form not shown on reopen");
  });

  await check("success Close scrolls to the program section", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await fill(page);
    await page.click(".join-form .form-submit");
    await page.waitForSelector("[data-join-success]:not([hidden])");
    await page.click("[data-join-done]");
    await settle(page);
    assert(!(await dialogOpen(page)), "still open");
    // Wait for the smooth scroll to finish, then expect the section just below the 52 px sticky header.
    let top = null;
    for (let i = 0; i < 30; i++) {
      const now = await page.$eval("#what", (el) => Math.round(el.getBoundingClientRect().top));
      if (now === top) break;
      top = now;
      await page.waitForTimeout(100);
    }
    assert(top >= 50 && top <= 56, `#what is at ${top}px (hidden under the header if < 52)`);
  });

  await check("a filled honeypot shows success and sends nothing", async () => {
    const page = await newPage();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await fill(page);
    await page.$eval("#join-website", (el) => { el.value = "http://spam.example"; });
    await page.click(".join-form .form-submit");
    await page.waitForSelector("[data-join-success]:not([hidden])");
    assert(page.formPosts.length === 0, "a request was sent");
  });

  await check("an offline submit shows the error and keeps the values", async () => {
    const page = await newPage({ form: "offline" });
    await page.goto(`${base}?join=1`);
    await settle(page);
    await fill(page);
    await page.click(".join-form .form-submit");
    await page.waitForFunction(() => document.querySelector(".join-form .form-error").textContent.trim() !== "");
    const message = await page.textContent(".join-form .form-error");
    assert(message.trim() === "That didn't send. Check your connection and try again.", message);
    assert((await page.inputValue("#join-name")) === "Test Person", "name lost");
    assert((await page.inputValue("#join-email")) === "test@example.com", "email lost");
    assert(await page.isEnabled(".join-form .form-submit"), "button still disabled");
  });

  await check("a submit that never answers gives up after 15 s with the error", async () => {
    const page = await newPage({ form: "hang" });
    await page.clock.install();
    await page.goto(`${base}?join=1`);
    await settle(page);
    await fill(page);
    await page.click(".join-form .form-submit");
    await page.clock.runFor(16000);
    await page.waitForFunction(() => document.querySelector(".join-form .form-error").textContent.trim() !== "", null, { timeout: 5000 });
    assert(await page.isEnabled(".join-form .form-submit"), "button still disabled");
    assert((await page.inputValue("#join-email")) === "test@example.com", "email lost");
  });

  await check("after joining, Join on Expeditions still opens the pop-up", async () => {
    const page = await newPage();
    await page.addInitScript(() => localStorage.setItem("ft_joined", "1"));
    await page.goto(`${base}expeditions/`);
    await page.click("header [data-join]");
    await page.waitForURL((u) => u.pathname === PREFIX);
    await settle(page);
    assert(await dialogOpen(page), "dialog not open");
    assert(new URL(page.url()).search === "", `join left in URL: ${page.url()}`);
  });

  await check("Invite a friend copies the /join/ link", async () => {
    const page = await newPage();
    await page.goto(base);
    await page.click("[data-invite]");
    await settle(page);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert(copied === `${base}join/`, `copied ${copied}`);
    assert((await page.textContent(".invite-btn-label")).trim() === "Link copied", "no confirmation");
  });

  await check("without JavaScript, Join opens the Google Form", async () => {
    const page = await newPage({ javaScriptEnabled: false });
    await page.goto(base);
    const href = await page.getAttribute("header [data-join]", "href");
    assert(href.startsWith("https://docs.google.com/forms/d/e/") && href.endsWith("/viewform"), href);
  });

  console.log("Old URLs and redirects");

  await check("seamount-field-tester-welcome.html?join=1#new redirects with the pop-up open", async () => {
    const page = await newPage();
    await page.goto(`${base}seamount-field-tester-welcome.html?join=1#new`);
    await page.waitForURL((u) => u.pathname === PREFIX);
    await settle(page);
    assert(page.url() === `${base}#new`, `url is ${page.url()}`);
    assert(await dialogOpen(page), "dialog not open");
  });

  await check("seamount-field-tester-welcome.html redirects to the landing page", async () => {
    const page = await newPage();
    await page.goto(`${base}seamount-field-tester-welcome.html`);
    await page.waitForURL((u) => u.pathname === PREFIX);
    await settle(page);
    assert(!(await dialogOpen(page)), "dialog open");
  });

  await check("seamount-expeditions.html redirects to /expeditions/", async () => {
    const page = await newPage();
    await page.goto(`${base}seamount-expeditions.html`);
    await page.waitForURL((u) => u.pathname === `${PREFIX}expeditions/`);
  });

  await check("redirects work without JavaScript (meta refresh)", async () => {
    const page = await newPage({ javaScriptEnabled: false });
    await page.goto(`${base}join/`);
    await page.waitForURL((u) => u.pathname === PREFIX && u.search === "?join=1");
  });

  console.log("Expeditions");

  const vallandry = `${base}expeditions/vallandry-2026-09/`;

  await check("the index shows one window per expedition, newest first; nav shows 2026", async () => {
    const page = await newPage();
    await page.goto(`${base}expeditions/`);
    const wins = await page.$$eval(".win", (as) => as.map((a) => [a.dataset.slug, a.getAttribute("href"), a.querySelector("img").getAttribute("loading")]));
    assert(wins.length === 4, `${wins.length} windows`);
    assert(wins[0][2] === "eager" && wins.slice(1).every((w) => w[2] === "lazy"), wins.map((w) => w[2]).join());
    assert(wins.every(([slug, href]) => href === `${PREFIX}expeditions/${slug}/`), "window links");
    const years = await page.$$eval(".header-nav a", (as) => as.map((a) => [a.textContent.trim(), a.getAttribute("href")]));
    assert(years.join() === "2026,#year-2026", years.join());
  });

  await check("an old #slug link opens that expedition's own page", async () => {
    const page = await newPage();
    await page.goto(`${base}expeditions/#vallandry-2026-09`);
    await page.waitForURL((u) => u.pathname === `${PREFIX}expeditions/vallandry-2026-09/`);
  });

  await check("choosing a window zooms in and opens its page; All expeditions comes back out", async () => {
    const page = await newPage();
    await page.goto(`${base}expeditions/`);
    await page.click('.win[data-slug="vallandry-2026-09"]');
    await page.waitForURL((u) => u.pathname === `${PREFIX}expeditions/vallandry-2026-09/`, { timeout: 5000 });
    await page.waitForTimeout(2000);
    const shown = await page.$eval(".ch-body", (b) => getComputedStyle(b).opacity);
    assert(shown === "1", `notes opacity ${shown}`);
    await page.click("header [data-chamber-back]");
    await page.waitForURL((u) => u.pathname === `${PREFIX}expeditions/`, { timeout: 5000 });
    await page.waitForTimeout(1600);
    const state = await page.$eval(".chambers-page", (m) => getComputedStyle(m).transform);
    assert(state === "none", `index still zoomed: ${state}`);
    assert(await page.$(".through") === null, "photo layer left on the index");
    assert(!(await page.$eval("html", (h) => h.classList.contains("through-in"))), "cover left on");
    assert(page.errors.length === 0, page.errors.join());
  });

  await check("Vallandry's page: the hero loads eagerly with a 2400 px file; 4 journal photos load lazily", async () => {
    const page = await newPage();
    await page.goto(vallandry);
    const hero = await page.$eval(".ch-hero img", (i) => [i.getAttribute("loading"), i.getAttribute("srcset")]);
    assert(hero[0] === "eager", `hero loading ${hero[0]}`);
    assert(/-2400\.jpeg 2400w/.test(hero[1]), "no 2400 px candidate");
    // The first block shows the hero photo, so it keeps its words only.
    const loading = await page.$$eval("#vallandry-2026-09 img", (imgs) => imgs.map((i) => i.getAttribute("loading")));
    assert(loading.length === 4 && loading.every((l) => l === "lazy"), loading.join());
    const numbers = await page.$$eval(".stamp-n", (ns) => ns.map((n) => n.textContent));
    assert(numbers.join() === "01,02,03,04", numbers.join());
  });

  await check("every photo on an expedition's page and the index actually loads", async () => {
    for (const url of [`${base}expeditions/`, vallandry]) {
      const page = await newPage();
      await page.goto(url);
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      });
      await page.waitForTimeout(800);
      // Page photos only: the lightbox's own <img> has no src until it opens.
      const imgs = "main img:not(.lb-img)";
      const broken = await page.$$eval(imgs, (list) => list.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.alt || i.src));
      assert(broken.length === 0, `${url} not loaded: ${broken.join(", ")}`);
      assert((await page.$$(imgs)).length === (url === vallandry ? 5 : 4), `${url}: photos not found`);
    }
  });

  console.log("Lightbox");

  const lb = (page) => page.$eval("#lightbox", (d) => ({
    open: d.open,
    src: d.querySelector(".lb-img")?.getAttribute("src") || "",
    alt: d.querySelector(".lb-img")?.alt || "",
    caption: d.querySelector(".lb-text").textContent,
    count: d.querySelector(".lb-count").textContent,
  }));
  const sectionAlts = (page) => page.$$eval("#vallandry-2026-09 .photo-btn img", (imgs) => imgs.map((i) => i.alt));
  async function openFirst(page) {
    await page.goto(vallandry);
    await page.click("#vallandry-2026-09 .photo-btn >> nth=0");
    await settle(page);
  }

  await check("clicking a photo opens the lightbox at the 2400 px file with its caption", async () => {
    const page = await newPage();
    await openFirst(page);
    const alts = await sectionAlts(page);
    const state = await lb(page);
    assert(state.open, "lightbox not open");
    assert(/-2400\.jpeg$/.test(state.src), `src ${state.src}`);
    assert(state.alt === alts[0] && state.caption === alts[0], `caption ${state.caption}`);
    assert(state.count === `1 / ${alts.length}`, `count ${state.count}`);
    const loaded = await page.$eval("#lightbox .lb-img", (i) => new Promise((ok) => (i.complete ? ok(i.naturalWidth) : i.addEventListener("load", () => ok(i.naturalWidth)))));
    assert(loaded === 2400, `natural width ${loaded}`);
    assert(page.errors.length === 0, page.errors.join());
  });

  await check("next and previous stay within the expedition (arrows, keys, ends)", async () => {
    const page = await newPage();
    await openFirst(page);
    const alts = await sectionAlts(page);
    await page.keyboard.press("ArrowLeft");
    assert((await lb(page)).caption === alts[0], "moved before the first photo");
    await page.keyboard.press("ArrowRight");
    assert((await lb(page)).caption === alts[1], "ArrowRight");
    await page.click("#lightbox [data-lb-next]");
    assert((await lb(page)).caption === alts[2], "next button");
    await page.click("#lightbox [data-lb-prev]");
    assert((await lb(page)).caption === alts[1], "prev button");
    await page.keyboard.press("ArrowLeft");
    for (let i = 0; i < alts.length + 2; i++) await page.keyboard.press("ArrowRight");
    const last = await lb(page);
    assert(last.caption === alts[alts.length - 1] && last.count === `${alts.length} / ${alts.length}`, `past the end: ${last.count}`);
  });

  await check("× and Esc close the lightbox and return focus to the photo", async () => {
    const page = await newPage();
    await openFirst(page);
    await page.click("#lightbox [data-lb-close]");
    assert(!(await lb(page)).open, "× did not close");
    await page.focus("#vallandry-2026-09 .photo-btn >> nth=1");
    await page.keyboard.press("Enter");
    await settle(page);
    assert((await lb(page)).open, "Enter did not open");
    await page.keyboard.press("Escape");
    await settle(page);
    assert(!(await lb(page)).open, "Esc did not close");
    const focused = await page.evaluate(() => {
      const all = [...document.querySelectorAll("#vallandry-2026-09 .photo-btn")];
      return all.indexOf(document.activeElement);
    });
    assert(focused === 1, `focus on photo ${focused}`);
  });

  await check("swiping left and right changes photo; a tap outside the photo closes", async () => {
    const page = await newPage({ width: 375, height: 812 });
    await openFirst(page);
    const alts = await sectionAlts(page);
    const swipe = async (from, to) => {
      await page.mouse.move(from, 400);
      await page.mouse.down();
      await page.mouse.move((from + to) / 2, 402);
      await page.mouse.move(to, 404);
      await page.mouse.up();
      await settle(page);
    };
    await swipe(300, 100);
    assert((await lb(page)).caption === alts[1], "swipe left did not go next");
    assert((await lb(page)).open, "swipe closed the lightbox");
    await swipe(100, 300);
    assert((await lb(page)).caption === alts[0], "swipe right did not go back");
    await swipe(200, 230);
    assert((await lb(page)).caption === alts[0], "a 30 px drag changed photo");
    await page.mouse.click(187, 20);
    await settle(page);
    assert(!(await lb(page)).open, "tap outside did not close");
  });

  console.log("Rotunda");

  await check("on a phone, a light swipe turns to the next photo and a tiny nudge settles back", async () => {
    const page = await newPage({ width: 412, height: 839, touch: true });
    await page.goto(base);
    await settle(page);
    const ring = await page.evaluate(() => {
      const s = document.querySelector(".rotunda");
      return { top: s.getBoundingClientRect().top + scrollY, step: (s.offsetHeight - innerHeight) / 2 };
    });
    const photo = async () => ((await page.evaluate(() => scrollY)) - ring.top) / ring.step;
    const at = async (i) => {
      await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), Math.round(ring.top + i * ring.step));
      await page.waitForTimeout(600);
    };
    const cdp = await page.context().newCDPSession(page);
    const swipe = async (dy) => {
      const x = 200, y0 = dy > 0 ? 650 : 250;
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
      for (let i = 1; i <= 8; i++) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 - (dy * i) / 8 }] });
        await page.waitForTimeout(16);
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(1800);
    };
    const near = async (i, what) => {
      const p = await photo();
      assert(Math.abs(p - i) < 0.02, `${what}: at ${p.toFixed(2)}, expected photo ${i + 1}`);
    };
    await at(0);
    await swipe(120);
    await near(1, "light swipe from photo 1");
    await swipe(120);
    await near(2, "light swipe from photo 2");
    await swipe(-120);
    await near(1, "light swipe back from photo 3");
    await at(1);
    await swipe(30);
    await near(1, "tiny nudge from photo 2");
  });

  console.log("Accessibility (axe-core, report only)");
  const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
  for (const [label, url, prep] of [
    ["landing", base, null],
    ["landing with pop-up", `${base}?join=1`, null],
    ["expeditions", `${base}expeditions/`, null],
    ["expedition page", `${base}expeditions/vallandry-2026-09/`, null],
    ["expedition page with lightbox", `${base}expeditions/vallandry-2026-09/`, async (page) => { await page.click(".photo-btn >> nth=1"); await settle(page); }],
    ["privacy", `${base}privacy/`, null],
  ]) {
    const page = await newPage();
    await page.goto(url);
    await settle(page);
    if (prep) await prep(page);
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
      return r.violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length})`);
    });
    console.log(`  ${label}: ${violations.length ? violations.join("; ") : "no violations"}`);
  }

  await browser.close();
  server.close();
  const failed = results.filter(([ok]) => !ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
