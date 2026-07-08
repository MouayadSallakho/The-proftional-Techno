# Public Asset Cleanup Report — Phase 4E

Status: **Analysis only. No assets deleted. No dependencies changed. No commits.**
Branch: `redesign/site-overhaul` · Working tree at analysis start: **clean**.
Generated after all redesign + code cleanup (dead components, per-solution
accordions, AOS, and active-code lint all resolved).

This report classifies every file under `public/` by usage, backed by reference
searches, and proposes a safe Phase 4F deletion set. **Nothing is deleted here.**

---

## 0. Method

- **Inventory:** `find public -type f` → **98 files** (all under `public/images/`).
- **Reference search** across current active source (`.js/.jsx/.mjs/.css`) for:
  `/images/…`, root-relative `*.png|jpg|webp|svg|ico`, `url(...)`, `src=`,
  `<Image`, `icons_SVG`, and template-literal path construction (`` `/images/${…}` ``).
- **Renderer enumeration:** every `src=` / `<Image` / `url(` site in `components/`
  and `app/` was listed to confirm the complete set of asset consumers.
- **Verification commands run this phase:** `npm run lint` (0 problems), `npm run build`
  (pass). No source changed.

### Complete list of active image-rendering sites (evidence)

| Source | Asset(s) rendered |
| --- | --- |
| `lib/seo.js` (Organization/OG logo) | `/images/MMainLogo.png` |
| `components/layout/SiteHeader.jsx` | `/images/MMainLogo.png` |
| `components/layout/SiteFooter.jsx` | `/images/MMainLogo.png` (+ external Google Maps embed URL, not a public asset) |
| `components/intro/BrandSystemIntro.jsx` | `/images/MMainLogo.png` |
| `components/sections/home/PartnersStrip.jsx` | `/images/brand1.png … brand6.png` |
| `components/sections/home/WhyUs.jsx` (`src={item.image}`) | `/images/Why1.png … Why5.png` |
| `components/hero-section/OrbitScene.js` | inline SVG `url(#…)` gradient/filter refs only — **no public files** |

No CSS `url()` references any public raster. No dynamic/template-literal image
paths exist. `WhyUs` is the ONLY component that renders a locale `.image` field
(→ the `whyUs` block → `Why*.png`); no other active component renders any other
locale image field.

---

## 1. What was analyzed
`public/` (only `public/images/` and its `icons_SVG/` subfolder exist — 98 files),
cross-referenced against active JS/JSX/CSS, locale data, and metadata/OG/icon
sources. Also checked for references to files that do not physically exist.

## 2. Files created/changed
- **Created:** `.claude/references/public-asset-cleanup-report.md` (this file).
- No assets or source files changed. No deletions. No commit.

---

## 3. Active assets (in use — MUST KEEP) — 12 files

| File | Status | Evidence | Risk |
| --- | --- | --- | --- |
| `images/MMainLogo.png` | active | SiteHeader, SiteFooter, BrandSystemIntro, `lib/seo.js` (OG/JSON-LD logo) | — keep |
| `images/brand1.png` … `brand6.png` (6) | active | `PartnersStrip.jsx` (Home partners strip) | — keep |
| `images/Why1.png` … `Why5.png` (5) | active | locale `whyUs` items → `WhyUs.jsx` `src={item.image}` | — keep |

## 4. Must-keep logo / brand assets (unreferenced but protected) — 12 files
Currently unreferenced (the redesign standardized on `MMainLogo.png`), but these
are **brand marks / logo variants** — the phase rules forbid deleting logo/brand
assets. **Status: must keep. Risk: do-not-delete.**

- `images/Logo-Dark.png`, `images/Logo-Power.png`, `images/Logo-Strato.png`, `images/Logo-Techno.png`
- `images/MMainLogoCyber.png`, `images/MMainLogoGrafic.png`, `images/MMainLogoPower.png`, `images/MMainLogoSmart.png`, `images/MMainLogoSolutions.png`, `images/MMainLogoStrato.png`
- `images/MainLogo.svg`, `images/MainLogoCyber.svg`

Recommended action: **keep** (revisit only with explicit brand-owner approval).

## 5. Confirmed unused asset candidates — 63 files (low risk)
Referenced **only by components deleted in earlier phases**; zero active references
now (verified — including no dynamic paths and no `icons_SVG` references anywhere).

| Group | Count | Was used by (now deleted) | Evidence | Risk |
| --- | --- | --- | --- | --- |
| `images/partner1.png … partner28.png` (partner22 absent) | 27 | `ourPartners/OurPartners.js` (deleted Cut A) | no active ref; only dead component | low |
| `images/Ineed1.png, Ineed2.png, Ineed3.png, Ineed44.png, Ineed5.png` | 5 | `hero-section/Hero.js` (deleted Cut A) | no active ref | low |
| `images/icons_SVG/*` (`arrow-right, content, design, device, integration, security, uiux` + `power1…power24`) | 31 | old power/solution components (deleted) | `grep "icons_SVG"` → **NONE** in active source | low |

Recommended action: **delete in Phase 4F** (low risk — replaced by inline
`SolutionGlyph` SVG + code visuals; build already green without them).

## 6. Probably unused asset candidates — 11 files (medium risk)
No reference in active source and no known dead-component reference, but not a
logo/brand mark. Verify once more before deleting.

| File(s) | Count | Notes | Risk |
| --- | --- | --- | --- |
| `images/image12.png, image22.png, image32.png, image42.png, image52.png` | 5 | legacy hero/section imagery; no reference found | medium |
| `images/solutions3.png` | 1 | legacy solutions imagery; no reference | medium |
| `images/strato-solutions1111-removebg-preview.png` (+ `11111`, `111111`, `1111111`) | 4 | old cut-out solution images; no reference | medium |
| `images/Ellipse 6.png` | 1 | legacy decorative; filename has a space | medium |

Recommended action: **inspect manually, then delete in Phase 4F** if still
unreferenced (medium risk only because they aren't tied to a known deleted
component — the evidence is "no reference found," not "referenced by dead code").

## 7. Uncertain assets
**None.** Every physical file falls into active, must-keep-logo, confirmed-unused,
or probably-unused. No file has ambiguous/dynamic usage (no template-literal paths;
the only locale-`.image` renderer is `WhyUs` → `Why*.png`).

## 8. Missing asset references (referenced but file does NOT exist)
These paths appear in **locale data only** and point to files absent from `public/`.
Crucially, **no active component renders these fields** (only `WhyUs` reads
`.image`, and it reads `Why*.png`), so they cause **no broken images on any page** —
they are inert dangling data.

| Reference path | Source file(s) | Source active? | Rendered on a page? | Recommended action |
| --- | --- | --- | --- | --- |
| `/images/last_Strato_Home.WEBP`, `last_Power_Home.WEBP`, `last_Cyber_Home.WEBP`, `last_Smart_Home.WEBP`, `last_Grafic_Home.WEBP` | `locales/en.js`, `locales/ar.js` | active file, **field not rendered** | no | leave locale data as-is this phase (asset-only scope); optional future locale-data cleanup |
| `/images/Industries1.WEBP` … `Industries16.WEBP` | `locales/en.js`, `locales/ar.js` | active file, **field not rendered** (IndustriesGrid renders text/CSS, not images) | no | same — optional future locale-data cleanup |
| `/images/footer-map.png` | `locales/en.js`, `locales/ar.js` | active file, **not used** (SiteFooter uses an external map embed) | no | same |
| `/images/about-legacy.png` | `locales/en.js`, `locales/ar.js` | active file, **not used** by AboutView | no | same |

Note: the deleted per-solution accordions also referenced non-existent images
(`Solar*`, `CCC*`, `DDD*`, `BBB*`), but those sources are gone, so no action.

## 9. Safe Phase 4F deletion proposal
**Cut A (low risk) — 63 files:** all of §5 (27 `partner*`, 5 `Ineed*`, 31 `icons_SVG/*`).
**Cut B (medium risk, inspect first) — 11 files:** all of §6 (5 `image*2`, `solutions3.png`, 4 `strato-solutions*-removebg`, `Ellipse 6.png`).

After deletion, expected result: **24 files remain** (12 active + 12 logo/brand),
build stays green (none are referenced), no route/SEO/OG regression.

**Do NOT include in 4F:** any file in §3 (active) or §4 (logo/brand). **Do NOT edit
locale data** in 4F (the missing-reference cleanup in §8 is a separate, optional
locale-data phase, not an asset deletion).

## 10. Files intentionally not touched
All 98 public files (analysis only), all locale files, all source, all deps,
`app/icon.svg` and `app/opengraph-image.js` (Next app-dir conventions — not in
`public/`, and required; out of scope and must be kept).

## 11. Lint result
`npm run lint` → **0 problems.** (No source changed this phase.)

## 12. Build result
`npm run build` → **PASS.** All 16 routes prerender `○ (Static)`.

## 13. Git status
Branch `redesign/site-overhaul`. Only this untracked report is added:
```
?? .claude/references/public-asset-cleanup-report.md
```
No source/asset changes. Not committed.

## 14. Risks
- **Logo variants** (§4) are unreferenced today; deleting them later would need
  brand-owner sign-off — kept out of the deletion proposal deliberately.
- **§6 medium-risk files** are classified from "no reference found" rather than a
  known dead-component link — re-grep at 4F time before deleting.
- **Missing locale references** (§8) are harmless today (not rendered) but remain
  as dangling data; a future locale-data pass could remove those `image` fields.
  Editing locale files is out of this asset-cleanup scope.
- Filename `Ellipse 6.png` contains a space — quote the path when deleting.

## 15. Next recommended phase
**Phase 4F — public asset deletion (Cut A):** delete the 63 confirmed-unused files
(§5) with `git rm`, then `npm run build` + a broken-image SSR check on Home; then,
after a re-grep, **Cut B** for the 11 medium-risk files (§6). A later optional
**locale-data cleanup** can remove the dangling `image` fields from §8.
