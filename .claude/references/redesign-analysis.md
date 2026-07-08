# Redesign Analysis — Techno Solutions

> **Phase 1 deliverable.** Read-only study of the existing site. No application source files were modified to produce this document. Findings are verified against the codebase (package.json, config, every page, every component, both locale files, and a full `public/` asset-usage sweep).
>
> **Date:** 2026-07-05
> **Scope:** Complete site (home, about, solutions landing + 5 solution detail pages, projects, contact).

---

## 0. Blocker to resolve before Phase 3 (implementation)

**This project is NOT a git repository.** `git status` / `git rev-parse --is-inside-work-tree` both return *"fatal: not a git repository"*, and there is no `.git` directory.

The user's own Git-safety rule requires: before editing source files, create branch `redesign/site-overhaul` and work there. That is impossible without a repo. **Implementation (Phase 3) must not begin until git is initialized** (`git init`, initial commit of the current state, then the redesign branch). This does not block Phase 1 or Phase 2 (both only write under `.claude/references/`).

---

## 1. Project framework and versions

| Item | Value | Source |
|---|---|---|
| Framework | **Next.js `^16.2.10`** (App Router, `app/` dir) | `package.json`, `app/layout.js` |
| UI runtime | **React `19.2.3`**, `react-dom 19.2.3` | `package.json` |
| React Compiler | **Enabled** (`reactCompiler: true`) | `next.config.mjs`, `babel-plugin-react-compiler 1.0.0` |
| Build output | **`standalone`** | `next.config.mjs` |
| Language | **JavaScript only** (`.js`/`.jsx`, `jsconfig.json`). No TypeScript. | `jsconfig.json` |
| Path alias | `@/*` → project root | `jsconfig.json` |
| Styling | **Bootstrap 5 (`^5.3.8`)** global CSS + **CSS Modules** per component | `app/layout.js`, `*.module.css` |
| Icons | **react-icons `^5.6.0`** | usage in `WhatsAppFloat`, pages |
| Motion / carousels | **GSAP `^3.14.2`** (+ MotionPathPlugin), **AOS `^2.3.4`**, **Swiper `^12.2.0`** | `package.json`, components |
| Lint | ESLint `^9` + `eslint-config-next 16.1.6` (`core-web-vitals`) | `eslint.config.mjs` |
| Scripts | `dev`, `build`, `start`, `lint` | `package.json` |
| Tests | **None** — no test framework installed. Quality gates = `npm run lint`, `npm run build`. | `package.json` |
| Backend/API | **None detected.** No fetch layer, no endpoints, no env vars. Forms do not submit anywhere. | full sweep |

Dependency notes:
- **`aos` is effectively a dead dependency** (see §12). It is imported only in `components/common/AosInit.jsx`, which is never mounted, so `AOS.init()` never runs. All `data-aos="…"` attributes on `Header`/`Hero` are inert.
- **GSAP** is used only by `OrbitScene` (dynamic, `ssr:false`, desktop-only, idle-scheduled) — justified and well-contained.
- **Swiper** is used broadly (hero solution carousel, hero partner marquee, credibility mobile slider, accordion mobile cards, all 5 solution-page partner marquees).

---

## 2. Route map (App Router)

Root layout: `app/layout.js` → `AppProviders` (LanguageProvider) → `BootstrapClient` + `ClientLayoutWrapper` (adds `WhatsAppFloat`). **The layout renders no Header/Footer** — every page imports its own.

| Route | File | Rendering | Header used | Footer? |
|---|---|---|---|---|
| `/` | `app/page.js` | Server component; sections lazy via `next/dynamic` | `Header` | ✅ |
| `/about-us` | `app/about-us/page.jsx` | `"use client"` | `HeaderSolutions` | ✅ |
| `/solutions` | `app/solutions/page.js` | `"use client"` | `HeaderSolutions` | ✅ |
| `/solutions/strato-solutions` | `.../strato-solutions/page.js` | `"use client"` | `HeaderStrato` | ✅ |
| `/solutions/power-solutions` | `.../power-solutions/page.js` | `"use client"` | `HeaderPower` | ✅ |
| `/solutions/cyber-solutions` | `.../cyber-solutions/page.js` | `"use client"` | `HeaderCyber` | ✅ |
| `/solutions/smart-solutions` | `.../smart-solutions/page.js` | `"use client"` | `HeaderSmart` | ✅ |
| `/solutions/graphic-solutions` | `.../graphic-solutions/page.js` | `"use client"` | `HeaderGraphic` | ✅ |
| `/projects` | `app/projects/page.js` | `"use client"` | `HeaderSolutions` | ❌ **(missing)** |
| `/contact` | `app/contact/page.jsx` | `"use client"` | `HeaderSolutions` | ✅ |

**Missing App Router files:** no `not-found.js`, `error.js`, `loading.js`, `global-error.js`, `sitemap.(js|xml)`, `robots.(js|txt)`, `manifest`, or `middleware.js`. No locale route segments (language is client-only via context — see §6).

Observations:
- 8 of 10 routes are `"use client"` at the page root, so they **cannot export `metadata`** → no per-page SEO (see §16).
- `/projects` is a **"coming soon" placeholder** (real hero title is commented out); it also omits the shared `Footer`.

---

## 3. Page / section inventory

**Home (`/`)** — Header → Hero → Credibility → Solutions(SolutionsCom) → StatsKey → Questions(FAQ) → ContactSection → Footer.

**About (`/about-us`)** — Hero → Legacy (image + quote) → Vision/Mission (2 cards) → Pillars (timeline, 4) → Stats (5) → ContactSection → Footer. Fully inline in the page file.

**Solutions landing (`/solutions`)** — Hero (glow blobs + title) → `SolutionsList` (5 solutions, each: number, title, image, feature list, arrow) → ContactSection → Footer.

**Solution detail ×5 (`/solutions/<slug>`)** — Header{theme} → Hero (breadcrumb, title w/ accent dot, subtitle, CTA, partner marquee) → `MainAccordion` (tabbed: workflow steps + capability cards + optional quote) → ContactSection{variant} → Footer. **All five are ~95% identical** (see §13).

**Projects (`/projects`)** — placeholder card ("coming soon"), back-home + contact CTAs. No real content, no footer.

**Contact (`/contact`)** — Hero → ContactSection (office switcher with 3 inline SVG maps + contact form) → Questions(FAQ) → Footer.

**Unused-but-authored sections** (content exists in locales, components exist, but nothing renders them — see §12): About teaser + brand strip, Industries grid (16 items), Partners marquee (24 logos), Projects showcase (5 project cards).

---

## 4. Component inventory

**Layout / chrome**
- `layout/Header.js` — home header (desktop dropdown nav + mobile drawer + language dropdown). ~497 lines.
- `layout/HeaderSolutions.js` — inner-pages header (different active-indicator UI, inline lang toggle). ~458 lines.
- `layout/HeaderStrato.js`, `HeaderPower.js`, `HeaderCyber.jsx`, `HeaderSmart.jsx`, `HeaderGraphic.jsx` — five themed headers, each differing from the others essentially only by logo `src` and CSS-module import (all export at line ~98; shared ~97-line preamble).
- `layout/ClientLayoutWrapper.jsx` — sets `lang`/`dir`, applies font class, renders `WhatsAppFloat`.
- `footer/Footer.js` — newsletter form (no-op), quick links, socials, address, hardcoded Google Maps iframe.
- `whatsapp/WhatsAppFloat.jsx` — floating WhatsApp button + timed bubble messages (session-persisted). Solid.

**Home sections**
- `hero-section/Hero.js` — copy + animated arrow + solution carousel (Swiper) + partner marquee (Swiper).
- `hero-section/OrbitScene.js` — GSAP MotionPath orbit animation (SVG), reduced-motion aware, desktop-only. Well built.
- `solutions/SolutionsCom.js` — solution list + lazy `OrbitScene` (idle, desktop).
- `credibility/Credibility.js` — "why choose us" cards (grid desktop / Swiper mobile).
- `statsKey/StatsKey.js` + `statsKey/CountUpNumber.jsx` — count-up stats (IntersectionObserver).
- `questions/Questions.js` — custom FAQ accordion (Bootstrap classes + custom state).

**Shared content**
- `contactSection/ContactSection.jsx` — office switcher (3 **inline SVG maps** — this file is ~287 lines but ~100k tokens due to raw SVG path data) + localized contact form (no submit backend), themeable via `variant`.
- `mainAccordion/MainAccordion.js` — generic, data-driven accordion. Reads `t[source]` (`source` is a **translation key**, e.g. `mainCyberAccordion`), themed via `variant`. This is the one genuinely reusable content component and the model the whole codebase should follow.
- `solutionsCom/SolutionsList.js` — solutions landing list (data-driven from `t.solutionsList` + local meta).

**Utilities**
- `app/BootstrapClient.jsx` — dynamically imports Bootstrap JS bundle on mount.
- `common/AosInit.jsx` — AOS init (**never imported → dead**, see §12).

Full used/orphan split is in §11–§12.

---

## 5. Styling system inventory

- **Bootstrap 5** full CSS imported globally in `app/layout.js`; layout grid (`container`, `row`, `col-*`) used across pages; Bootstrap JS bundle loaded on mount (only real consumer is the FAQ, which is otherwise custom).
- **CSS Modules** — one `*.module.css` per component/page (**~35 module files**, of which several belong to orphan components).
- **`app/globals.css`** — reset + font-family variables + weight/family helper classes only. **There is NO design-token layer:** no CSS custom properties for color, spacing, radius, shadow, z-index, or a typography scale. Colors, gaps, radii, and shadows are hardcoded inside each module (and per-theme "glow" blobs are duplicated per page).
- **Fonts** — `next/font/google`: **Inter** (Latin, `--font-inter`) and **Tajawal** (Arabic, `--font-tajawal`), swapped by `.font-english` / `.font-arabic` on the wrapper. Good.
- **Theming** — per-solution accent color is expressed ad-hoc: a `variantClassMap` in `MainAccordion`/`ContactSection`, a JS `orbitColorMap` in `SolutionsCom`, and duplicated glow/gradient CSS per page. No single source of truth for the five brand accents (strato/power/cyber/smart/graphic).

**Implication:** the single highest-leverage redesign foundation is a **design-token system** (§18).

---

## 6. Localization / i18n inventory

- **Custom context** (`context/LanguageContext.jsx`) via `providers/AppProviders.jsx`. Exposes `t`, `language`, `setLanguage`, `toggleLanguage`, `isArabic`, `dir`, `mounted`. Persists to `localStorage("techno-language")`; sets `document.documentElement.lang`/`dir` client-side.
- **Dictionaries:** `locales/en.js` + `locales/ar.js` (via `locales/index.js`).
  - **30 top-level keys, structurally identical between EN and AR** (571 `key:"value"` leaves each, 47 array-string leaves each, 28 image-path leaves each — full parity, **no missing keys**).
  - Arabic is **genuine RTL script** throughout (Latin only for brand name, technical tokens, emails/phones).
  - Coverage is strong: 34 files consume `t`; visible text, `alt`, `placeholder`, form labels, and button `aria-label`s are localized.
- **RTL support:** `dir` is toggled on `<html>` and on the wrapper; components pass `dir={isArabic?"rtl":"ltr"}`; Swiper instances are re-keyed on locale; directional chevrons/arrows are conditionally swapped. Baseline RTL works, **but styling relies on physical `left/right`/`text-align` rather than CSS logical properties** in the modules (needs audit during redesign).

**i18n defects found (content-level, fixable):**
1. `ar.js` project **dates left in English** (`"Aug 5, 2025"`).
2. **Placeholder brand names** `about.brands.brand1…9` = "Brand 1…9" / "العلامة 1…9".
3. **US-format contact placeholders** (`+1 (555) 000-0000`, `john@company.com`) identical in Arabic.
4. **Naming inconsistency: "Graph" vs "Graphic"** across `solutionsSection`, `graphicPage`, `mainGraphicAccordion` vs `header`, `hero.slides`, `solutionsList`.
5. **Inconsistent Arabic names** for the same solution (e.g. "Strato" rendered 4 ways; "Cyber" as both حلول التقنية and حلول الأمن السيبراني).
6. `ar.js` projects **`alt` copy-paste bugs** (Power/Strato alt says "الاستراتيجية").
7. **Trailing space** in `ar.js` cyber `solutionsList.title`.
8. Accordion `ui{…}` + workflow/capabilities titles **duplicated verbatim** across all 5 accordion keys.

**i18n architecture gaps:**
- **Metadata is not localized** and `<html lang="en">` is static (SSR/crawlers always see English + `en_US`). Only flipped client-side after hydration.
- **No URL locale** — Arabic is not addressable/shareable/crawlable by URL (client-state only).
- **6 hardcoded English `aria-label`s** in `app/page.js` (section landmarks) do not translate.

---

## 7. Logo inventory — **KEEP ALL (do not delete)**

| Logo file | Referenced? | Where |
|---|---|---|
| `MMainLogo.png` | ✅ | `Header.js` (desktop) |
| `MMainLogoSolutions.png` | ✅ | `Header.js` (mobile), `HeaderSolutions.js` |
| `MMainLogoStrato.png` | ✅ | `HeaderStrato.js` |
| `MMainLogoPower.png` | ✅ | `HeaderPower.js` |
| `MMainLogoCyber.png` | ✅ | `HeaderCyber.jsx` |
| `MMainLogoGrafic.png` | ✅ | `HeaderGraphic.jsx` |
| `MMainLogoSmart.png` | ✅ | `HeaderSmart.jsx` |
| `Logo-Dark.png` | ⚠️ no reference | keep per requirement |
| `Logo-Power.png` | ⚠️ no reference | keep per requirement |
| `Logo-Strato.png` | ⚠️ no reference | keep per requirement |
| `Logo-Techno.png` | ⚠️ no reference | keep per requirement |
| `MainLogo.svg` | ⚠️ no reference | keep per requirement (**SVG — ideal for redesign**) |
| `MainLogoCyber.svg` | ⚠️ no reference | keep per requirement |

> Minor inconsistency: `Header.js` uses `MMainLogo.png` on desktop but `MMainLogoSolutions.png` on mobile.

---

## 8. Image / asset inventory

`public/images/` = **67 files** (root) + **31 files** in `icons_SVG/` = **98 total.**
- Root: 13 logos (§7), `Ineed{1,2,3,44,5}.png` (hero), `Why{1–5}.png` (credibility), `brand{1–6}.png`, `partner{1–21,23,24,25,26,27,28}.png`, `image{12–52}.png`, `Ellipse 6.png`, `solutions3.png`, `strato-solutions*-removebg-preview.png` (×4).
- `icons_SVG/`: `arrow-right, content, design, device, integration, power1–24, security, uiux` (all `.svg`).

**Referenced (present + used): 47.** **Unreferenced: 51** (6 are logos → keep; **45 non-logo orphans**).

### Broken references (files referenced in code/locales but MISSING from `public/`)
These **404 at runtime** and are a top correctness problem:
- **Solution-detail hero banners:** `Bannerpower.png`, `Cyber_Banner.png`, `Smart_Banner.png`, `Grafic_Banner.png` → 4 of 5 solution pages show a broken hero image (only strato uses the existing `Ineed1.png`).
- **Solutions-landing images:** `Last_Strato_Bannerr.webp`, `Last_Power_Bannerr.webp`, `Last_Cyber_Banerr.webp`, `Last_Smart_Bannerr.webp`, `Last_Grafic_Bannerr.webp` (in `SolutionsList.js`) — all missing.
- **Locale-referenced (used by orphan components / stale keys):** `last_{Strato,Power,Cyber,Smart,Grafic}_Home.WEBP`, `Industries1.WEBP`–`Industries16.WEBP`, `footer-map.png`, `about-legacy.png` (the About "legacy" image — **on the live about page**).
- **Orphan-accordion webp:** `DDD1-3`, `CCC 1-3`, `BBB1-3`, `Solar1-3` (only in orphan accordion components).
- `partner22.png` (referenced in orphan `OurPartners.js`).

> There are **no `.webp/.jpg/.jpeg/.avif/.gif` files in `public/` at all** — every `.WEBP` reference is broken.

---

## 9. Used asset list (safe — in active render paths)

- Logos: `MMainLogo.png`, `MMainLogoSolutions.png`, `MMainLogoStrato/Power/Cyber/Grafic/Smart.png`.
- Hero: `Ineed1.png`, `Ineed2.png`, `Ineed3.png`, `Ineed44.png`, `Ineed5.png`.
- Credibility (via locales): `Why1.png`–`Why5.png`.
- Brand marquees: `brand1.png`–`brand6.png`.
- Solution-page partner marquees: `partner4, partner9, partner10, partner11, partner13, partner14, partner15, partner25`.

> `partner1–21,23,24` are referenced **only** by the orphan `OurPartners.js`; they become orphans if that component is removed (see §12/§17).

---

## 10. Unused / probably-unused asset list

**High confidence (searched by full filename AND basename across all source, locales, and CSS — zero hits; no dynamic/`url()` paths exist):**

**Root images (14):** `Ellipse 6.png`, `image12.png`, `image22.png`, `image32.png`, `image42.png`, `image52.png`, `partner26.png`, `partner27.png`, `partner28.png`, `solutions3.png`, `strato-solutions1111-removebg-preview.png`, `strato-solutions11111-removebg-preview.png`, `strato-solutions111111-removebg-preview.png`, `strato-solutions1111111-removebg-preview.png`.

**Entire `icons_SVG/` folder (31):** `arrow-right, content, design, device, integration, power1–power24, security, uiux` — **no `.svg` string exists anywhere in source**; all in-app icons are inline JSX SVG or react-icons.

**Keep despite no reference (logos, 6):** `Logo-Dark.png`, `Logo-Power.png`, `Logo-Strato.png`, `Logo-Techno.png`, `MainLogo.svg`, `MainLogoCyber.svg`.

**Conditional orphans:** `partner1–21,23,24.png` (orphaned only if `OurPartners.js` is not revived).

> Deletion is a **Phase 4** action requiring its own report + approval. Nothing is deleted now.

---

## 11. Used component list

`Header`, `HeaderSolutions`, `HeaderStrato`, `HeaderPower`, `HeaderCyber`, `HeaderSmart`, `HeaderGraphic`, `ClientLayoutWrapper`, `Footer`, `WhatsAppFloat`, `Hero`, `OrbitScene`, `SolutionsCom`, `Credibility`, `StatsKey`, `CountUpNumber`, `Questions`, `ContactSection`, `MainAccordion`, `SolutionsList`, `BootstrapClient`. (Plus context/provider.)

---

## 12. Unused / orphan component list (defined, never imported)

Verified by import-grep across `app/**` + `components/**` (only self-references found):

1. `components/aboutUs/AboutUS.js` (+ `AboutUs.module.css`) — renders `about` + `about.brands` translations and `brand1-3`.
2. `components/industriesCom/Industries.js` (+ `Industries.module.css`) — renders `industries` (16 items) + `Industries*.WEBP` (missing).
3. `components/ourPartners/OurPartners.js` (+ `OurPartners.module.css`) — renders `partners` + `partner1-24` (incl. missing `partner22`).
4. `components/projectComp/ProjectComp.js` (+ `ProjectComp.module.css`) — renders `projects` items + `last_*_Home.WEBP` (missing).
5. `components/common/AosInit.jsx` — **never mounted ⇒ AOS never initialized ⇒ all `data-aos` inert ⇒ `aos` is a dead dependency.**
6. `components/mainCyberAccordion/MainCyberAccordion.jsx` (+ css) — **superseded** by generic `MainAccordion`.
7. `components/mainSmartAccordion/MainSmartAccordion.jsx` (+ css) — superseded.
8. `components/mainPowerAccordion/MainPowerAccordion.js` (+ css) — superseded.
9. `components/mainGraphicAccordion/MainGraphicAccordion.jsx` (+ css) — superseded.

> **Important nuance:** items 1–4 are orphaned *code*, but the *content* they render (About teaser, Industries×16, Partners, Projects×5) is fully authored and translated in `en.js`/`ar.js`. That content is a **redesign asset**, not just cleanup — the redesign can revive these as real, well-designed sections (§18) or consciously retire them + their translation keys (§17).

---

## 13. Current UX / design weaknesses

1. **Massive header duplication.** Seven header components with ~90% shared logic. `Header` and `HeaderSolutions` are two different nav UIs (~460–500 lines each); the five themed headers differ from one another only by logo + CSS module. Any nav change must be made in up to 7 places.
2. **Five near-duplicate solution pages.** `strato/power/cyber/smart/graphic` pages differ only in: header import, hero image `src`, hardcoded partner array, `MainAccordion` `variant`+`source`, and `ContactSection` `variant`. They should be **one data-driven template**.
3. **No design system.** No tokens; colors/spacing/radii/shadows/glows hardcoded and duplicated per module → visual drift, hard to re-theme, inconsistent by construction.
4. **Broken imagery across the live site** (§8): 4/5 solution heroes, all 5 solutions-landing images, the About legacy image, industries, and project cards resolve to 404s.
5. **Placeholder / inconsistent content.** "Brand 1–9"; the *same* `brand1.png` is labelled "Microsoft" on one page and "LONGi" on another; partner logos are an ad-hoc mix of images and text labels; `metadataBase` is `https://your-domain.com`.
6. **Dead interactions.** Footer newsletter form only `preventDefault()`s (no backend); the FAQ/Questions primary CTA button has no handler or href; a footer "social" link points to `/` (opens home in a new tab).
7. **Authored content hidden.** Industries, Partners, Projects, About sections exist in content but render nowhere (§12).
8. **Motion inconsistency.** Intended AOS entrance animations are dead; Hero's decorative arrow and Swiper autoplay marquees run regardless of `prefers-reduced-motion`.
9. **Chrome inconsistency.** `/projects` lacks the shared Footer; home uses a different header UI than every other page.
10. **Generic decoration.** Multiple "glow blob" divs (`bgGlowOne…Four`) per hero with no unifying visual concept.

---

## 14. Performance risks

1. **`unoptimized` on essentially every `next/image`** (`Image unoptimized …` in Header, Hero, Credibility, SolutionsList, all solution pages). This disables Next.js image optimization/resizing/format negotiation — the single biggest perf regression, on a marketing site where LCP is a hero image.
2. **8/10 routes are fully client-rendered** (`"use client"` page roots). A public marketing/SEO site ships far more JS than needed and loses SSR/streaming benefits.
3. **Bootstrap weight.** Full Bootstrap CSS is global and the JS bundle is loaded on mount, though the only interactive Bootstrap consumer (FAQ) is otherwise custom — likely removable.
4. **Multiple Swiper instances** per page (hero has two; every solution page has a partner marquee; credibility + accordion add more).
5. **Very large `ContactSection.jsx`** due to three inline SVG country maps (~100k tokens of path data) shipped to every page that renders contact (i.e. all of them).
6. **Broken images** trigger failed network requests and can cause layout shift where dimensions aren't reserved.
7. **Good patterns to preserve:** `OrbitScene` is lazy (`ssr:false`), desktop-gated, idle-scheduled, and cleans up its GSAP context; `StatsKey`/`CountUpNumber` use IntersectionObserver + rAF with cleanup; home sections are `next/dynamic`.

---

## 15. Accessibility risks

1. **SSR `lang="en"` always.** First paint / crawlers / AT get `lang="en"` + `dir="ltr"` even in Arabic; only corrected client-side post-hydration.
2. **Hardcoded English section `aria-label`s** in `app/page.js` (6) — wrong language for AT users in Arabic mode.
3. **`CountUpNumber` ignores `prefers-reduced-motion`** (always animates).
4. **Non-actionable button** — the Questions CTA is a real `<button>` with no action (confusing for keyboard/AT).
5. **Mobile menu focus management** — drawer opens without a focus trap or focus move/restore (needs verification + fix in redesign).
6. **Motion not globally gated** — Swiper autoplay + Hero arrow draw ignore reduced-motion (`OrbitScene` does respect it — good).
7. **Contrast unknown** — with no token system, WCAG AA contrast (4.5:1 / 3:1) is unverified across the five accent themes.
8. **Baseline positives:** semantic landmarks (`header/nav/main/footer/section/address`), `aria-current`, `aria-expanded`/`aria-controls`, visually-hidden headings, labelled inputs, `rel="noopener noreferrer"` on external links, `aria-hidden` on decorative SVGs.

---

## 16. SEO risks

1. **No per-page metadata for 8/10 routes** — client-component pages can't export `metadata`, so only `/` and the root layout have titles/descriptions. About, solutions, all 5 solution details, projects, and contact have **no unique title/description/canonical/OG**.
2. **Placeholder `metadataBase` / OG url** (`https://your-domain.com`) → wrong canonical and OG/Twitter URLs.
3. **`<html lang>` never reflects Arabic**; `openGraph.locale` fixed to `en_US`; no `alternates.languages`.
4. **No `sitemap`, `robots`, JSON-LD (Organization/LocalBusiness), or OG images.**
5. **Heavy client rendering** hurts crawl/paint on public pages.
6. **`/projects` is thin** ("coming soon") — weak indexable content.
7. **Positives:** metadata `title.template`, keywords, and base OG/Twitter exist at the layout level; heading hierarchy is mostly sane.

---

## 17. Cleanup opportunities (execute in Phase 4, with report + approval)

1. **9 orphan component directories** (§12) + their CSS modules.
2. **45 non-logo orphan assets** (§10): 14 root images + entire `icons_SVG/` folder.
3. **Dead `aos` dependency** + `AosInit.jsx` (either wire AOS up intentionally or remove it and the inert `data-aos` attributes).
4. **Dead/stale translation keys** *if* their sections aren't revived: `about`(+`brands`), `industries`, `partners`, home `projects` items, `footer.mapImage`, `aboutUsPage.legacy.image`.
5. **Broken image references** — fix (provide assets) or remove (see §8).
6. **Commented-out dead code** — `app/projects/page.js` hero block; `Header.js` logo comment.
7. **Content hygiene** — placeholder brands, "Graph"/"Graphic", Arabic name inconsistencies, `alt` copy-paste bugs, trailing space, English dates in `ar.js` (§6).
8. **Conditional partner assets** `partner1–21,23,24` follow the fate of `OurPartners`.

---

## 18. Redesign opportunities (feed into Phase 2 plan)

1. **Design-token foundation** — `:root` CSS custom properties for color, the 5 brand accents, spacing scale, radius, shadow, z-index scale, and a type scale; theme via a single `data-solution` attribute instead of scattered JS color maps + duplicated glow CSS.
2. **One config-driven `Header`** (+ `Footer`) hoisted into a **shared layout / route group**, themed by tokens — collapses 7 headers → 1 and gives consistent chrome (fixes `/projects` footer gap).
3. **One data-driven `SolutionDetailTemplate`** — collapses 5 solution pages into a template fed by a solutions config + existing `MainAccordion`/`ContactSection` variants.
4. **Server-first rendering** — convert marketing pages to Server Components with small client "islands" (hero carousel, `OrbitScene`, accordion, forms). Unlocks per-page `metadata`, better LCP, less JS.
5. **Vector/CSS visual system instead of missing rasters** — replace the 404-ing hero/solution/industry images with SVG/gradient/geometric visuals and the existing SVG logos (aligns with the user's "prefer SVG/CSS if you can't generate real images" instruction and eliminates broken paths).
6. **Revive authored content** — turn Industries (16), Partners, Projects (5), and About/brands into real, designed, bilingual sections (content already exists), or deliberately retire them.
7. **SEO/i18n hardening** — real domain + `metadataBase`; per-route metadata; `sitemap`/`robots`; Organization JSON-LD; OG images; localized metadata; correct SSR `lang`/`dir`. (Note: **URL-based locale routing (`/en`,`/ar`) is a routing change → requires explicit approval** before Phase 3.)
8. **Performance** — remove `unoptimized` (real optimization), trim Bootstrap footprint, extract inline SVG maps out of the always-loaded contact bundle, keep heavy widgets lazy.
9. **Motion strategy** — one intentional, reduced-motion-aware system (decide: revive AOS *or* standardize on GSAP/CSS; do not ship a dead one).
10. **Accessibility** — token-driven AA contrast, mobile-menu focus trap + restore, localized landmark labels, global reduced-motion honor, real actions on all buttons.
11. **RTL correctness** — migrate modules to CSS **logical properties** (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`).
12. **Honest form UX** — since there is no backend, either present contact/newsletter as `mailto:`/WhatsApp/tel deep-links (no fake submit) or clearly gate real submission behind a confirmed API contract. **Do not invent endpoints.**

---

## Constraints honored / open questions

**Honored:** no source files edited; logos catalogued as keep-only; nothing deleted; no endpoints invented; RTL/Arabic preserved in analysis.

**Questions for Phase 2 / 3 (need your decision):**
1. **Git:** initialize a repo now so Phase 3 can branch safely? (Blocker.)
2. **Locale routing:** keep client-only language toggle, or move to URL-based `/en` `/ar` (bigger change, better SEO/shareability, needs approval)?
3. **Contact/newsletter:** confirm there is no backend — should these become deep-links (mailto/WhatsApp/tel), or is an API contract coming?
4. **Hidden content:** revive Industries/Partners/Projects/About sections, or retire them?
5. **Real domain** for `metadataBase`/canonical/OG?
6. **Scope of route changes:** all 10 current routes preserved (recommended), correct?
