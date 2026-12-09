# Verification of brand compositions and supplier claims (market, yarn and fibre notes), checked 9 Dec 2026

Scope: claims about brands and suppliers in `evidence_and_market.md` (§1, §2, §4, §5), `yarn_engineering.md` (§2, §3, §4, §7) and `fibres.md` (§1, §2, §5, §6), checked against the brand's or supplier's own page. All pages were read on **9 Dec 2026** with plain HTTP requests from this session.

Access record. Each verdict depends on this.
- **Readable:** www.icebreaker.com (na.icebreaker.com returned the site's 404 page for the URL in the notes, then served normally), satisfyrunning.com (an anti-bot page on the first try, readable on a plain retry), nuyarn.com and www.wool.com.
- **Blocked by Cloudflare (403 "Attention Required") on both tries:** www.tencel.com and b2b.tencel.com. I did not try to get around the challenge. **No Lenzing/TENCEL claim could be checked on Lenzing's own site.**
- **Blocked by the session network proxy (no connection):** smartwool.com, allbirds.com, blackdiamondequipment.com, rapha.cc, iffleyroad.com, monsroyale.com, ortovox.com, unknownrunner.com, unknownrunner.run, woolmark.com, lenzing.com, a.storyblok.com (Lenzing PDF host), tencel.com (no www), api.crossref.org. mdpi.com returned 403.
- WebFetch could not resolve any of these hosts either.

Verdict key: **confirmed** (the brand/supplier page says the same thing) · **corrected** (the brand/supplier page says something different) · **not found** (the page was read but does not contain the claim) · **blocked** (the page could not be read).

## Brand product compositions (evidence_and_market.md §4 table, §5)

### Takeaway
Icebreaker's Cool-Lite running tops are all 60% TENCEL lyocell / 40% merino. That is confirmed for six current styles, but the notes' product URL is dead, and "125" is Icebreaker's warmth-system number, not a fabric weight. Satisfy no longer sells a 100% merino CloudMerino tee. The current tee and long tee are "CloudMerino 66", 73% merino / 27% Nylon 66 according to the product pages, while Satisfy's own program page says 29% Nylon 66. 100% merino CloudMerino survives only in beanies and liner gloves. Nuyarn's own site confirms that the Unknown Runner Courser fabric is Nuyarn at 115 gsm, but not the 63/29/8 split. Every other brand in scope (Smartwool, Allbirds, Black Diamond, Mons Royale, Ortovox, Rapha, Iffley Road, Unknown Runner) was blocked and remains unverified.

### Cited Findings

**Icebreaker** (product names exactly as in the page titles)
- Claim in the notes: "Icebreaker Merino Blend 125 Cool-Lite Speed SS Tee: 60% TENCEL lyocell, 40% merino wool (excl. decoration)", from the URL `na.icebreaker.com/.../men-merino-blend-125-cool-lite-speed-ss-tee-ib0a56wa0gp`. **Verdict: composition confirmed. The URL is stale:** it now returns the site's 404 page. The current pages are:
  - "Men's 125 Cool-Lite™ Merino Blend Speed T-Shirt", style IB0A56WA001: "60% TENCEL™ Lyocell, 40% merino wool, exclusive of decoration"; product weight M = 128 g; merino fibre micron 18.9 µ; "Good for: Running, Hiking". — [Icebreaker](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-speed-short-sleeve-t-shirt-ib0a56wa001)
  - "Men's Merino Blend 125 Cool-Lite™ Speed Short Sleeve Tee", style IB0A56WA580: "60% Tencel lyocell, 40% merino wool exclusive of decoration"; M = 130 g. — [Icebreaker](https://www.icebreaker.com/en-us/products/mens-merino-blend-125-cool-lite-speed-short-sleeve-tee-ib0a56wa580)
  - "Women's Merino Blend 125 Cool-Lite™ Speed Short Sleeve Tee", style IB0A577L733: 60% Tencel lyocell / 40% merino; M = 100 g. — [Icebreaker](https://www.icebreaker.com/en-us/products/womens-merino-blend-125-cool-lite-speed-short-sleeve-tee-ib0a577l733)
- Claim in the notes: "the '125' name and 150 gsm figure conflict; verify". **Verdict: corrected/clarified.** On the product pages, "125" is Icebreaker's **"Warmth system"** level (the scale runs 75 / 125 / 150 / 200 / 260 / 300 / 460+), listed next to fibre micron. The Icebreaker pages give no g/m² fabric weight, only garment weight (M = 128–130 g, men's Speed). The 150 g/m² figure comes from a retailer and is still unverified. — same pages as above.
- Other Cool-Lite running tops, all **60% TENCEL™ Lyocell / 40% merino wool**, merino micron 18.9 µ:
  - Men's 125 Cool-Lite™ Merino Blend Sphere III T-Shirt (IB0A56ZM001, M = 150 g) — [link](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-sphere-short-sleeve-t-shirt-ib0a56zm001)
  - Men's 125 Cool-Lite™ Merino Blend Sphere III Long Sleeve T-Shirt (IB0A56ZL001, M = 206 g) — [link](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-sphere-long-sleeve-t-shirt-ib0a56zl001)
  - Women's 125 Cool-Lite™ Merino Blend Sphere III T-Shirt (IB0A56ZO001, S = 119 g) — [link](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-sphere-short-sleeve-t-shirt-ib0a56zo001)
  - Women's 125 Cool-Lite™ Merino Blend Sphere III Tank (IB0A56ZQ001, S = 119 g as listed) — [link](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-sphere-tank-ib0a56zq001)
- Related Icebreaker running tops (not in the notes, useful benchmarks):
  - Men's 125 ZoneKnit™ Merino Blend Energy Wind T-Shirt: 60% TENCEL lyocell / 40% merino, M = 136 g. — [link](https://www.icebreaker.com/en-us/products/merino-blend-125-zoneknit-energy-wind-short-sleeve-t-shirt-ib0a56w700o)
  - Men's 150 MerinoFine™ Ace T-Shirt: **100% merino wool**, 17.5 µ, OTW® spinning, ZQ+ NZ merino, M = 129 g, "Good for: Running". This is a 100%-natural running tee from a major brand, which the notes did not list. — [link](https://www.icebreaker.com/en-us/products/150-merinofine-ace-short-sleeve-t-shirt-ib0a56x8001)
  - Icebreaker seamless: Men's Merino Blend 260 ZoneKnit™ Seamless Long Sleeve Crewe Thermal Top is 39% merino / 36% TENCEL lyocell / 19% nylon / 5% elastane / 1% polypropylene, M = 280 g, running-tagged. This is another seamless example that depends on nylon and elastane. — [link](https://www.icebreaker.com/en-us/products/merino-blend-260-zoneknit-seamless-long-sleeve-crewe-thermal-top-ib0a571h001)
- The notes' inference that Cool-Lite is "not seamless" is consistent with the pages: the Cool-Lite tops are not described as seamless. The seamless items carry the "ZoneKnit Seamless" name.

**Satisfy CloudMerino**
- Claim in the notes: "updated (about early 2025): 73% wool, 27% PA (Cordura)" [SOCIAL]. **Verdict: corrected in part.** The current product pages say **"CloudMerino™ / Origin Japan – 73% Merino wool – 27% Nylon 66"**. They describe the product as "CloudMerino™ 66 T-Shirt", reinforced with **Nylon 66**. **Cordura is not mentioned** on the pages read. Men's CloudMerino™ 66 T-Shirt; women's CloudMerino™ 66 T-Shirt: 86 g in size S, EUR 280; CloudMerino™ 66 Long Tee: 120 g in size M, EUR 320. — [men's tee](https://satisfyrunning.com/products/cloudmerino-66-t-shirt-sunbleached-black); [women's tee](https://satisfyrunning.com/products/cloudmerino-t-shirt-womens-sun-bleached-falcon); [Long Tee](https://satisfyrunning.com/products/cloudmerino-66-long-tee-thermogrey)
- **Internal inconsistency on Satisfy's own site:** the CloudMerino Program page says "In the T-Shirt and Long Tee, **29% Nylon 66** joins the knit", while the three product pages say 27%. Cite the product-page care-label figure (27%) and flag the conflict. — [CloudMerino Program](https://satisfyrunning.com/pages/cloudmerino-program)
- Claim in the notes: "original: 100% merino ('Merino Optimo')". **Verdict: confirmed as a construction, but no longer offered as a tee.** The program page says the program "splits into two constructions. **100% merino for the extremities**, and CloudMerino™ 66 reinforced with Nylon 66 fibers for long-distance resilience". It also says "the Beanie and Liner Gloves stay pure", and calls the 100% version "100% Merino Optimo Wool, developed in Japan". The CloudMerino collection page lists only "66" tees and long tees plus 100% beanies and gloves. The page I read did not give the date the 100% tee was dropped. — [CloudMerino Program](https://satisfyrunning.com/pages/cloudmerino-program); [CloudMerino collection](https://satisfyrunning.com/collections/cloudmerino)
- Additional Satisfy specifications (brand claims): both constructions use "16μ" merino; knit in Japan "by a mill founded in 1964" at 16–18 gauge; fabric "100 g/m², against 150 to 200 for standard merino"; non-mulesed wool. Satisfy's own durability results for the 66 fabric: pilling 4.5/5 after "7,200 turns"; surface held for 2,000 abrasion rubs; snag 3/5 lengthwise and 4/5 across over 600 cycles. No test standard or laboratory is named. — [CloudMerino Program](https://satisfyrunning.com/pages/cloudmerino-program)
- The notes put the original 100% tee at "about 110 g garment, about US$300". **Not checkable:** that product is no longer listed. The current 66 tee is EUR 280 and the long tee EUR 320.

**Smartwool Active Ultralite Short Sleeve (53% merino / 47% TENCEL lyocell)** — **blocked**. smartwool.com could not be reached through the proxy. The claim stays at search-extract level.

**Unknown Runner Courser** — **brand page blocked.** Nuyarn's own media release confirms that Unknown Runner's "debut Courser Collection" uses Nuyarn fabric at **115 gsm**, that Unknown Runner is based in Flagstaff, Arizona, and that Textile World named the Nuyarn x Unknown Runner fabric "Quality Fabric of the Month" in September (year not shown in the text I extracted). The release gives **no fibre percentages**, so "63% merino, 29% polyester, 8% nylon" is **not confirmed**. A polyester share would be unusual for a Nuyarn yarn (merino drafted around a nylon filament). That makes the 63/29/8 figure suspect: it may belong to a different product on the ultrarunning.com page. The brand's domain is unknownrunner.run (blocked). — [Nuyarn x Unknown Runner release](https://nuyarn.com/mediareleases/ultralight-merino-for-trail-running-nuyarn-x-unknown-runner/)

**Black Diamond Rhythm Tee** — **blocked** (blackdiamondequipment.com). Nuyarn's home page lists Black Diamond among its brand partners, which supports a Nuyarn link but does not identify the product or give its composition. — [nuyarn.com](https://nuyarn.com/)

**Allbirds Natural Run Tee** — **blocked** (allbirds.com). Allbirds NZ is also on Nuyarn's partner list. — [nuyarn.com](https://nuyarn.com/)

**Mons Royale (Ascender, Solace, Bella), Ortovox 230 Competition, Rapha, Iffley Road** — **blocked**. No brand page could be read. The compositions in the notes remain retailer-sourced (Bike24, Snowleader) or "not found".

### Inferences
- The notes' claim that "Icebreaker Cool-Lite Speed is the highest-natural-content running reference with no synthetics" holds for the whole current Cool-Lite family. But Icebreaker's own 150 MerinoFine Ace T-Shirt (100% merino, tagged for running) is a higher-natural-content, all-wool benchmark that the notes miss.
- Satisfy's move from 100% merino to a merino/Nylon 66 tee is now documented on the brand's own site, so the [SOCIAL] source is no longer needed for the fact of the change. It is still needed for the "holes" motive, which Satisfy frames only as "long-distance resilience".

### Gaps
- Smartwool, Allbirds, Black Diamond, Mons Royale, Ortovox, Rapha, Iffley Road and Unknown Runner compositions could not be checked because their sites are not on this session's network allowlist. Only allowing these hosts would fix this.
- Icebreaker gives no g/m² fabric weight for Cool-Lite.
- The 27% vs 29% Nylon 66 conflict for Satisfy can only be settled by Satisfy.

## Nuyarn: test results, testers, nylon share, licensing/MOQ (yarn_engineering.md §2, §7; evidence_and_market.md §4)

### Takeaway
Nuyarn's own site confirms the headline figures: 5x faster drying, 123,333 Martindale rubs against 14,000–18,000, 8.8x durability, 35% more volume, and 85% more elasticity. It also confirms that the testers were AgResearch (NZ) and Intertek Vietnam, against "conventional ring spun 100% merino". The site names the company as TMC Ltd (NZ), with founder and CEO Andy Wynne, not "Pricenomics/Levin". It gives no nylon percentage, no licensing terms and no MOQ.

### Cited Findings (all from [nuyarn.com](https://nuyarn.com/), read 9 Dec 2026, unless noted)
- **Who tested: confirmed.** "The following performance claims are based on independent tests carried out by Intertek® Vietnam and AgResearch, New Zealand, when equivalent amounts of Nuyarn® … is compared to conventional ring spun 100% merino." The footer says the same and specifies "generic Nuyarn® Merino fabric" against "conventional ring spun 100% merino fabric". So the Main Divide retailer wording "ring/core-spun" is **not** what Nuyarn says. The notes rightly flagged it as inconsistent.
- **Drying: confirmed.** "5x FASTER DRYING". The home page states it flatly. The Unknown Runner release says "dries **up to** 5x faster than conventional ring-spun merino". — [release](https://nuyarn.com/mediareleases/ultralight-merino-for-trail-running-nuyarn-x-unknown-runner/)
- **Martindale: confirmed.** "Nuyarn® Merino lasted to 123,333 rubs before the first sign of breakdown. Whereas traditionally spun merino lasts around 14,000-18,000 rubs before a hole appeared", hence "8.8x MORE DURABLE". The page does not say which test laboratory produced which figure.
- **Elasticity (not in the notes):** "85% MORE ELASTICITY … stretch that returns to 100% of its original shape", positioned as removing the need for elastane.
- **Other figures on the site:** "35% MORE VOLUME AND AERATION" (the notes say "35% more loft or aeration": **confirmed**); "35% MORE THERMAL RETENTION"; "53% MORE AIR RESISTANT"; "120% STRONGER SEAMS" (8 kg vs 3 kg). The section headed "50% GREATER BURST STRENGTH" says "50% increased tensile strength" in its body text, so the site mixes up burst and tensile. The same section claims "less pilling and fewer holes", but gives no pilling figure. The notes' statement that no separate pilling measurement was found is **confirmed**.
- **Construction: confirmed.** Nuyarn "drafts wool fibres along a high performance filament resulting in two ply yarns … It is not ring spun. It is not core spun. Nuyarn® is a twist-free spinning technology." The Unknown Runner release names the filament as **nylon**. The home page adds that Nuyarn offers "performance filaments that are natural, recycled, biodegradable or newly innovated", so the carrier is **not always nylon**. The notes do not cover this. The site also says Nuyarn spins "16.7x faster", uses "30% less raw materials", and that all of its wool, yarn and fabric is RWS-certified.
- **Nylon share: not disclosed.** No nylon % appears on the home page or in the Unknown Runner release. The release says Nuyarn fabrics "have been made as light as 95 gsm". The notes' statement that the share is not disclosed is **confirmed**.
- **Licensing/MOQ: not found.** The only route on the site is a contact form, with subject options "Request for Nuyarn assets", "Adding Nuyarn to your products", "Media Enquiry" and "Technical Enquiry". No licensing terms, licensees' spinner list or minimum order appear. The notes' statement that there are no public Nuyarn MOQs is **confirmed**.
- **Company identity: corrected.** The site says "Herculan, Nuyarn and their respective logos are registered Trademarks of TMC Ltd, New Zealand", and introduces "Andy Wynne, CEO of TMC Ltd. & Founder of Nuyarn®". The notes say "created by Pricenomics/Levin". I found nothing on nuyarn.com that supports "Pricenomics", so the notes should be changed to TMC Ltd (NZ). I did not verify the "Levin" location on the site.
- **Brand partners listed (relevant to §4):** Allbirds NZ, Black Diamond, Ibex, Kathmandu, The North Face NZ, Castelli, Minus33, Montbell, Swazi, Trew, Walter Sky, Artilect, KUIU, Le Chameau and others. Awards cited: ISPO Award 2022 for Odlo X-Alp PW 115 Trail Running T-Shirt and Odlo Revelstoke PW 150, ISPO 2022 for Lé Bent Feathertop, and Fast Company's "6th Most Innovative Manufacturing Company 2022" for TMC.
- The date of the Textile World coverage cited in the notes (Jan 2023) could not be re-checked; textileworld.com was not tried and is not on the allowlist.

### Inferences
- These figures are TMC's own marketing, based on tests it commissioned. The site gives no report numbers, test standards, fabric specifications or nylon content. The notes' "[Est] treat as supplier-commissioned and unverified" stays correct.

### Gaps
- The AgResearch and Intertek report details, the nylon %, the licensing model and the MOQ are not public on nuyarn.com. A direct enquiry is needed.

## Lenzing / TENCEL: A100, LF, LUXE, property figures, naming licence (fibres.md §1, §5, §6; yarn_engineering.md §3, §4)

### Takeaway
Nothing could be verified on Lenzing's own pages. www.tencel.com and b2b.tencel.com returned Cloudflare 403 challenges on both tries, and lenzing.com and the storyblok and tencel.com PDF hosts were blocked by the proxy.

### Cited Findings
- TENCEL A100 "non-fibrillating" and LF "low-fibrillation … recommended for knits", from the Lenzing claim-proof snapshot PDF (a.storyblok.com): **blocked**.
- TENCEL LUXE launch year, brochure, filament counts/dtex, sportswear or seamless use, and the Sidonios Tech x TENCEL LUXE ISPO Award 2022 page (b2b.tencel.com): **blocked**. Also note an internal inconsistency between the notes: fibres.md says LUXE launched in **2017** (citing Textile World 2017), while yarn_engineering.md says "launch c. 2019". This is unresolved; Lenzing's own page is needed.
- Lyocell tenacity (34–36 wet / 40–42 dry cN/tex) and regain (~11–13%): only secondary sources are cited. Lenzing's data pages are **blocked**, so these remain unverified.
- Rules for using the TENCEL™ name or licence (e.g. fibre-content thresholds, the B2B licensing/hangtag programme): **blocked**. Nothing confirmed.
- One indirect data point: Icebreaker's product pages write "TENCEL™ Lyocell" with the ™ on most styles, but two Speed Tee pages write "Tencel lyocell" without it. This only shows brand usage, not Lenzing's rules. — [Icebreaker Speed Tee IB0A56WA580](https://www.icebreaker.com/en-us/products/mens-merino-blend-125-cool-lite-speed-short-sleeve-tee-ib0a56wa580)

### Gaps
- Every Lenzing/TENCEL question is open. To check them, www.tencel.com and b2b.tencel.com need to serve this session without a Cloudflare challenge, or lenzing.com and a.storyblok.com need to be allowed.

## Woolmark / AWI (wool.com): dynamic breathability, odour, fibre diameter (evidence_and_market.md §1, §2; fibres.md §2)

### Takeaway
The AWI release confirms the 2025 "dynamic breathability" programme. AWI commissioned it, North Carolina State University led it over four years (a 3-year PhD followed by targeted research), and it included human climate-chamber trials on 100% merino base layers. The AWI pages **name no authors and give no sample size**. They do link the peer-reviewed papers, including the Ergonomics DOI 10.1080/00140139.2023.2281272 that the notes suspected was the basis, so that link is now **confirmed**.

### Cited Findings
- Claim in the notes: "authors, journal and n are unconfirmed". **Verdict: partly resolved.**
  - **Who:** "Australian Wool Innovation has commissioned a major research project"; "A major four-year research program led by North Carolina State University". — [AWI news, URL slug dynamic-breathability-jun25](https://www.wool.com/news-events/news/dynamic-breathability-jun25/)
  - **Design:** "Human trials in a climate-controlled chamber found all fibres performed similarly during the activity phase, but only wool performed well across both activity and rest phases". The garments were "100% Merino wool base-layer garments", and the activities were described as stop-go sports (cycling, rock climbing, hiking, golf). The release gives **no number of participants** and **no author names**. — same page
  - **Figures claimed:** moisture buffering "96% better … than polyester, 45% better than cotton, 26% better than viscose". Merino "absorbs up to one third of its weight in moisture vapour without feeling wet". The CEO quote is from John Roberts (AWI CEO). — same page
  - **Papers linked by AWI as the peer-reviewed basis:**
    - "Clothing impact on post-exercise comfort: skin-clothing physiology in transient environment" — [Ergonomics, DOI 10.1080/00140139.2023.2281272](https://www.tandfonline.com/doi/full/10.1080/00140139.2023.2281272)
    - "The Exothermic Effects of Textile Fibers during Changes in Environmental Humidity" — [Fibers 11(5):47, MDPI](https://www.mdpi.com/2079-6439/11/5/47)
    - "A new approach to demonstrate the exothermic behavior of textiles by using a thermal manikin" (named, but no link captured)

    AWI's fibre-advocacy page says the work comprises "a 3-year PhD project, followed by several years of targeted research at North Carolina State University", producing "four journal papers" and a test-method proposal for **ASTM and AATCC**. — [AWI news](https://www.wool.com/news-events/news/dynamic-breathability-jun25/); [AWI Fibre Advocacy](https://www.wool.com/on-farm-research/fibre-advocacy/)
  - I could not open the papers to get authors or n: mdpi.com returned 403, and crossref and tandfonline were not reachable. The notes' **[BRAND/industry-funded]** flag is confirmed: AWI says it commissioned and funded the work.
- **Odour (wool.com):** AWI's Fibre Advocacy page says a study of polyester/wool blends found wool had "the highest odour sorption capacity among all the test fabrics". It says "fabrics containing 20% wool had substantially reduced odour intensity compared to 100% polyester" at low body-odour levels, and that 100% wool sorbed more than the blends at higher levels. The page headline is "Wearing Wool is Proven to Reduce and Eliminate Body Odour". This partly answers the gap the notes list as "no dose-response study of odour against merino %". It is an AWI-promoted wool/polyester blend study. The page links one SAGE paper ([TRJ DOI 10.1177/0040517518801183](https://journals.sagepub.com/doi/abs/10.1177/0040517518801183)) behind a "READ THE RESEARCH PAPER" button. The same button text also appears after the itch/prickle paragraph, so I could not tell from the HTML whether this DOI is the odour paper. Verify before citing. — [AWI Fibre Advocacy](https://www.wool.com/on-farm-research/fibre-advocacy/)
- **Prickle (wool.com):** AWI says itch and prickle are caused by "the large diameter of the fibres, and not due to the fibre type". This is consistent with fibres.md §2. — [AWI Fibre Advocacy](https://www.wool.com/on-farm-research/fibre-advocacy/)
- **Fibre diameter categories:** **not found on wool.com** in the pages read. The site header shows only AWEX market indicator prices by micron (16.5, 17, 18, 19, 20, 21, 26, 28, 30 µm), not category definitions. The notes' Woolmark AK-3 (Merino Ultrafine ≤17.75 µm) and AK-4 (Australian Merino ≤19.75 µm) specifications are on woolmark.com, which was **blocked**, so they remain unverified this session.

### Inferences
- The notes' cautious framing of the Woolmark study as an industry-funded thermoregulation claim with unknown n is still right. The AWI release itself concedes that "all fibres performed similarly during the activity phase". This matches the notes' wider conclusion that wool's advantage is transient (the rest/after-chill phase), not during exertion.

### Gaps
- The authors and sample size for the NC State human trials need the Ergonomics paper. tandfonline.com and mdpi.com were not readable here.
- The Woolmark AK-3 and AK-4 diameter categories need woolmark.com, which was blocked.

## Corrections to apply to the notes (summary)
1. **evidence_and_market.md §4, Icebreaker row:** replace the dead na.icebreaker.com URL with the [current IB0A56WA001 page](https://www.icebreaker.com/en-us/products/merino-blend-125-cool-lite-speed-short-sleeve-t-shirt-ib0a56wa001). Explain that "125" is Icebreaker's warmth-system level, not gsm. Add the garment weight (M = 128 g men's, 100 g women's) and the 18.9 µ merino. Add the Sphere III tee, long sleeve and tank and the ZoneKnit Energy Wind tee (all 60/40 lyocell/merino), and the **150 MerinoFine Ace T-Shirt (100% merino, running)**.
2. **evidence_and_market.md §4 and §5, Satisfy:** "73% wool / 27% PA (Cordura)" should read **"CloudMerino™ 66: 73% merino wool / 27% Nylon 66 (product pages); Satisfy's program page says 29%"**. Drop "Cordura". The 100% merino CloudMerino now exists only in beanies and liner gloves. Change the source label from SOCIAL to BRAND.
3. **yarn_engineering.md §2:** Nuyarn is owned by **TMC Ltd, New Zealand** (founder and CEO Andy Wynne), not "Pricenomics". Add 85% elasticity, the 50% burst/tensile wording mix-up, 120% seam strength, and the fact that the filament can be "natural, recycled, biodegradable". Licensing and MOQ: none published; the contact form only.
4. **evidence_and_market.md §1:** the Woolmark 2025 study was **AWI-commissioned and led by NC State University over four years**, with 100% merino base layers in climate-chamber human trials. AWI names no authors and gives no n. The Ergonomics DOI 10.1080/00140139.2023.2281272 **is** one of AWI's cited papers.
5. **evidence_and_market.md §4, Unknown Runner:** the Courser fabric is **Nuyarn, 115 gsm** (per Nuyarn). The 63/29/8 split including polyester is unconfirmed and suspect.
6. **Internal inconsistency:** TENCEL LUXE launch year is 2017 in fibres.md and c. 2019 in yarn_engineering.md. This is unresolved because the Lenzing pages were blocked.
