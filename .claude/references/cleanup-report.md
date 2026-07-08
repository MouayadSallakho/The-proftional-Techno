# Cleanup Analysis Report — Phase 4A

Status: **Analysis only. No files deleted. No dependencies removed. No commits.**
Branch: `redesign/site-overhaul` · Working tree at analysis start: **clean**.
Generated after all 10 public routes were redesigned/migrated onto the new
`app/(site)` chrome (`SiteHeader` / `SiteFooter`).

This report identifies dead / orphaned code left behind by the redesign, maps it
to lint noise, and proposes a safe deletion scope for a future Phase 4B. Every
"delete" recommendation is evidence-backed via import tracing (`grep` for
`import ... from`), route reachability, and the lint/build relationship.

---

## 0. Method

- **Import tracing:** searched every `.js`/`.jsx` for `import` statements
  referencing each candidate. A file is **dead** only if it is referenced by
  nothing except its own co-located CSS module.
- **Reachability:** confirmed the render tree from the two roots — `app/layout.js`
  (global chrome) and `app/page.js` + `app/(site)/layout.js` (page chrome).
- **Verification commands run this phase:** `npm run lint`, `npm run build`
  (results in §8/§9). No code was changed; nothing was fixed.

### Render-tree facts (why the legacy files are unreachable)

- `app/layout.js` renders `BootstrapClient` + `ClientLayoutWrapper`. **Verified:
  `ClientLayoutWrapper` renders NO header/footer** — it only applies font/`dir`
  and mounts `WhatsAppFloat`. So no legacy header is reachable through the root.
- `app/page.js` (Home) renders `SiteHeader` / `SiteFooter` inline + the new
  `sections/home/*` components.
- `app/(site)/layout.js` renders `SiteHeader` / `SiteFooter` for all inner pages.
- The active solution detail pages use the **generic** `mainAccordion/MainAccordion.js`
  (via `SolutionDetailTemplate`, `variant` + `source` props) — **not** the
  per-solution accordions.

---

## 1. What was analyzed

- 7 legacy header components + CSS (`components/layout/Header*`).
- Legacy footer (`components/footer/Footer.js`).
- Legacy contact + FAQ (`components/contactSection`, `components/questions`).
- Orphaned Home-era components (`hero-section/Hero`, `credibility`, `industriesCom`,
  `ourPartners`, `projectComp`, `statsKey/StatsKey`, `aboutUs/AboutUS`).
- Legacy solutions components (`solutions/SolutionsCom`, `solutionsCom/SolutionsList`).
- Per-solution accordions (`mainCyberAccordion`, `mainGraphicAccordion`,
  `mainPowerAccordion`, `mainSmartAccordion`).
- AOS init (`common/AosInit.jsx`) + `data-aos` usage.
- Orphaned `app/(site)/**/page.module.css` files.
- Dependencies: `bootstrap`, `swiper`, `gsap`, `aos`.
- `public/images/**` asset references.
- Lint-error → dead-code mapping.

---

## 2. Files created/changed this phase

- **Created:** `.claude/references/cleanup-report.md` (this file).
- No source files changed. No deletions. No dependency changes. No commit.

---

## 3. Cleanup candidates — detailed

Legend — Status: `unused` / `probably unused` / `active` / `uncertain`.
Risk: `low` / `medium` / `high`.

### 3.1 Legacy header components — `components/layout/`

| File (+ its `.module.css`) | Status | Risk |
| --- | --- | --- |
| `Header.js` + `Header.module.css` | unused | low |
| `HeaderSolutions.js` + `.module.css` | unused | low |
| `HeaderStrato.js` + `.module.css` | unused | low |
| `HeaderPower.js` + `.module.css` | unused | low |
| `HeaderCyber.jsx` + `.module.css` | unused | low |
| `HeaderSmart.jsx` + `.module.css` | unused | low |
| `HeaderGraphic.jsx` + `.module.css` | unused | low |

- **Evidence:** each imports only its own CSS module; **no other file imports any
  of them**. `ClientLayoutWrapper` renders no header. `SiteHeader.jsx` is the sole
  active header (imported by `app/page.js` and `app/(site)/layout.js`).
- **Lint relationship:** these 7 files produce **7 of the 8** lint errors
  (`react-hooks/set-state-in-effect`, the `setMenuOpen(false)` in a
  `useEffect([pathname])`). Deleting them clears those 7 errors.
- **Safe to delete?** Yes — unreachable, replaced by `SiteHeader`.
- **Action:** **delete in 4B.**

### 3.2 Legacy footer — `components/footer/`

- `Footer.js` + `Footer.module.css` — **Status: unused · Risk: low.**
- **Evidence:** no importer; `SiteFooter.jsx` is active (`app/page.js`,
  `app/(site)/layout.js`). **Action: delete in 4B.**

### 3.3 Legacy contact + FAQ

- `components/contactSection/ContactSection.jsx` + `.module.css` — **unused · low.**
  No importer; replaced by `sections/contact/ContactView.jsx`. **Delete in 4B.**
- `components/questions/Questions.js` + `.module.css` — **unused · low.**
  No importer; replaced by `sections/home/FaqSection.jsx`. **Delete in 4B.**

### 3.4 Orphaned Home-era components

| Folder / file | Status | Risk | Replaced by |
| --- | --- | --- | --- |
| `hero-section/Hero.js` + `.module.css` | unused | low | `sections/home/HomeHero.jsx` |
| `credibility/Credibility.js` + `credibility.module.css` | unused | low | `sections/home/StatsBand` / hero signals |
| `industriesCom/Industries.js` + `.module.css` | unused | low | `sections/home/IndustriesGrid.jsx` |
| `ourPartners/OurPartners.js` + `.module.css` | unused | low | `sections/home/PartnersStrip.jsx` |
| `projectComp/ProjectComp.js` + `.module.css` | unused | low | `sections/home/ProjectsTeaser.jsx` |
| `aboutUs/AboutUS.js` + `AboutUs.module.css` | unused | low | `sections/about/AboutView.jsx` |
| `statsKey/StatsKey.js` + `statsKey.module.css` | unused | **medium** | `sections/home/StatsBand.jsx` |

- **Evidence:** none of these are imported anywhere.
- **⚠ `statsKey/` is a MIXED folder — do NOT delete the folder.** It also contains
  **`statsKey/CountUpNumber.jsx`, which IS active** (imported by
  `sections/home/StatsBand.jsx`). Delete only `StatsKey.js` + `statsKey.module.css`;
  **keep `CountUpNumber.jsx`.** This is the medium-risk item — folder-level deletion
  would break the build.
- **`hero-section/` note:** `Hero.js` is dead, but **`hero-section/OrbitScene.js`
  is ACTIVE** (dynamically imported by `HomeHero.jsx`) — keep it. Delete only
  `Hero.js` + `Hero.module.css`, not the folder.
- **Action:** delete the listed dead files in 4B; keep `CountUpNumber.jsx` and
  `OrbitScene.js`.

### 3.5 Legacy solutions components

- `components/solutions/SolutionsCom.js` + `SolutionsCom.module.css` —
  **unused · low.** No importer; replaced by `SolutionsLanding.jsx`. It
  *dynamically* imports `OrbitScene`, but `OrbitScene` stays alive via `HomeHero`,
  so removing `SolutionsCom` does not orphan `OrbitScene`. **Delete in 4B.**
  (The active `solutions/` files — `SolutionCard`, `SolutionDetailTemplate`,
  `SolutionGlyph`, `SolutionsGrid`, `SolutionsLanding` — stay.)
- `components/solutionsCom/SolutionsList.js` + `SolutionsList.module.css`
  (separate lowercase folder) — **unused · low.** No importer. **Delete in 4B**
  (whole `solutionsCom/` folder can go).

### 3.6 Per-solution accordions

| Folder | Status | Risk |
| --- | --- | --- |
| `mainCyberAccordion/MainCyberAccordion.jsx` + `.css` | probably unused | medium |
| `mainGraphicAccordion/MainGraphicAccordion.jsx` + `.css` | probably unused | medium |
| `mainPowerAccordion/MainPowerAccordion.js` + `.css` | probably unused | medium |
| `mainSmartAccordion/MainSmartAccordion.jsx` + `.css` | probably unused | medium |

- **Evidence:** no importer. All five solution detail pages render the **generic**
  `mainAccordion/MainAccordion.js` through `SolutionDetailTemplate`
  (`<MainAccordion variant={solution.accent} source={solution.accordionSource} />`).
- **Why medium (not low):** these were not in the original phase brief's explicit
  candidate list, and they reference solution-specific imagery (`Solar*.webp`,
  `CCC*`, `DDD*.webp`, `BBB*.webp`) that the generic accordion may or may not
  reproduce. The import trace says dead, but confirm the generic `MainAccordion`
  fully covers each solution's content before removing.
- **Action:** **inspect manually, then delete in 4B** if confirmed superseded.

### 3.7 AOS

- `components/common/AosInit.jsx` — **Status: unused · Risk: low.**
- **Evidence:** `AosInit` is imported by **nothing** (only self-defines). `data-aos`
  attributes appear **only** in the dead `hero-section/Hero.js` and
  `components/layout/Header.js`. No active component uses AOS.
- **Consequence:** after 4B deletions, `common/` becomes empty and the `aos`
  package (`import AOS from "aos"`, `"aos/dist/aos.css"`) is fully unreferenced.
- **Action:** delete `AosInit.jsx` in 4B; remove the `aos` dependency in a
  **follow-up dependency-cleanup step after 4B** (see §7). **Do not remove `aos`
  this phase.**

---

## 4. Orphaned CSS modules — `app/`

| File | Status | Risk |
| --- | --- | --- |
| `app/page.module.css` | **active** — keep | — |
| `app/(site)/about-us/page.module.css` | unused | low |
| `app/(site)/contact/page.module.css` | unused | low |
| `app/(site)/projects/page.module.css` | unused | low |
| `app/(site)/solutions/page.module.css` | unused | low |
| `app/(site)/solutions/strato-solutions/page.module.css` | unused | low |
| `app/(site)/solutions/power-solutions/page.module.css` | unused | low |
| `app/(site)/solutions/cyber-solutions/page.module.css` | unused | low |
| `app/(site)/solutions/smart-solutions/page.module.css` | unused | low |
| `app/(site)/solutions/graphic-solutions/page.module.css` | unused | low |

- **Evidence:** the only `import ... "./page.module.css"` in the codebase is
  `app/page.js:14` (Home, active). All 9 `app/(site)/**/page.module.css` files have
  **no importer** — the migrated route files delegate to client-view components
  that carry their own CSS modules.
- **Action:** delete the 9 orphaned `(site)` modules in 4B; **keep
  `app/page.module.css`.**

---

## 5. Dependencies

| Package | Usage | Verdict this phase |
| --- | --- | --- |
| `bootstrap` | **Active.** `app/layout.js` imports `bootstrap/dist/css/bootstrap.min.css` globally and `BootstrapClient` loads the JS bundle. | **Keep.** (Follow-up: audit whether the JS *bundle* is still needed once dead accordions/headers are gone; the CSS is still relied upon by active markup.) |
| `swiper` | **Active** via `mainAccordion/MainAccordion.js` (used by all solution pages). Also imported by many dead components. | **Keep.** |
| `gsap` | **Active** — only consumer is `hero-section/OrbitScene.js`, which is live via `HomeHero`. | **Keep** (matches the brief: GSAP stays while OrbitScene uses it). |
| `aos` | **Dead** — `AosInit` unimported; `data-aos` only in dead files. | **Keep this phase.** Remove **after 4B** deletion, in a dependency-cleanup step. |

No dependency is removed in Phase 4A.

---

## 6. Public assets (`public/images/`)

**Recommendation: defer asset deletion to a dedicated pass *after* 4B**, then
re-grep, because current references are entangled with soon-to-be-deleted
components and with locale data. Coarse classification:

- **Keep — active:** `MMainLogo.png` (SiteHeader/SiteFooter + `lib/seo.js` logo),
  `brand1.png`–`brand6.png` (`PartnersStrip`), `Why1.png`–`Why5.png` (`WhyUs`
  renders `item.image` via `next/image`).
- **Keep — protected brand/logo (do not delete):** `Logo-*.png`, `MainLogo*.svg`,
  `MMainLogo{Solutions,Strato,Power,Cyber,Smart,Grafic}.png`. Some are referenced
  only by dead headers, but they are brand marks — **inspect manually, do not
  auto-delete.**
- **Probably unused after 4B (re-verify then):** `partner1.png`–`partner28.png`
  (only `ourPartners/OurPartners.js`, dead), `Ineed*.png` (only dead `Hero.js`),
  `image12/22/32/42/52.png`, `solutions3.png`, `strato-solutions*-removebg-preview.png`,
  `Ellipse 6.png` — **status: uncertain · risk: medium** (verify no dynamic/locale
  reference before deleting).
- **Note:** many locale-referenced images (`Industries*.WEBP`, `last_*_Home.WEBP`,
  `DDD*/BBB*/CCC*/Solar*`) **do not exist in `public/images/`** — they are dangling
  references inside dead components / unused locale blocks, not deletable assets.

**Action:** no asset deletions in 4B's first cut; schedule an asset pass afterward.

---

## 7. Dependency cleanup recommendations

1. After 4B removes `AosInit.jsx` + dead `data-aos` files → remove `aos` from
   `package.json` (and the `aos/dist/aos.css` import path disappears with `AosInit`).
2. Keep `gsap`, `swiper`, `bootstrap` — all have verified active consumers.
3. Optional later audit: confirm the Bootstrap **JS bundle** (`BootstrapClient`) is
   still needed by active interactive markup; the Bootstrap **CSS** stays regardless.

---

## 8. Lint status and cleanup impact

`npm run lint` → **9 problems (8 errors, 1 warning)** — unchanged from prior phases.

| Source | Type | Active? | Cleared by 4B deletion? |
| --- | --- | --- | --- |
| 7 legacy headers (`components/layout/Header*`) | error `set-state-in-effect` | dead | **Yes — clears 7 of 8 errors** |
| `context/LanguageContext.jsx` | error `set-state-in-effect` | **active** | No — stays (needs a code fix, out of cleanup scope) |
| `components/whatsapp/WhatsAppFloat.jsx` | warning `exhaustive-deps` | **active** | No — stays (needs a code fix) |

- **After 4B:** expected lint = **1 error + 1 warning** (both from active code).
- Fixing the remaining active-code lint (LanguageContext effect, WhatsAppFloat deps)
  is a **separate correctness task**, not part of dead-code cleanup.

---

## 9. Build result

`npm run build` → **PASS.** Compiled successfully; TypeScript check passed; all
**16 entries prerendered `○ (Static)`**; routes unchanged (`/`, `/about-us`,
`/contact`, `/projects`, `/solutions`, 5× `/solutions/*`, plus
`_not-found`/`icon.svg`/`opengraph-image`/`robots.txt`/`sitemap.xml`). No build
error. (`report.md` is docs-only and does not affect the build.)

---

## 10. Git status

Branch `redesign/site-overhaul`. Working tree was clean at start; this phase adds
only the untracked report:

```
?? .claude/references/cleanup-report.md
```

No source files changed. Not committed.

---

## 11. Risks

- **`statsKey/` folder is mixed** — deleting the folder wholesale breaks the build
  (`CountUpNumber.jsx` is active). 4B must delete files, not folders, here.
- **`hero-section/` folder is mixed** — `OrbitScene.js` is active (GSAP). Delete
  `Hero.js`/`Hero.module.css` only.
- **Per-solution accordions (medium):** import-dead, but verify the generic
  `MainAccordion` reproduces each solution's content before deleting.
- **Public assets:** entangled with dead components + locale data; premature
  deletion risks breaking a dynamic/locale reference. Defer + re-grep.
- **Protected logos:** several logo variants are referenced only by dead headers;
  keep them (brand assets) unless the user explicitly approves removal.
- **Removing `aos` before deleting `AosInit`** would break the build — order matters.
- Deletion will not reduce the pre-existing **active-code** lint (LanguageContext,
  WhatsAppFloat); don't expect a zero-lint tree from cleanup alone.

---

## 12. Recommended Phase 4B deletion scope

**Cut A — low risk (delete files + their co-located `.module.css`):**
1. All 7 legacy headers in `components/layout/` (`Header`, `HeaderSolutions`,
   `HeaderStrato`, `HeaderPower`, `HeaderCyber`, `HeaderSmart`, `HeaderGraphic`).
2. `components/footer/Footer.js` (+ CSS).
3. `components/contactSection/` and `components/questions/` (whole folders).
4. `components/hero-section/Hero.js` (+ CSS) — **keep `OrbitScene.js` (+ CSS)**.
5. `components/credibility/`, `components/industriesCom/`,
   `components/ourPartners/`, `components/projectComp/`, `components/aboutUs/`
   (whole folders).
6. `components/statsKey/StatsKey.js` + `statsKey.module.css`
   — **keep `CountUpNumber.jsx`** (do NOT delete the folder).
7. `components/solutions/SolutionsCom.js` (+ CSS) and the whole
   `components/solutionsCom/` folder.
8. `components/common/AosInit.jsx` (folder becomes empty).
9. The 9 orphaned `app/(site)/**/page.module.css` files
   — **keep `app/page.module.css`**.

**Cut B — medium risk (inspect, then delete if confirmed):**
10. The 4 per-solution accordions (`mainCyberAccordion`, `mainGraphicAccordion`,
    `mainPowerAccordion`, `mainSmartAccordion`).

**After 4B (separate steps, not 4B itself):**
- Remove the `aos` dependency from `package.json`.
- Dedicated public-asset pass: re-grep, then delete confirmed-orphan rasters
  (keep all logos/brand marks).
- Optional: fix the 2 remaining active-code lint issues (LanguageContext effect,
  WhatsAppFloat deps).

**Expected outcome of Cut A:** build still green, routes unchanged, lint drops from
8 errors → 1 error (+1 warning), and the dead 7-header / legacy-component surface
is gone.
