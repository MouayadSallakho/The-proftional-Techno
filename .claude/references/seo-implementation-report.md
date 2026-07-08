# SEO Implementation Report — Phase 3B.1

> Technical SEO foundation implemented during Phase 3B.1 (Home first-impression + SEO). Scope is deliberately conservative: real, safe, standards-based technical SEO with **no invented production domain**. Verified via `npm run build` + a live Playwright pass against `next start`.
>
> **Branch:** `redesign/site-overhaul` · **Date:** 2026-07-05 · **Domain:** `TODO_UNCONFIRMED`
>
> **Phase 3B.2 update:** favicon/app icon added (`app/icon.svg`); dark-page overscroll flash fixed (scoped `:has`); minor RTL polish (directional arrows mirror, numerals forced LTR). Favicon status in §5/§8; nothing new is domain-dependent.
>
> **Phase 3C.2 update:** the Solutions landing (`/solutions`) + all 5 `/solutions/*` detail pages were redesigned as Server Components with unique per-route metadata, BreadcrumbList/Service/ItemList structured data, strong internal linking, and code-generated vector visuals that replace the previously-broken banner rasters. Full detail in §11.
>
> **Phase 3D.1 update:** `/about-us` was redesigned as a Server Component with unique per-route metadata, Organization + BreadcrumbList JSON-LD, strong internal links (`/solutions`, `/projects`, `/contact`), and code-generated vector visuals replacing the broken `about-legacy.png`. Full detail in §12.
>
> **Phase 3D.2 update:** `/contact` was redesigned as a Server Component with unique per-route metadata, Organization + BreadcrumbList JSON-LD, real safe contact actions (mailto/tel/WhatsApp/maps) and a non-submitting inquiry composer (no backend, no fake submit), plus internal links to `/solutions`, `/about-us`, `/projects`. Full detail in §13.
>
> **Phase 3D.3 update:** `/projects` was redesigned as a Server Component with unique per-route metadata + BreadcrumbList JSON-LD. It is **honest** — no fake case studies/clients/metrics; it shows real capability categories (solution lines), reused aggregate stats, an explicit "case studies being curated" state, and CTAs to `/contact`, `/solutions`, `/about-us`. **All public routes now have per-route metadata.** Full detail in §14.

---

## 1. Pages covered

- **Home (`/`)** — full metadata + structured data + first-impression polish (primary focus of this phase).
- **Site-wide (all 10 routes)** — `sitemap.xml` and `robots.txt` enumerate every existing route; root-layout metadata (title template, base OG/Twitter) already applied in Phase 3A still governs the other pages.
- **Solutions (Phase 3C.2):** `/solutions` + the 5 `/solutions/*` detail pages now have unique per-route metadata + structured data (converted to Server Components). See §11.
- **About (Phase 3D.1):** `/about-us` now has unique per-route metadata + Organization/BreadcrumbList structured data (converted to a Server Component). See §12.
- **Contact (Phase 3D.2):** `/contact` now has unique per-route metadata + Organization/BreadcrumbList structured data (converted to a Server Component). See §13.
- **Projects (Phase 3D.3):** `/projects` now has unique per-route metadata + BreadcrumbList structured data (converted to a Server Component). See §14.
- **All 10 public routes now have unique per-route metadata + structured data.** No page inherits only root-layout defaults anymore.

## 2. Metadata added

- **Home `metadata` (Server Component)**: absolute `title` ("Techno Solutions — Digital, Energy, Cyber & Smart Systems") to avoid the `%s | …` self-duplication; unique `description`; `alternates.canonical: "/"`; `openGraph` (type/siteName/url/title/description/locale); `twitter` (summary_large_image + title/description). OG/Twitter **images auto-supplied** by the generated `app/opengraph-image.js`.
- **Central config** (`lib/site.js`, from Phase 3A): `SITE_URL` (TODO placeholder or `NEXT_PUBLIC_SITE_URL`), `SITE_NAME`, `SITE_DESCRIPTION`, `metadataBase` wired in the root layout.
- **EN/AR strategy**: SSR metadata is currently **English only** — the language is a client-side context (no `/en` `/ar` routes yet), so the server cannot know the visitor's language at request time. Per-locale metadata + `alternates.languages` (hreflang) are **blocked on the deferred locale-routing migration** and documented in §8. RTL rendering itself is fully working (verified: `dir="rtl"`, `lang="ar"`).

## 3. Structured data added

- **Organization** JSON-LD (name, url, logo, description, `sameAs` = verified Instagram + LinkedIn, `contactPoint` with phone/email/`areaServed: [SY, AE, IQ]`/`availableLanguage: [en, ar]`, `PostalAddress`: Damascus/SY). Data is factual (from the existing footer/contact content) — no invented claims.
- **WebSite** JSON-LD (name, url, `inLanguage: [en, ar]`).
- **Not used: LocalBusiness** — deliberately avoided; we lack verified geo-coordinates/opening hours, and the task said LocalBusiness only if location data is reliable. Organization is the safe choice.
- **Implementation**: built in `lib/seo.js`, rendered on Home as two `<script type="application/ld+json">` tags. Content is trusted/static and serialized with `<`→`<` escaping (`jsonLdString`) to prevent any `</script>` breakout. **Verified**: both blocks parse in the browser (`@type` = Organization, WebSite).
- All schema URLs derive from `SITE_URL` → currently the **placeholder domain** (see §8).

## 4. Sitemap / robots status

- **`app/sitemap.js`** → `/sitemap.xml` (verified prerendered). Lists all 10 routes with `lastModified`, `changeFrequency`, and `priority` (Home 1.0, solution details 0.8, solutions landing 0.9, etc.). URLs built from `SITE_URL`.
- **`app/robots.js`** → `/robots.txt` (verified prerendered). `allow: /` for all agents; references `${SITE_URL}/sitemap.xml`.
- **Blocker**: both emit **placeholder-domain URLs** until the real domain is set (see §8). Structure/routes are correct now; only the origin needs swapping.

## 5. Image / alt status

- **Zero broken images** on Home — verified live: 19 `<img>` elements, all loaded (`naturalWidth > 0`). This resolves the "broken images everywhere" finding for the Home page.
- **Alt text**: logo uses `t.header.logoAlt`; partner logos use `${t.partners.logosAltPrefix} N`; decorative "why us" icons use `alt=""` (correct — the adjacent heading carries meaning); orbit visual is `aria-hidden`. No missing/duplicated meaningful alt on Home.
- **No fake raster paths** introduced. All decorative visuals are CSS/SVG (blueprint grid, accent glow, corner ticks, project-card gradients, industry glyphs).
- **OG image** is generated by code (`next/og` `ImageResponse`, 1200×630) — not a shipped raster file.
- **Favicon / app icon (added in Phase 3B.2)**: `app/icon.svg` — a code-authored brand mark (teal + blue overlapping rounded squares on a dark tile, matching the logo). Next injects `<link rel="icon" type="image/svg+xml" href="/icon.svg">`, so modern browsers use the declared icon and no longer probe `/favicon.ico`. No raster/`.ico` file shipped; no fake path. See §8 for the legacy-`.ico` caveat.

## 6. Internal linking status

- Descriptive internal links via `next/link` throughout Home: header nav + solutions dropdown, solution cards (`aria-label` "Go to <Solution>"), footer quick links, projects teaser → `/projects`, contact CTAs → `/contact`. No raw `<a>` for internal routes. Crawlable paths to all main sections.
- External links (socials, WhatsApp, maps) use `target="_blank" rel="noopener noreferrer"`.

## 7. Performance risks

- **Positive**: Home is server-rendered (content in initial HTML → crawlable + fast FCP); the LCP `<h1>` is static (no entrance animation); the orbit scene is `dynamic(ssr:false)` + desktop/idle-gated with reserved space (no CLS); Motion via `LazyMotion`; `next/image` optimized (no `unoptimized` on Home); partner marquee is pure CSS.
- **Watch**: the `next/og` OG image renders at runtime (first request cost, cached after) — negligible. The footer Google-Maps `iframe` is lazy but is a third-party embed (did not load in the offline test harness; loads for real users).
- **Not yet measured**: live Lighthouse/Core-Web-Vitals numbers were not captured this session (server + Playwright DOM checks only). Recommended before final delivery.

## 8. Remaining SEO tasks after domain is provided

1. Set `NEXT_PUBLIC_SITE_URL` (or replace the placeholder in `lib/site.js`) → fixes `metadataBase`, canonical, OG/Twitter absolute URLs, sitemap/robots URLs, and JSON-LD URLs in one place.
2. **DONE — all public routes now have per-route metadata + structured data:** `/` (3B.1), `/solutions` + 5 `/solutions/*` (3C.2), `/about-us` (3D.1), `/contact` (3D.2), `/projects` (3D.3). No remaining pages inherit only root-layout defaults.
3. Per-locale metadata + `alternates.languages` (hreflang) + `openGraph.locale` per language — depends on the deferred `/en` `/ar` routing migration; also fixes SSR `lang` reflecting Arabic.
4. **Favicon — DONE (Phase 3B.2)** via `app/icon.svg`. Optional remaining polish (not blocking, not domain-dependent): add a legacy binary `app/favicon.ico` and `app/apple-icon.png` for older browsers / iOS home-screen. `.ico` can't be code-generated cleanly here, so it's deferred as an optional asset drop; SVG covers modern browsers.
5. Per-page canonical URLs for the remaining routes.
6. Optional: BreadcrumbList JSON-LD on solution detail pages; Service/Offer schema per solution line.
7. Submit `sitemap.xml` to Search Console once the domain is live; run a live Lighthouse SEO/CWV audit.

## 9. Required generated images

**None required for this phase.** All Home visuals are CSS/SVG/code-generated (including the OG card via `next/og`). No missing raster is referenced.

If, in a later phase, real photography/branded raster is desired (optional, not blocking), candidates would be documented here with purpose/dimensions/filename/placement — but the current direction (vector/CSS) needs no raster and avoids the broken-image problem entirely.

## 10. Browser / manual verification checklist

Automated verification **was available** (Playwright MCP) and was run against `next start` (production build). Results:

| Check | Result |
|---|---|
| Desktop (1440) renders, correct `<title>` | ✅ |
| Tablet/mobile (390) renders | ✅ |
| Horizontal overflow (desktop & mobile, EN & AR) | ✅ none (scrollWidth == clientWidth) |
| Broken images on Home | ✅ none (19/19 load) |
| `<h1>` present (LCP) | ✅ EN "Discover what we solve !" / AR "اكتشف أبعاد حلولنا التقنية!" |
| JSON-LD Organization + WebSite parse | ✅ |
| Arabic/RTL: `dir="rtl"`, `lang="ar"`, mirrored layout | ✅ |
| Header drawer open (aria-expanded, on-screen, focus moved in) | ✅ |
| Drawer Esc-close + focus restore + body scroll unlock | ✅ |
| Drawer `inert` when closed (links not tabbable) | ✅ (after fix) |
| Stats count-up animates on scroll | ✅ 1900+, 22K+, 800+, 30+, 6 |
| Scroll-reveal sections reach opacity 1 (not hidden behind JS) | ✅ |
| Console errors | ✅ favicon added in 3B.2 (`app/icon.svg`); re-verify after rebuild |
| Favicon / app icon | ✅ `app/icon.svg` (brand mark) — modern browsers use it |
| RTL directional arrows mirror | ✅ 3B.2 (`.rtlFlip` on forward arrows) |
| RTL numerals read LTR ("1,900+") | ✅ 3B.2 (`direction: ltr` on stat values) |
| Reduced-motion | ⏳ code-verified (global CSS collapse + `Reveal` static branch + `CountUpNumber` rAF-to-final); live media-emulation not run this session |
| Live Lighthouse / CWV numbers | ⏳ not captured this session |

**Manual QA still recommended before delivery:** real-device iOS/Android, VoiceOver/NVDA screen-reader pass on the drawer + accordion, live Lighthouse (Performance/SEO/Best-Practices/Accessibility), and reduced-motion via OS setting.

---

## 11. Solutions section (Phase 3C.2)

Redesigned the Solutions landing + 5 detail pages as one config-driven system. Verified via `npm run build` + a live `curl` pass against `next start` (browser-automation MCP was unavailable this session; live AR/RTL, overflow, and Lighthouse checks still pending — see below).

### 11.1 Pages covered
- **`/solutions`** — landing (positioning hero, five cards, "why one platform" value section).
- **`/solutions/strato-solutions`, `/power-solutions`, `/cyber-solutions`, `/smart-solutions`, `/graphic-solutions`** — detail pages from one shared `SolutionDetailTemplate`.

### 11.2 Metadata added (unique per route, English SSR)
| Route | `<title>` (verified) | canonical |
|---|---|---|
| `/solutions` | Solutions — One Platform, Five Disciplines \| Techno Solutions | `/solutions` |
| `/solutions/strato-solutions` | Strato Solutions — Software & ERP Development \| … | `/solutions/strato-solutions` |
| `/solutions/power-solutions` | Power Solutions — Solar & Alternative Energy \| … | `/solutions/power-solutions` |
| `/solutions/cyber-solutions` | Cyber Solutions — Security, Data Centers & Networks \| … | `/solutions/cyber-solutions` |
| `/solutions/smart-solutions` | Smart Solutions — Smart Buildings & Control \| … | `/solutions/smart-solutions` |
| `/solutions/graphic-solutions` | Graphic Solutions — Brand & Marketing Design \| … | `/solutions/graphic-solutions` |

Each also emits a unique `description`, `openGraph` (type/siteName/url/title/description/locale), and `twitter` (summary_large_image). Copy lives in `lib/solutions.js` (`seo.title`/`seo.description`) — factual, derived from `solutionsList`, no invented claims. OG/Twitter images auto-supplied by the global `app/opengraph-image.js`. Canonicals/OG URLs use the placeholder domain until it is set (§8).

### 11.3 Internal links added
- Landing → all 5 detail pages (accent cards) + `/contact` + WhatsApp.
- Each detail → `/solutions` (breadcrumb + "all solutions"), the other 4 lines (cross-nav cards), `/contact` (primary CTA) + WhatsApp. Verified in SSR HTML (e.g. strato links to cyber/graphic/power/smart + `/contact` + `/solutions`).

### 11.4 Broken image fixes
- **Removed** all references to the missing banner rasters: `Last_Strato_Bannerr.webp`, `Last_Power_Bannerr.webp`, `Last_Cyber_Banerr.webp`, `Last_Smart_Bannerr.webp` (landing) and `Bannerpower.png`, `Cyber_Banner.png`, `Smart_Banner.png`, `Grafic_Banner.png` (details) — these 404'd.
- **Replaced** with code-generated vector visuals: a per-line `SolutionGlyph` (inline SVG) in an accent-themed frame (blueprint grid, glow, corner ticks). Zero raster dependency; verified **zero broken-banner references** across all 6 routes and no raw broken `<img>` src (real logos go through `next/image` optimization).

### 11.5 Structured data
- **Landing:** `ItemList` (the 5 lines with URLs) + `BreadcrumbList` (Home › Solutions).
- **Each detail:** `BreadcrumbList` (Home › Solutions › <line>) + `Service` (name/description/provider=Organization/`areaServed: [SY,AE,IQ]`/`availableLanguage: [en,ar]`). Factual only.
- Built in `lib/seo.js` (`breadcrumbSchema`, `solutionServiceSchema`, `solutionsItemListSchema`), serialized with the existing `<`→`<`-escaping `jsonLdString`. Verified `@type`s parse in SSR output.

### 11.6 Remaining domain-blocked / deferred
- All solution canonicals + OG URLs + JSON-LD URLs use the placeholder domain — fixed globally when `NEXT_PUBLIC_SITE_URL` is set (§8 item 1).
- Per-locale (hreflang) metadata still blocked on the deferred `/en` `/ar` routing (§8 item 3); SSR metadata is English.
- Live AR/RTL rendering, horizontal-overflow, reduced-motion, and Lighthouse checks were **not run this session** (no browser-automation MCP available) — code-verified only; browser QA recommended before delivery.

---

## 12. About page (Phase 3D.1)

Redesigned `/about-us` into the premium dark direction as a Server Component. Verified via `npm run build` + a live `curl` pass against `next start` (browser-automation MCP unavailable this session; live AR/RTL, overflow, reduced-motion, and Lighthouse checks still pending).

### 12.1 Page covered
- **`/about-us`** — hero (with credibility stat row), founding story, vision & mission, core pillars, key stats, a "what we cover" disciplines section (reusing `SolutionsGrid`), and the shared contact CTA.

### 12.2 Metadata added (English SSR)
- **`<title>`:** "About — Regional Enterprise Technology Group | Techno Solutions" (via the root title template). Unique `description` (founded Damascus 2012; the five disciplines; regional). `alternates.canonical: "/about-us"`. `openGraph` (type/siteName/url/title/description/locale) + `twitter` (summary_large_image). OG/Twitter image auto-supplied by `app/opengraph-image.js`. Copy is factual (from the existing About content) — no invented claims. Canonical/OG URLs use the placeholder domain until it is set (§8).

### 12.3 Internal links added
- Hero → `/contact` (primary CTA) + `/solutions` (secondary CTA).
- Founding story → `/projects` ("view our projects").
- Disciplines section → all 5 `/solutions/*` (reused `SolutionsGrid` cards).
- Contact CTA (shared `ContactBand`) → `/contact` + WhatsApp + mailto.
- All three required targets (`/solutions`, `/projects`, `/contact`) are covered; verified in SSR HTML.

### 12.4 Broken image fixes
- **Removed** the reference to the missing `about-legacy.png` (it 404'd — confirmed in earlier phases). The "Our Legacy" section is now a typographic founding statement; the hero uses a **code-generated vector emblem** (layered-stack SVG in an accent frame with blueprint grid, glow, corner ticks). Verified **zero broken-image references** on the page (real logos go through `next/image`). The unused `legacy.image`/`imageAlt` locale keys were left in place (no deletion) but are no longer referenced.

### 12.5 Structured data
- **Organization** (reused `organizationSchema()` — factual: name/url/logo/socials/contactPoint/address) + **BreadcrumbList** (Home › About). Serialized with the `<`→`<`-escaping `jsonLdString`. `@type`s verified in SSR output.

### 12.6 Remaining domain-blocked / deferred
- About canonical + OG + JSON-LD URLs use the placeholder domain — fixed globally when `NEXT_PUBLIC_SITE_URL` is set (§8 item 1).
- Per-locale (hreflang) metadata still blocked on the deferred `/en` `/ar` routing (§8 item 3); SSR metadata is English.
- Live AR/RTL, overflow, reduced-motion, and Lighthouse checks not run this session (no browser MCP) — code-verified only.
- `/contact` and `/projects` remain the last two pages without per-route metadata (still `"use client"`).

---

## 13. Contact page (Phase 3D.2)

Redesigned `/contact` into the premium dark direction as a Server Component. Verified via `npm run build` + a live `curl` pass against `next start` (browser-automation MCP unavailable this session; live AR/RTL, overflow, reduced-motion, and Lighthouse checks still pending).

### 13.1 Page covered
- **`/contact`** — hero, direct contact-method cards (email/phone/WhatsApp/maps), regional offices (Syria/UAE/Iraq), a non-submitting inquiry composer, and a "keep exploring" internal-links row.

### 13.2 Metadata added (English SSR)
- **`<title>`:** "Contact — Get in Touch | Techno Solutions" (root title template). Unique `description` (email/phone/WhatsApp; offices in Syria/UAE/Iraq; the disciplines). `alternates.canonical: "/contact"`. `openGraph` + `twitter` (summary_large_image). OG/Twitter image auto-supplied by `app/opengraph-image.js`. Copy is factual (from existing contact data) — no invented claims. Canonical/OG URLs use the placeholder domain until it is set (§8).

### 13.3 Internal links added
- Hero → WhatsApp + email (direct actions).
- Contact methods → email (mailto), phone (tel), WhatsApp, maps.
- Offices → per-office tel/mailto/maps.
- "Keep exploring" → `/solutions`, `/about-us`, `/projects` (all three required internal targets). Verified in SSR HTML.

### 13.4 Broken image status
- **Zero images referenced** on the page — all visuals are inline SVG icons + CSS. No raster, no broken paths. (The legacy `contactSection`/`Questions` components and their assets are untouched on disk but no longer rendered by `/contact`.)

### 13.5 Contact form / action status
- **No backend, no fake submit.** The old no-op `<form>` (which called `preventDefault`) is no longer rendered. The new **inquiry composer** is a non-`<form>` `role="group"` of labelled inputs (name/company/email/message) whose values are reflected into: (a) a `mailto:` link with localized subject + body (via extended `mailtoHref(email, subject, body)`), and (b) a WhatsApp `?text=` link. Both are real deep links that open the user's mail/WhatsApp app; an explicit note states nothing is submitted to a server. All other actions are `mailto:`/`tel:`/`wa.me`/Google-Maps links from `lib/nav.js`.
- **Proposed future backend contract (NOT implemented):** if a real submission endpoint is desired later — `POST /api/contact` accepting `{ name, company, email, message }` (server-validated, spam-protected, returning `{ ok: boolean }`), with the composer upgraded to a progressively-enhanced form that still falls back to mailto/WhatsApp when JS/API is unavailable.

### 13.6 Structured data
- **Organization** (reused `organizationSchema()` — includes the reliable `ContactPoint` with phone/email/`areaServed: [SY,AE,IQ]`/`availableLanguage: [en,ar]`) + **BreadcrumbList** (Home › Contact). Serialized with the `<`→`<`-escaping `jsonLdString`. `@type`s verified in SSR output.
- **LocalBusiness deliberately NOT added:** we lack verified geo-coordinates, per-office opening hours, and a confirmed public street address at each branch. Adding LocalBusiness without those would be fabricated structured data. `ContactPoint` (inside Organization) is the safe, factual choice.

### 13.7 Remaining domain-blocked / deferred
- Contact canonical + OG + JSON-LD URLs use the placeholder domain — fixed globally when `NEXT_PUBLIC_SITE_URL` is set (§8 item 1).
- Per-locale (hreflang) metadata still blocked on the deferred `/en` `/ar` routing (§8 item 3); SSR metadata is English.
- Live AR/RTL, overflow, reduced-motion, mailto/tel/WhatsApp app-handoff, and Lighthouse checks not run this session (no browser MCP) — code-verified only.
- `/projects` is now the last page without per-route metadata (still `"use client"`).

---

## 14. Projects page (Phase 3D.3)

Redesigned `/projects` into the premium dark direction as a Server Component. Verified via `npm run build` + a live `curl` pass against `next start` (browser-automation MCP unavailable this session; live AR/RTL, overflow, reduced-motion, and Lighthouse checks still pending).

### 14.1 Page covered
- **`/projects`** — hero (with reused-stats credibility row), capability categories (the real solution lines), an honest "case studies being curated" panel, and the shared contact CTA.

### 14.2 Metadata added (English SSR)
- **`<title>`:** "Projects — Selected Work | Techno Solutions" (root title template). Unique `description` (five disciplines; curated case-study library being prepared; explore capabilities / request examples). `alternates.canonical: "/projects"`. `openGraph` + `twitter`. OG/Twitter image auto-supplied by `app/opengraph-image.js`. Copy is honest — no invented outcomes. Canonical/OG URLs use the placeholder domain until it is set (§8).

### 14.3 Internal links added
- Hero → `/contact` (request examples) + `/solutions` (explore).
- Capability cards → all 5 `/solutions/*` (reused `SolutionsGrid`).
- Curated panel → `/contact` (request relevant examples) + `/about-us`.
- Contact CTA (shared `ContactBand`) → `/contact` + WhatsApp + mailto.
- All three required targets (`/solutions`, `/about-us`, `/contact`) covered; verified in SSR HTML.

### 14.4 Broken image status
- **Zero images referenced** — all visuals are inline SVG (decorative frames emblem + solution glyphs) + CSS. No raster, no broken paths.

### 14.5 Project / case-study data honesty status
- **No fabricated data.** The page invents no clients, project names, screenshots, logos, testimonials, metrics, dates, or industries-as-completed-work. What it shows is factual/reused only:
  - **Capability categories** = the real solution lines (from `lib/solutions.js` + `solutionsList`), clearly framed as "what we do", each linking to its real `/solutions/*` page — NOT presented as case studies.
  - **Credibility stats** = reused from `aboutUsPage.stats` (already used consistently on Home + About): Projects / Happy Clients / Countries.
  - **"Case studies being curated"** = the existing honest `projectsPage.status.title/description`, plus a "Request relevant examples" CTA to `/contact`.
- No fake submit / no backend behavior anywhere on the page.

### 14.6 Structured data
- **BreadcrumbList** (Home › Projects) only. Serialized with the `<`→`<`-escaping `jsonLdString`; verified in SSR output.
- **Deliberately NOT added:** `CreativeWork`, `Project`, `CaseStudy`, `Review`, `AggregateRating`, or any portfolio/outcome schema — there is no confirmed factual project dataset, so emitting it would be fabricated structured data. (Organization is already covered site-wide on Home/About/Contact; it was not duplicated here to keep the page's schema minimal and truthful.)

### 14.7 Remaining domain-blocked / deferred
- Projects canonical + OG + JSON-LD URLs use the placeholder domain — fixed globally when `NEXT_PUBLIC_SITE_URL` is set (§8 item 1).
- Per-locale (hreflang) metadata still blocked on the deferred `/en` `/ar` routing (§8 item 3); SSR metadata is English.
- Live AR/RTL, overflow, reduced-motion, and Lighthouse checks not run this session (no browser MCP) — code-verified only.
- When a real case-study dataset exists, add genuine project cards + factual `CreativeWork`/`ItemList` schema (a future content phase).
