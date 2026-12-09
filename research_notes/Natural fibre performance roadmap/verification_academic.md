# Verification of academic citations and key figures (Natural fibre performance roadmap)

Checked on 2026-12-09. Only open bibliographic metadata and public abstracts were used: the OpenAlex API (api.openalex.org), the Semantic Scholar API, and openly served MDPI article pages. No paywalled content was accessed.

**Network limits in this session:** pmc.ncbi.nlm.nih.gov and pubmed.ncbi.nlm.nih.gov returned a bot-check page to curl and were unresolvable through WebFetch. That page is an access control, so I did not try to get past it. Crossref, Europe PMC, SpringerOpen, link.springer.com, nature.com, Loughborough repository, tencel.com and the Lenzing pages were also blocked by the proxy. Some open-access full texts therefore could not be read. Claims that depend on them are marked **unverifiable (full text not reachable)** rather than paywalled.

Verdict key: **confirmed** (metadata, and the figure where shown, match a public source) · **corrected** (the source shows different details) · **not found** · **unverifiable** (paywalled, or the public abstract does not show it).

## Q1. Physiology and wear-trial citations (evidence_and_market.md, fabric_structure.md)

### Takeaway
All five priority papers exist. The bibliographic details are right or close to it. The most important correction is Laing et al. 2008. Its abstract explicitly reports **no differences in any perception** (thermal sensation, comfort, wetness) and **no skin-temperature difference** between garments. The notes' secondary-source claim that wearers "felt hotter and less comfortable in polyester" is contradicted by the primary abstract.

### Cited Findings
- **Gavin 2003.** *Claim:* Gavin (2003), Sports Medicine 33(13), review with the quoted conclusion about fabric not altering thermoregulation. *Verdict:* **metadata confirmed; quote unverifiable (paywalled; no public abstract in OpenAlex or Semantic Scholar, and PubMed was unreachable).** *Correct details:* Timothy P. Gavin, "Clothing and Thermoregulation During Exercise", *Sports Medicine* 33(13):941–947, 2003, doi:10.2165/00007256-200333130-00001, PMID 14606923 — [OpenAlex](https://api.openalex.org/works/doi:10.2165/00007256-200333130-00001); [Semantic Scholar](https://api.semanticscholar.org/graph/v1/paper/DOI:10.2165/00007256-200333130-00001)
- **Laing et al. 2008, citation.** *Claim:* "[MEMORY] probably Laing RM, Sims ST, Wilson CA, Niven BE, Cruthers NM, 'Differences in wearer response to garments for outdoor activity', Ergonomics 51(4), 2008." *Verdict:* **confirmed.** *Details:* *Ergonomics* 51(4):492–510, 2008, doi:10.1080/00140130701636520, PMID 18357537. The authors are Raechel M. Laing, Stacy T. Sims, Cheryl A. Wilson, Brian E. Niven and Natasha Cruthers (the notes' "NM Cruthers" initial is not shown in the metadata) — [OpenAlex](https://api.openalex.org/works/doi:10.1080/00140130701636520)
- **Laing et al. 2008, design.** *Claim:* 10 athletically trained men; hot and cold (8 °C, 40% RH) protocols. *Verdict:* **confirmed.** The abstract gives n=10 "well-trained" males, hot 32 ± 2 °C / 20 ± 2% RH and cold 8 ± 2 °C / 40 ± 2% RH, with three fabrics in upper-body garments — [OpenAlex abstract](https://api.openalex.org/works/doi:10.1080/00140130701636520)
- **Laing et al. 2008, findings.** *Claim (via NCCEH and NTNU secondary summaries):* wearers "sweated and felt skin warming sooner in polyester, and felt hotter and less comfortable in it". *Verdict:* **corrected / contradicted.**
  - The abstract lists the differences found: heart rate, core temperature in some phases, body heat content, under-garment humidity during rest and run, and time to onset of sweating.
  - It reports **no differences** in "skin temperature, temperature of skin covered by the garment … or for any perceptions (thermal sensations, thermal comfort of torso, exertion, wetness)".
  - It concludes that "the garment in single jersey wool fabric performed best in both hot and cold conditions".
  - The fabric identities (polyester interlock, plated wool/polyester, merino single jersey) and the direction of the sweat-onset difference are not stated in the abstract. They are **unverifiable (paywalled)**, as is the wool-industry acknowledgement flag.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1080/00140130701636520)
- **Smith & Havenith 2011.** *Claim:* Eur J Appl Physiol 111(7):1391–1404 (2011), doi:10.1007/s00421-010-1744-8. Nine male runners at 55% and 75% VO2max. Peaks of 1,197, 1,148 and 856 g·m⁻²·h⁻¹ (central and lower back); lows of 144, 254 and 119 (fingers, thumbs, palms). *Verdict:* **metadata confirmed; figures unverifiable.** Authors, title, journal, volume, issue, pages and DOI all match, and the PMID is 21153660. OpenAlex lists the year as 2010 (online first) and the issue as 2011. No abstract text was available through OpenAlex or Semantic Scholar, and PubMed and the Loughborough repository were unreachable, so the sweat-rate numbers and n=9 were not checked. OpenAlex lists an open copy at libres.uncg.edu, which was also unreachable — [OpenAlex](https://api.openalex.org/works/doi:10.1007/s00421-010-1744-8); [Semantic Scholar](https://api.semanticscholar.org/graph/v1/paper/DOI:10.1007/s00421-010-1744-8)
- **Smith & Havenith 2019.** *Claim:* Temperature journal, doi:10.1080/23328940.2019.1570777. Central back highest before and after heat acclimation; at I2, 1,221 ± 351 before and 1,772 ± 396 after; medial-to-lateral decrease; lowest values on the arms and anterior lower torso; acclimation shifted sweat relatively towards the periphery. *Verdict:* **confirmed (figures); partly unverifiable (spatial pattern).**
  - *Details:* Caroline J. Smith and George Havenith, *Temperature* 6(1):50–65, 2019.
  - The abstract confirms n=6 males and the central back as highest at both intensities: I1 pre 854 ± 269 / post 1178 ± 402, and I2 pre 1221 ± 351 / post 1772 ± 396 g·m⁻²·h⁻¹. It also confirms the relative redistribution towards the periphery, with the arms' relative contribution increasing after acclimation.
  - The "medial-to-lateral decrease" and the "lowest on upper arms and anterior lower torso" points are not in the abstract. They are **unverifiable** here because the PMC6422520 full text could not be reached.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1080/23328940.2019.1570777)

### Inferences
- The Laing 2008 abstract supports "wool single jersey performed best overall" and the physiological differences, but not any perceived-comfort or skin-warming advantage. Any marketing or roadmap text claiming that wearers *felt* better in wool on the strength of this paper is unsupported by the primary abstract.

### Gaps
- The Gavin 2003 quote and the Smith & Havenith 2011 regional figures need the PubMed abstract or the open Loughborough or UNCG copy. Both hosts were blocked in this session.

## Q2. Odour citations (McQueen series, Callewaert)

### Takeaway
All four odour papers are confirmed, with full metadata recovered. Two claims go beyond what the abstracts show: that wool is ranked as *the* least odorous fibre, and that wool showed "stronger adsorption of odorants". The 2007 abstract groups cotton and wool together as "mid-low".

### Cited Findings
- **McQueen et al. 2007.** *Claim:* "McQueen, Laing et al. (2007), 'Odor intensity in apparel fabrics and the link with bacterial populations', TRJ 77(7)". The notes say nine fabrics were tested (cotton, wool, polyester × 1×1 rib, interlock and single jersey); polyester was highest; bacteria declined faster on polyester; corynebacteria stayed roughly constant on wool for 28 days. *Verdict:* **confirmed.**
  - *Details:* Rachel H. McQueen, Raechel M. Laing, Heather J. L. Brooks and Brian E. Niven, *Textile Research Journal* 77(7):449–456, 2007, doi:10.1177/0040517507074816.
  - The abstract says "polyester fabrics rating high in odor intensity and cotton and wool mid-low". It also notes a structure effect within polyester: single jersey was less odorous than interlock and rib.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1177/0040517507074816)
- **fibres.md wool ranking.** *Claim:* McQueen work "consistently ranks wool as the least odorous fibre". *Verdict:* **corrected (overstated).** The 2007 abstract does not separate wool from cotton ("mid-low"). The 2008 abstract says odour intensity was inversely related to fibre hygroscopicity but gives no explicit ranking — [OpenAlex 2007](https://api.openalex.org/works/doi:10.1177/0040517507074816); [OpenAlex 2008](https://api.openalex.org/works/doi:10.1080/00405000701659774)
- **McQueen et al. ~2008, "Retention of axillary odour on apparel fabrics".** *Verdict:* **confirmed (metadata, carboxylic-acid result, hygroscopicity link); one claim unverifiable.**
  - *Details:* McQueen, Laing, C. M. Delahunty, Brooks and Niven, *Journal of the Textile Institute* 99(6):515–523, 2008, doi:10.1080/00405000701659774.
  - The study used PTR-MS on three interlock fabrics. The abstract says short-chain carboxylic acids increased above polyester after 7 days but not above wool or cotton, and that odour intensity was "inversely related to fibre hygroscopicity". This also confirms the fibres.md line that attributes this PTR-MS finding via the U Alberta page.
  - "Wool showed stronger adsorption of odorants" is **not in the abstract** and is unverifiable (paywalled).
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1080/00405000701659774)
- **McQueen et al. 2014.** *Claim:* McQueen, Harynuk, Wismer, Keelan, Xu and de la Mata (2014), IJCST, "Axillary odour build-up in knit fabrics following multiple use cycles". *Verdict:* **confirmed.**
  - *Details:* *International Journal of Clothing Science and Technology* 26(4):274–290, 2014, doi:10.1108/IJCST-05-2013-0064.
  - The design was 8 participants wearing bisymmetrical cotton/polyester t-shirts for 20 exercise sessions over 10 weeks.
  - Laundering reduced odour and bacteria in both fabrics. Polyester was more odorous both before and after washing. Bacterial counts did not differ by fibre. C4–C8 carboxylic acids were more prevalent on polyester.
  - The Cotton Incorporated funding flag is unverifiable (acknowledgements not public in the abstract).
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1108/ijcst-05-2013-0064)
- **Callewaert et al. 2014.** *Claim:* "[MEMORY] Applied and Environmental Microbiology 80(21), 2014". After 28 h, a trained panel rated polyester more intense and less pleasant, and micrococci were enriched almost only on polyester. *Verdict:* **confirmed.**
  - *Details:* Chris Callewaert, Evelyn De Maeseneire, Frederiek-Maarten Kerckhof, Arne Verliefde, Tom Van de Wiele and Nico Boon, "Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session", *Appl Environ Microbiol* 80(21):6611–6619, 2014, doi:10.1128/AEM.01422-14.
  - T-shirts came from 26 individuals after a spinning session and were incubated for 28 h. Staphylococci were found on both fabrics; corynebacteria were not enriched on either.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1128/aem.01422-14)

### Inferences
- "Polyester is the most odorous" is well supported by four independent abstracts. "Wool is the least odorous" should be softened to "wool and cotton are lower than polyester" unless the full texts are checked.

### Gaps
- McQueen & Vaezafshar (TRJ 2020) and Abdul-Bari et al. (TRJ 2020) were not priority items and were not checked.

## Q3. Fabric, yarn and finishing studies

### Takeaway
Fibers 2024, Dong et al., the cellulase paper and the 2025 high-wool knit are all confirmed, with figures matching. There are two metadata errors and one gap filled:
- The cellulase paper is in *Textiles and Clothing Sustainability*, not *Fashion and Textiles*.
- The 2025 high-wool paper is Chen & Wang in *Scientific Reports*. Its "non-wool component" is **nylon**.

The plasma + protease paper is Zhang & Wang, *J. Cleaner Production* 87 (2015 volume). Only its metadata could be confirmed.

### Cited Findings
- **Fibers 2024 (doi:10.3390/fib12100083).** *Claim:* lyocell rib vs viscose: better uniformity, tensile strength and dimensional stability, lower abrasion resistance, comparable pilling and moisture absorption; dry-relaxed lyocell knits broke at 10,000–20,000 rubs; Martindale EN ISO 12947-2 and EN ISO 12945-2. *Verdict:* **confirmed.**
  - *Details:* Antoneta Tomljenović, Juro Živičnjak and Zenun Skenderi, "Wearing Quality of Ribbed Knits Made from Viscose and Lyocell Fibers for Underwear", *Fibers* 12(10):83, 2024.
  - The full text reads: dry-relaxed viscose rib broke at 35,000–50,000 rubs; "Lower abrasion properties were found in dry relaxed lyocell knits … between 10,000 and 20,000 abrasion rubs", attributed to fibrillated fibre ends.
  - After wet processing, lyocell *rose* to 20,000–25,000 rubs and viscose fell to 30,000–40,000. The roadmap should note this, because wet-processed garments are the relevant case.
  - Sources: [OpenAlex](https://api.openalex.org/works/doi:10.3390/fib12100083); [MDPI full text](https://www.mdpi.com/2079-6439/12/10/83)
- **Dong et al.** *Claim:* "Heat and sweat regulating performance of zoning-structure weft-knitted sportswear (Dong Z, Ding Y, Han L, Fang X, Ma P; TRJ 2025)", doi:10.1177/00405175241268521. Six structures; the best moisture management came from a polyester combination. *Verdict:* **confirmed.**
  - *Details:* Zhijia Dong, Yuqin Ding, Luyi Han, Xue-Ming Fang and Pibo Ma, *Textile Research Journal* 95(5–6):496–512. It was published online in 2024 (OpenAlex year 2024) and appears in the 2025 issue.
  - The best result was 55 dtex/14 f polyester combined with 93.3 dtex/384 f polyester.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1177/00405175241268521)
- **Cellulase paper (doi:10.1186/s40689-015-0009-7).** *Claim:* "Fashion and Textiles / SpringerOpen"; strength loss 1.7–24.7% with acid cellulase and 1.5–18.9% with neutral cellulase; about 10% loss is commercially acceptable. *Verdict:* **corrected (journal); figures confirmed; the 10% statement is unverifiable.**
  - *Details:* Mohammad Gias Uddin, "Effects of biopolishing on the quality of cotton fabrics using acid and neutral cellulases", ***Textiles and Clothing Sustainability*** 1:9, 2015.
  - The abstract gives strength loss of 1.7–24.7% with acid cellulase (Mega PK) and 1.5–18.9% with neutral cellulase (Mega L-1009D), and weight loss of 0.25–1.42% and 0.20–1.22%.
  - The "~10% commercially acceptable" sentence is not in the abstract. The open full text could not be reached because SpringerOpen was blocked.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1186/s40689-015-0009-7)
- **2025 high-wool double-face knit.** *Claim:* a double-sided knit with a finer, lower-wool inner and a coarser, higher-wool outer face; **all samples** had a cumulative one-way transport index above 400 ("excellent"); the non-wool part was unknown; cited as PMC12357906. *Verdict:* **confirmed with correction.**
  - *Details:* Ying Chen and Ran Wang, "Structure design of unidirectional moisture transfer fabric with high wool content based on multiple differential effects", *Scientific Reports* 15:29997, 2025, doi:10.1038/s41598-025-15179-2.
  - The ply yarn is wool plus **nylon**.
  - The abstract names five samples above 400, rated grade 5: "1/9, 1/8, 1/6, 1/7 and 1/5". Whether these were *all* the samples is not stated, so "all samples" is **unverifiable**.
  - The link from PMC12357906 to this DOI could not be checked because NCBI was blocked. The title matches.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1038/s41598-025-15179-2)
- **Plasma + protease wool study.** *Claim:* J. Cleaner Production 2014 (S0959652614010440): protease after air plasma reduced shrinkage; strength loss was lower than with chemical pretreatment; plasma alone exceeded the approved area shrinkage. *Verdict:* **metadata confirmed; findings unverifiable (paywalled; no abstract in open metadata).**
  - *Details:* Ruiping Zhang and Anyi Wang, "Modification of wool by air plasma and enzymes as a cleaner and environmentally friendly process", *Journal of Cleaner Production* 87:961–965, doi:10.1016/j.jclepro.2014.10.004.
  - OpenAlex gives the year as 2014 (online). Volume 87 is the January 2015 issue.
  - Source: [OpenAlex](https://api.openalex.org/works/doi:10.1016/j.jclepro.2014.10.004)

### Inferences
- Fibers 2024 is the best open-access anchor for lyocell-knit abrasion. Its wet-processed result (lyocell improves to 20,000–25,000 rubs) slightly weakens the "lyocell abrades worse" message for finished garments.

### Gaps
- The JAR 2019 review figures (PMC6369147: protease 3.0%, laccase 4.3%, transglutaminase 7.9% shrinkage) were not checked because NCBI was blocked.

## Q4. Cross-linked lyocell fibrillation studies

### Takeaway
All three papers exist and are correctly dated. One claim is stronger than the source supports: that the Cellulose 2020 paper "stopped fibrillation completely under high shear". Its abstract says only that Ioncell is "suitable for crosslinking treatment to reduce fibrillation" with TAHT.

### Cited Findings
- **Cellulose 2020 (doi:10.1007/s10570-020-03513-y).** *Claim:* cross-linking Ioncell fibre with TAHT "stopped fibrillation completely under high shear". *Verdict:* **metadata confirmed; "completely" unverifiable.**
  - *Details:* Yibo Ma, Marja Rissanen, Xiang You, Kaniz Moriam, Michael Hummel and Herbert Sixta, "New method for determining the degree of fibrillation of regenerated cellulose fibres", *Cellulose* 28(1):31–44. It is primarily a test-method paper (blender vs ball-bearing wet abrasion).
  - The abstract says Ioncell is "suitable for crosslinking treatment to reduce fibrillation using … TAHT — a commercial Tencel crosslinker".
  - The open full text was not reachable because link.springer.com was blocked.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1007/s10570-020-03513-y)
- **Ma et al., ACS Sustainable Chem. Eng. 2021.** *Claim:* sustainable cross-linkers (citric acid, BTCA) cut fibrillation but gave "relatively low mechanical performance". *Verdict:* **confirmed.**
  - *Details:* Yibo Ma, Xiang You, Marja Rissanen, Inge Schlapp-Hackl and Herbert Sixta, "Sustainable Cross-Linking of Man-Made Cellulosic Fibers with Poly(carboxylic acids) for Fibrillation Control", *ACS Sustain. Chem. Eng.* 9(49):16749–16756, 2021, doi:10.1021/acssuschemeng.1c06101.
  - The abstract also says BTCA outperformed citric acid, citric acid caused yellowing, stable cross-linking came at 100 g/L with curing at 180 °C for 5 min, and adding softener improved mechanical properties.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1021/acssuschemeng.1c06101)
- **Cellulose 2023 (doi:10.1007/s10570-023-05618-6).** *Claim:* a low-temperature epoxy cross-linker showed practical potential to reduce fibrillation in lyocell fabrics. *Verdict:* **confirmed.**
  - *Details:* Xue Li, Kuanjun Fang, Lujian Shi et al. (8 authors), "Low-temperature and efficient crosslinking of lyocell knitted fabric with an eco-friendly diepoxy agent for fibrillation resistance", *Cellulose* 31(1):717–735. It was published online in 2023 and appears in the 2024 volume.
  - The treatment was 5% diepoxy agent at pH 10 and 40 °C for 30 min, which gave "almost no microfibrils". Whiteness, mechanical properties and dyeing were retained, and wear resistance improved.
  - Note that this fabric-level result contrasts with the patent's "brittle" trade-off claim.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1007/s10570-023-05618-6)

### Inferences
- The peer-reviewed picture is mixed. Ma 2021 reports a mechanical penalty for polycarboxylic-acid cross-linking. Li 2023 reports mechanical properties retained with a diepoxy agent on knitted fabric. The notes' blanket statement that "peer-reviewed work shows cross-linking … costs elongation and loop strength" is sourced to a patent (US 6022378), not to these papers.

### Gaps
- The cross-linker used in TENCEL A100/LF is still not public in any source checked. Ma 2020 calls TAHT "a commercial Tencel crosslinker", which is suggestive but does not name the grade.

## Q5. Regenerated-cellulose property figures (PMC11595832 and Lenzing)

### Takeaway
PMC11595832 is a 2024 review in *Journal of Functional Biomaterials*, and it was readable on MDPI. Several figures the notes attribute to it actually come from the **MDPI Materials 2026 review**. Its own table gives somewhat different values. The regain figures "11.5–13.0%" (lyocell) and "12.5–13.5%" (modal) were **not found** in either review. No primary Lenzing datasheet was reachable.

### Cited Findings
- **Identity of PMC11595832.** *Verdict:* **confirmed.** Sandra Varnaitė-Žuravliova and Julija Baltušnikaitė-Guzaitienė, "Properties, Production, and Recycling of Regenerated Cellulose Fibers: Special Medical Applications", *J. Funct. Biomater.* 15(11):348, 2024, doi:10.3390/jfb15110348, PMID 39590552 — [OpenAlex](https://api.openalex.org/works/doi:10.3390/jfb15110348); [MDPI full text](https://www.mdpi.com/2079-4983/15/11/348)
- **Table 2 of PMC11595832 as published.** Tenacity in cN/tex: cotton 19.5–35, viscose 8.8–24, modal 34, lyocell 30–45, Tencel 36–44, cupro 9–28. Moisture regain in %: cotton 7–8, viscose 11–14, modal 11.8, lyocell 10–13, Tencel 11, cupro 11–12.5. Elongation in %: viscose 17–30, modal 12, lyocell 12–18, Tencel 16–18. **No wet tenacity is given** — [MDPI JFB 15(11):348](https://www.mdpi.com/2079-4983/15/11/348)
- **Regain claims.** *Claim:* "lyocell about 10–13% … or 11.5–13.0%; modal 11.8% or 12.5–13.5%". *Verdict:* **partly confirmed.** Lyocell 10–13% and modal 11.8% are in the JFB table. The figures 11.5–13.0% and 12.5–13.5% were **not found** in JFB or in MDPI Materials 19(20):4425, which has no regain figures in its text. The statement that lyocell regain is "slightly lower than for viscose" because of higher crystallinity is **confirmed** in JFB — [MDPI JFB](https://www.mdpi.com/2079-4983/15/11/348); [MDPI Materials](https://www.mdpi.com/1996-1944/19/20/4425)
- **Elongation.** *Claim:* lyocell elongation is "significantly reduced compared to viscose, but slightly above modal". *Verdict:* **confirmed** in JFB ("Lyocell has a significantly reduced elongation compared to viscose, but slightly above modal fibers") — [MDPI JFB](https://www.mdpi.com/2079-4983/15/11/348)
- **Lenzing lyocell example.** *Claim:* 1.36 dtex, 672 MPa, 19.6% elongation, attributed to PMC11595832. *Verdict:* **corrected (wrong source).** The value does not appear in JFB. It is in Fields, Mao and Ries, "Towards Sustainable Regenerated Cellulose Fibres: A Review of Conventional Spinning Technologies and Advancing Ionic Liquid–DMSO Solvent Systems", *Materials* 19(20):4425 (2026), doi:10.3390/ma19204425, citing its reference [45]. The quote is: "The lyocell fibre spun by Lenzing … with a fineness of 1.36 dtex, tensile strength of 672 MPa, and elongation of 19.6%" — [MDPI Materials](https://www.mdpi.com/1996-1944/19/20/4425)
- **Modal vs viscose.** *Claim:* modal has higher dry and wet tenacity, a higher wet modulus and lower swelling (attributed to PMC11595832). *Verdict:* **corrected (wrong source).** This wording is in the Materials 2026 review: "modal fibres offer increased dry and wet tenacities, higher wet modulus, lower water retention, and a decrease in the level of swelling". JFB says only that modal is "stronger and more durable than viscose rayon, both wet and dry" — [MDPI Materials](https://www.mdpi.com/1996-1944/19/20/4425); [MDPI JFB](https://www.mdpi.com/2079-4983/15/11/348)
- **Lenzing wet/dry tenacity.** *Claim:* wet/dry in cN/tex: viscose 10–13 / 24–26; modal 19–21 / 34–36; lyocell 34–36 / 40–42 (geyin.az, quoting Lenzing). *Verdict:* **unverifiable (primary Lenzing source not reachable).** The dry ranges are broadly consistent with the JFB table (modal 34; lyocell 30–45; Tencel 36–44). The JFB viscose range (8.8–24) sits below the claimed 24–26. A Lenzing TENCEL Intimate Lyocell LF leaflet surfaced in a web-search summary with these values, but I could not open it (tencel.com blocked), so they are not verified:
  - conditioned tenacity 35 / 33 cN/tex at 0.9 / 1.3 dtex
  - wet tenacity 29 / 27 cN/tex
  - moisture 10.5%

  If confirmed, these give LF lyocell a wet tenacity of about 29 cN/tex, below the 34–36 claimed for standard lyocell, and about 82–83% wet retention — [search result: TENCEL Intimate Lyocell LF leaflet](https://b2b.tencel.com/images/assets/downloads/TENCEL_Intimate_LENZING_Lyocell_LF_leaflet_v1_en_23032021.pdf)

### Inferences
- fibres.md lines 16, 17, 89, 122 and 123 should re-attribute the 672 MPa example and the modal wet-modulus statement to *Materials* 19(20):4425. They should also replace the regain ranges with the JFB values (lyocell 10–13, Tencel 11, modal 11.8, viscose 11–14).

### Gaps
- No primary, openly reachable Lenzing datasheet for viscose, modal and lyocell wet/dry tenacity was obtained. The geyin.az figures remain secondary.

## Q6. The three uncertain citations flagged in finishing.md

### Takeaway
None of the three flagged figures could be matched to a public abstract. In two cases the candidate paper's abstract contains different numbers, so the attribution looks wrong rather than just unconfirmed.

### Cited Findings
- **Flag 1 (finishing.md l.76): plasma-polymerised siloxane on one side of a cotton nonwoven** (ep.liu.se ecp14100066). *Verdict:* **unverifiable.** ep.liu.se was not reachable, and no matching record was found in an OpenAlex title search.
- **Flag 2 (l.77): cotton one-way transmission index 19.58 → 45.97 after single-side hydrophobic finishing**, attributed to either JTATM 16425 or RSC Advances 2025 d4ra08289c. *Verdict:* **not found in RSC Advances; JTATM unverifiable.**
  - The RSC paper is Bi, Yang, Pei, Yang, Hu and Jia, "Unidirectional moisture-conducting green fabrics prepared by a one-step electrospray technique", *RSC Adv.* 15(2):1125–1133, 2025, doi:10.1039/d4ra08289c.
  - Its abstract describes **PVDF and PVC** electrosprayed onto cotton, hemp and **modal**, with R values above 300%. It does not mention 19.58 or 45.97.
  - PVDF is a fluoropolymer, which matters if the roadmap cites it as a "fluorine-free" route.
  - JTATM was not checked.
  - Source: [OpenAlex abstract](https://api.openalex.org/works/doi:10.1039/d4ra08289c)
- **Flag 3 (l.145): PDMS-silica sol-gel kept spray rating 100 through 3 washes and 90 after 5; C6 fell from 100 to 70**, attributed to either J. Mater. Chem. A doi:10.1039/d6ta02806c or PMC12157011. *Verdict:* **not found in either abstract.**
  - The JMCA paper is Piock et al., "PFAS-free water-based, scalable inorganic–organic sol–gel coatings for hydrophobic and stain-resistant textiles", *J. Mater. Chem. A*, 2026. Its abstract is graphical only, so it is unverifiable.
  - PMC12157011 is Hadhri et al., "Eco-Friendly Octylsilane-Modified Amino-Functional Silicone Coatings…", *Polymers* 17(11):1578, 2025, doi:10.3390/polym17111578. Its abstract reports a spray rating of **5/5 after five ISO 105-C10 washes**, with performance "outperforming or equalling the fluorinated control".
  - That contradicts the "90 after 5" and "C6 fell to 70" pattern, so the figures are **not from the PMC12157011 abstract**.
  - Sources: [OpenAlex d6ta02806c](https://api.openalex.org/works/doi:10.1039/d6ta02806c); [OpenAlex PMC12157011](https://api.openalex.org/works?filter=ids.pmcid:12157011)
- **Incidental check:** the notes cite Surface & Coatings Technology 2011 (S0257897211011832) for APP-jet anti-pilling on wool. I did not resolve its DOI from open metadata, and a guessed DOI returned an unrelated paper, so it is **unverified**.

### Inferences
- Until the open RSC or JMCA PDFs are read, the roadmap should drop the 19.58 → 45.97 and the 100/90 vs 70 figures.

### Gaps
- The RSC full-text PDFs are open access (pubs.rsc.org), but I did not fetch them within the tool budget. ep.liu.se and JTATM were not reached.
