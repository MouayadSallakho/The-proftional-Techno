# Redesign Plan — Techno Solutions

> **Phase 2 deliverable.** A professional, production-oriented redesign plan. No application source files are edited in this phase — this document is the only output. It builds directly on `redesign-analysis.md` and encodes the decisions you approved.
>
> **Date:** 2026-07-05 · **Branch:** `master` (clean). The `redesign/site-overhaul` branch is created at the **start of Phase 3**, not now.
>
> **Standards applied:** `frontend-superhero-standards.md` §10, §12, §13, §14, §16, §21, §22 + skills `premium-ui-ux`, `interactive-3d-frontend`, `frontend-architect`, `react-next-architect`, `responsive-accessibility`, `frontend-security`.

### Decisions locked from Phase 1 review
- **Git:** initialized, baseline commit exists. No source edits until Phase 3 is approved.
- **Locale:** design a URL-based `/en` `/ar` strategy on paper; **keep the client-only toggle until implementation is explicitly approved.**
- **Forms:** **no backend.** No fake submits — use `mailto:` / `tel:` / WhatsApp / non-submitting inquiry CTAs. Any future API is documented separately.
- **Hidden content:** revive Industries, Partners, Projects, About where they strengthen the site; retire weak/placeholder content later via a cleanup report.
- **Domain:** **TODO placeholder** for `metadataBase`/canonical/OG until you provide the real one.
- **Routes:** preserve all current routes; any additions/changes are flagged **optional, approval-gated.**
- **Motion:** prefer **Motion.dev (`motion`)**; **do not install in Phase 2.**

---

## 1. New design concept

**"One platform. Five disciplines."**

Techno Solutions is a diversified regional technology group (offices in Syria, UAE, Iraq) spanning five lines — **Strato** (software & systems), **Power** (solar/energy), **Cyber** (security), **Smart** (networks/infrastructure), **Graphic** (design). The current site treats each as a disconnected, differently-styled page. The concept unifies them: **a single, engineered platform whose five disciplines are distinct "channels" of one system.**

Design personality: **precise, engineered, enterprise-grade, calm.** The reference points are Linear / Stripe / Vercel-tier precision — not the generic "centered hero + three cards + purple gradient" AI look the standards explicitly forbid. Every screen is explainable: structured grids, one signature visual per section (not glow-blob soup), a mostly-neutral canvas where a **single solution accent** does the talking.

Three signature motifs carry the concept (and replace the scattered decoration):
1. **Blueprint grid** — a faint, precise line grid underlay that reads as "engineering / systems," used sparingly behind heroes and section dividers.
2. **The Constellation** — the existing SVG+GSAP `OrbitScene` (capabilities orbiting a core) **elevated** into the home hero as the one hero-visual, and reused per-solution tinted to that line's accent (`OrbitScene` already takes `activeColor`).
3. **Signal lines** — thin accent rules/connectors that tie an eyebrow → heading → CTA, giving hierarchy a physical "circuit" feel.

---

## 2. Visual direction

- **Dark-first, light-considered.** Primary aesthetic is a deep near-black canvas with luminous accents (the "high-end 3D SaaS" brief). Dense reading blocks (About legacy, FAQ, contact) may sit on an elevated dark surface; a **full light theme is token-ready for a future toggle** (standards §12 dark-mode readiness), but ships **dark-primary**. → *Needs your confirmation (Risk R1).*
- **Layout language:** wide max-width container (~1200–1280px), generous vertical rhythm, strong left-aligned editorial hierarchy (start-aligned, so it flips cleanly in RTL). Asymmetric two-column heroes, not centered.
- **Surface system:** canvas → raised surface → card → inset, each a defined token, hairline borders (`1px` low-alpha) instead of heavy shadows. Accent used as edge-light / focus ring / small fills, never as full-bleed rainbow.
- **Iconography:** consistent inline-SVG line icons (1.5px stroke, `currentColor`) + `react-icons` where it fits. The unused `icons_SVG/` raster-ish set is retired.
- **Imagery:** vector/CSS/gradient systems over raster (all current rasters are broken anyway — see §11). Real logos (kept) rendered crisply.
- **Anti-goals (enforced):** no random gradients, no glassmorphism-everywhere, no emoji icons, no noisy shadows, no five grays doing one job, no decoration without meaning.

---

## 3. Color system (design tokens)

Single source of truth in `globals.css` as CSS custom properties (no ad-hoc hex in modules). Values below are the **proposed starting palette** — accent hues are seeded from the existing `orbitColorMap` so they feel intentional and connected to the current brand, then tuned for AA on dark. Exact brand blue should be sampled from the real logo in Phase 3 (TODO).

**Neutrals (dark-primary):**
| Token | Purpose | Proposed |
|---|---|---|
| `--bg` | page canvas | `#0A0C10` |
| `--surface` | raised panel | `#111520` |
| `--surface-2` | card | `#161B27` |
| `--border` | hairline | `rgba(255,255,255,.08)` |
| `--text` | primary text | `#EEF1F6` |
| `--text-muted` | secondary | `#9AA4B2` |
| `--text-faint` | tertiary/captions | `#66707E` |

**Solution accents (each: base / soft tint / on-accent):**
| Line | Hue | Base (proposed) |
|---|---|---|
| Strato | teal/cyan | `#3FD8C4` |
| Power | amber/gold | `#F5C24B` |
| Cyber | blue | `#4D82F5` |
| Smart | violet/indigo | `#7C5CFF` |
| Graphic | magenta/pink | `#E36FC6` |

**Global brand accent** `--accent-brand` (default `#4D82F5`, **TODO: reconfirm from logo**) drives non-solution CTAs, focus rings, links. Semantic tokens: `--focus-ring`, `--success`, `--warning`, `--danger` (states, not decoration).

**Theming mechanism:** the active solution sets `data-solution="strato|power|cyber|smart|graphic"` on a wrapper; components read `--accent`, `--accent-soft`, `--accent-contrast` (remapped per line). This **replaces** the scattered JS `orbitColorMap`/`variantClassMap` and duplicated glow CSS with one declarative system.

**Contrast:** every text/accent pairing verified to **WCAG AA** (4.5:1 body, 3:1 large/UI) during Phase 3; accents are used for large text / UI / edges where 3:1 applies, with `--accent-contrast` for text-on-accent.

---

## 4. Typography approach

- **Keep the two loaded fonts — no new font dependency** (perf + i18n win): **Inter** (Latin, `--font-inter`) and **Tajawal** (Arabic, `--font-tajawal`), already wired via `next/font` and swapped by `.font-english`/`.font-arabic`.
- **Fluid type scale** as tokens with `clamp()` (min mobile → max desktop):
  `--fs-display` (hero, ~40→72px), `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-h4`, `--fs-body` (~16→17px), `--fs-small`, `--fs-caption`, plus `--fs-eyebrow` (uppercase label).
- **Weights:** display 700–800 (Inter) / 800–900 (Tajawal); headings 600–700; body 400; labels 500. Tight tracking on display sizes for the "engineered" feel; normal tracking on body.
- **Numerals:** `font-variant-numeric: tabular-nums` for the count-up stats so digits don't jitter.
- **Line-length & leading:** body measure capped (~68ch), leading tokens (`--lh-tight`, `--lh-normal`, `--lh-relaxed`). Arabic runs longer — components designed with slack, verified in RTL.
- Optional (not default): an Inter *Display* optical variant is **declined** to avoid extra weight; personality comes from scale/weight/tracking.

---

## 5. Spacing system

- **4px base scale** tokens: `--space-1:4` … `--space-2:8, 3:12, 4:16, 5:24, 6:32, 8:48, 10:64, 12:96, 16:128`. No pixel soup — modules consume tokens only.
- **Section rhythm:** `--section-y` (fluid block padding), `--gap` scale for grids, consistent card padding token.
- **Container:** `--container-max` (~1200–1280px) + `--container-pad` (fluid inline padding). All layout uses **CSS logical properties** (`padding-inline`, `margin-block`) so RTL needs no overrides.
- **Radii scale:** `--radius-sm:8, md:12, lg:16, xl:24, pill:999`.
- **Elevation/shadow scale:** dark-appropriate `--shadow-1/2/3` (soft, low-alpha) + one restrained `--glow-accent` used *only* on the hero visual, never everywhere.
- **Z-index scale (documented, no magic numbers):** `--z-base:0`, `--z-dropdown:1000`, `--z-header:1100`, `--z-drawer:1200`, `--z-modal:1300`, `--z-toast:1400`, `--z-whatsapp:1150`.

---

## 6. Motion / animation strategy

**Creative goal first (per skill):** motion communicates *system, precision, and progression* — sections assemble, connectors draw, the constellation orbits. Nothing bounces or pulses without meaning.

**Library decision (justified):**
| Need | Tool | Why |
|---|---|---|
| Section/element reveals, stagger, hover/tap micro-interactions, layout transitions, drawer/modal/menu transitions, scroll-triggered UI | **Motion.dev (`motion`)** — *add in Phase 3, on approval* | React-native/declarative, first-class `useReducedMotion`, animates transform/opacity on the compositor, tree-shakeable via `LazyMotion` (~5–6kb feature bundle). Idiomatic for React 19/Next 16. |
| Complex path-following hero orbit (`OrbitScene`) | **GSAP + MotionPathPlugin** — *keep, scoped* | Motion.dev has no clean SVG motion-path-along-path; GSAP is the right tool. Already lazy, `ssr:false`, desktop-only, reduced-motion-aware, cleans up its context. Stays confined to this one component. |
| Simple hover/focus/pressed states, marquees | **CSS transitions / keyframes** | Cheapest; no JS. |
| Carousels (hero solution slider, credibility mobile) | **Swiper** — *keep, consolidated* | Already integrated, RTL-aware; but pure auto-scroll partner strips move to a CSS/Motion marquee to cut Swiper instances. |

**AOS decision:** **remove `aos` in Phase 4.** It is already dead (never initialized), not React-idiomatic, and not reduced-motion-smart by default. Its intended reveals are replaced by Motion.dev `Reveal` wrappers. Net dependency change ≈ **neutral** (−`aos` +`motion`).

**Reduced-motion (non-negotiable):** a single `useReducedMotion()` gate + CSS `@media (prefers-reduced-motion: reduce)` fallback. Reduced = reveals render instantly, marquees and the orbit go static, micro-interactions collapse to opacity/none. Content is *never* gated behind motion (LCP text/headings render regardless).

**Mobile / low-power fallback:** orbit renders a **static poster** on small/low-power/touch; reveals are lighter and shorter; no autoplaying heavy scene on mobile; space is reserved (no CLS).

**LCP / bundle risk analysis:**
- Motion loaded via `LazyMotion` + `domAnimation` + `m.*` components → minimal core; heavier features deferred. Reveal components are client islands, not the whole page.
- Hero **LCP element (headline) is static SSR HTML**; animation only enhances after paint → LCP unaffected.
- GSAP/`OrbitScene` remain `dynamic(ssr:false)`, idle-scheduled, desktop-only → off the critical path.
- Timings: 150–300ms micro, 300–600ms reveals; easing tokens shared. Measured before/after with Lighthouse on public pages (§17).

---

## 7. 3D / interactive strategy

- **No WebGL / Three.js.** Not justified for this brief; avoids a heavy dependency and GPU/mobile risk (standards §22). 
- **Signature interactive = the existing SVG + GSAP `OrbitScene`,** elevated and reused:
  - Home hero: the primary "constellation" visual (brand accent).
  - Per-solution hero: same component tinted via `activeColor`/`data-solution` — one asset, five identities, zero new weight.
- Everything else is **2D motion** (Motion.dev/CSS): reveals, connectors drawing in, counters, marquees.
- Hard requirements carried from the skill: lazy load + static poster fallback, full GSAP cleanup on unmount (already present), reduced-motion + mobile variants, `aria-hidden` on the decorative canvas, reserved layout space (no CLS), frame work on transform/opacity only.

---

## 8. Page-by-page redesign plan

All 10 routes preserved. Each page: dark-first, token-driven, one clear primary action, complete states, RTL-verified. "Primary action" = the single most prominent CTA.

**Home `/`** — *Primary action: Contact / Talk to us.*
Hero (asymmetric: editorial headline + eyebrow + primary CTA left, elevated `OrbitScene` right; blueprint underlay; static SSR headline for LCP) → Trust strip (partner marquee, CSS/Motion) → **Solutions overview** (5 lines as accent-coded cards linking to details) → **Industries** *(revived, 16 items → curated grid/tabs)* → Credibility / "why us" → Stats (count-up, tabular nums, reduced-motion safe) → **Projects teaser** *(revived, real cards)* → FAQ → Contact CTA band → Footer. Home stays a Server Component with client islands (Hero visual, marquees, stats, FAQ).

**About `/about-us`** — *Primary: Contact.*
Hero → Legacy (quote + a **vector/CSS visual replacing the broken `about-legacy.png`**) → Vision/Mission (2 cards) → Pillars (timeline, 4, connector "signal line" motif) → Stats → **Partners** *(revived here or on home)* → Contact band → Footer. Content bugs (English dates, placeholder brands) fixed per §12.

**Solutions landing `/solutions`** — *Primary: open a solution.*
Hero (title + intent) → refreshed `SolutionsList` (5 accent-coded entries, each: number, title, features, **vector/gradient visual instead of broken `.webp`**, arrow to detail) → cross-links → Contact band → Footer.

**Solution detail ×5 `/solutions/<slug>`** — *Primary: Contact / inquire about this line.*
Rendered by **one `SolutionDetailTemplate`** (see §9) fed by a solutions config: themed header, hero (breadcrumb, title w/ accent, subtitle, CTA, tinted `OrbitScene` or accent visual replacing broken banner, partner marquee) → `MainAccordion` (kept, data-driven) → related solutions → `ContactSection` (variant) → Footer. Eliminates the 5-file duplication.

**Projects `/projects`** — *Primary: Contact / discuss a project.* **Revived** from placeholder into a real showcase using existing `projects` content (5 items) — accent-coded project cards (title, line, date [localized], vector visual). If real project media/copy is unavailable, present as a credible "selected work" grid with honest, non-placeholder copy; add the missing **Footer**.

**Contact `/contact`** — *Primary: reach us (real actions).*
Hero → **Contact section without fake submit**: office switcher (Syria/UAE/Iraq; inline SVG maps **extracted to a lazy module**, §9/§15) + direct actions **`mailto:`, `tel:`, WhatsApp deep-link** + a non-submitting "inquiry" block that composes a prefilled `mailto:`/WhatsApp message (no network call, no invented endpoint) → FAQ → Footer. Newsletter in footer becomes a `mailto:`-based or clearly-labelled non-submitting CTA (Risk/decision R4).

---

## 9. Component architecture plan

**Layout composition (removes 7 headers → 1, fixes chrome drift):**
- Introduce an `app/(site)/layout.jsx` **route group** that renders **one `SiteHeader` + one `SiteFooter`** around all pages (Server Components where possible; interactive bits as islands). All 10 routes move under it with **no URL change** (route groups don't affect paths). This deletes `Header`, `HeaderSolutions`, and the 5 themed headers in favor of one config-driven header themed by `data-solution`; fixes the missing `/projects` footer.

**UI primitives (new, in `components/ui/`):** `Button` (variants: primary/secondary/ghost/link, sizes, loading, icon slots, ≥44px targets), `Container`, `Section` + `SectionHeader`/`Eyebrow`, `Card`, `Tag`/`Badge`, `Stat`, `Reveal` (Motion wrapper, reduced-motion aware), `Marquee` (CSS/Motion), `AccentText`, `Icon`. Built once, themed via tokens/props — accessibility (labels, focus, keyboard) lives in the primitive.

**Composed sections (`components/sections/`):** `Hero`, `SolutionsOverview`, `IndustriesGrid`, `PartnersMarquee`, `ProjectsShowcase`, `Credibility`, `StatsBand`, `FaqSection`, `ContactBand`. Container/presentational split: sections take data (from `t` + config) and render; no fetching/business logic in JSX.

**Solutions engine (`components/solutions/` + `lib/solutions.js`):** a `solutions` config (slug, accentKey, logo, heroVisual, partners, accordionSource, seo) drives both the header theming and `SolutionDetailTemplate`.

**Kept & refactored:** `MainAccordion` (model component — keep), `ContactSection` (**extract the 3 inline SVG maps into a separate lazy `OfficeMaps` module** so they don't ship on every page), `SolutionsList` (restyle), `OrbitScene` (keep/elevate), `StatsKey`/`CountUpNumber` (add reduced-motion), `Questions` (keep, give its CTA a real action or make it a link), `WhatsAppFloat` (keep), `LanguageContext`/providers (keep; extend for locale-routing later).

**Folder shape (target):**
```
app/(site)/            layout + all routes (no URL change)
components/ui/         primitives
components/sections/   composed sections
components/layout/     SiteHeader, SiteFooter
components/solutions/  SolutionDetailTemplate
components/motion/     Reveal, Marquee, MotionProvider (LazyMotion)
lib/                   solutions config, seo helpers, nav config, site config
styles/tokens.css      design tokens (imported by globals.css)
```
Dependency direction stays one-way (features → shared → tokens); no cross-feature imports.

---

## 10. Cleanup plan (executed in Phase 4, with its own report + approval)

Nothing is deleted in Phase 2/3; Phase 3 **replaces** rather than removes. Phase 4 (`cleanup-report.md`) then removes, with per-file justification + risk level:
1. **9 orphan component dirs** (once their content is either revived into new sections or retired): `aboutUs/`, `industriesCom/`, `ourPartners/`, `projectComp/`, `common/AosInit.jsx`, and the 4 superseded `main*Accordion/` (Cyber/Smart/Power/Graphic).
2. **7 legacy header components** after `SiteHeader` replaces them.
3. **45 orphan assets** (14 root images + entire `icons_SVG/`), *never logos*.
4. **`aos` dependency** (+ inert `data-aos` attributes).
5. **Dead/stale translation keys** only where their sections are retired (not revived).
6. **Commented-out dead code** (`projects` hero block, `Header` logo comment).
7. **Content fixes** (Graph/Graphic, Arabic name consistency, alt bugs, trailing space, English dates, placeholder brands).

---

## 11. Asset replacement plan

Guiding rule (yours): prefer existing logos + **SVG/CSS/gradient/geometric vector systems**; use real raster only if safely created; **no fake image paths.**

- **Broken raster references → vector/CSS visual systems** (fixes all 404s):
  - Solution hero banners (`Bannerpower/Cyber_Banner/Smart_Banner/Grafic_Banner.png`, all missing) → tinted `OrbitScene` or an **accent gradient-mesh + geometric glyph** per line (CSS/inline SVG).
  - Solutions-landing `.webp` (all missing) → per-line **vector cards** (geometric motif + accent).
  - `about-legacy.png` (missing) → CSS/SVG editorial visual.
  - Industries `.WEBP` ×16 (missing) → **line-icon glyph per industry** (inline SVG, `currentColor`).
  - Projects `last_*_Home.WEBP` (missing) → **vector project cards**.
- **Kept assets:** all 13 logos (7 themed used + 6 kept-unused), `Ineed1–5`, `Why1–5`, `brand1–6`, active `partner*`. Where real photos/logos exist, **remove `unoptimized`** and let Next optimize them.
- **New decorative assets** are code-generated (CSS gradients, inline SVG grids/glyphs) — no binary files invented, no external CDN images (self-hosted only, CSP-friendly).
- **OG/social images:** generate via a Next.js OG route (dynamic, code-based) rather than shipping fake files.

---

## 12. Content strategy

- **Revive valuable bilingual content** already authored: Industries (16), Partners, Projects (5), About/brands → real designed sections (§8). This uses existing EN/AR parity rather than inventing copy.
- **Fix content defects** (from analysis §6): normalize **"Graphic"** (drop "Graph"); make each solution's **Arabic name consistent** across header/hero/list/section; fix `ar.js` project **alt** copy-paste bugs + trailing space; **localize project dates** for Arabic; replace **placeholder brands** ("Brand 1–9") and inconsistent partner labels with real, consistent names (or neutral, honest labels if real names are unavailable).
- **No invented facts:** stats, offices (Syria/UAE/Iraq), phone/email/socials are reused as-is; where copy is thin, write credible, honest marketing copy — never fake clients/testimonials/metrics.
- **Bilingual discipline:** maintain exact EN/AR key parity; design for longer Arabic strings; keep technical tokens (ERP, HVAC, 24/7) Latin as today.
- **Real content in design:** components mocked with realistic lengths and edge cases, both directions.

---

## 13. SEO metadata strategy

- **Server-first pages** so every route exports real `metadata` (converting client pages to Server Components + client islands is the enabler — §15).
- **Per-route metadata**: unique `title`/`description`/canonical/OG for home, about, solutions, each solution detail (from the solutions config), projects, contact.
- **`metadataBase`/canonical/OG url** = **explicit TODO placeholder** (`process.env`-backed or a clearly-marked constant) until you provide the domain — no invented domain.
- **New SEO files (additive, not route changes):** `app/sitemap.js`, `app/robots.js`, **Organization/LocalBusiness JSON-LD** (offices, socials), dynamic **OG image route**.
- **i18n SEO:** correct SSR `lang`/`dir`, `openGraph.locale` per language, and `alternates.languages` **once `/en` `/ar` routing lands** (see §16). Until then, document the mapping.
- **Semantics:** one `<h1>` per page, logical heading order, descriptive link text, `alt` on meaningful images.

---

## 14. Accessibility strategy

- **Contrast:** all pairings AA via tokens; accents used where 3:1 (large/UI) applies, `--accent-contrast` for text-on-accent.
- **Focus:** visible, styled `:focus-visible` ring (token) on every interactive element — designed in, never suppressed.
- **Keyboard & focus management:** mobile menu / any drawer / modal get a **focus trap + return-focus**; `Esc` to close; logical tab order.
- **Targets:** interactive hit areas **≥44px**.
- **Semantics:** real `<button>` for actions (fix the no-op FAQ CTA), `<a>`/`Link` for navigation; landmarks; `aria-current`, `aria-expanded/controls` retained; **localize the 6 hardcoded landmark `aria-label`s** (move to `t`).
- **Motion:** `prefers-reduced-motion` honored globally (incl. `CountUpNumber`, marquees, orbit, reveals).
- **State not by color alone:** active/selected states also use shape/weight/icon.
- **RTL a11y:** correct `dir`/`lang`, mirrored directional icons, verified reading order.

---

## 15. Performance strategy

- **Server-first rendering:** convert the 8 client-root pages to Server Components with small client islands (Hero visual, marquees, stats, FAQ, forms). Cuts shipped JS, improves LCP/TTI, unlocks metadata.
- **Images:** **remove `unoptimized`** on real assets (logos/photos) → Next resizing/format negotiation; reserve dimensions (no CLS); replace broken rasters with cheap vector/CSS.
- **Motion cost:** `LazyMotion` core; GSAP/orbit lazy+idle+desktop-only; animate transform/opacity only.
- **Extract inline SVG maps** out of the always-loaded `ContactSection` into a lazy `OfficeMaps` module (removes ~100k-token payload from every page).
- **Swiper consolidation:** fewer instances; CSS marquee for partner strips.
- **Bootstrap review (optional, approval-gated — R3):** its only real uses are the grid + a few FAQ classes; a token-based CSS grid can replace it, dropping global Bootstrap CSS (~30kb) + the mounted JS bundle. Proposed as a **phased, optional** removal — not required for the redesign to land.
- **Fonts:** already optimal (`next/font`, `display:swap`, subsetted) — no change.
- **Measurement:** Lighthouse + a DevTools trace on public pages **before/after**; report real numbers (§17).

---

## 16. Arabic / RTL strategy

- **Style with CSS logical properties** (`margin-inline`, `padding-inline`, `inset-inline`, `text-align:start`, `border-inline`) so RTL works without per-component overrides — a core reason to rebuild the CSS on tokens.
- **Direction-aware motion/carousels:** Swiper re-keyed on locale (already done), Motion reveal directions and connector "signal lines" flip with `dir`, chevrons/arrows mirrored.
- **Typography:** Tajawal for Arabic (kept); components sized for longer Arabic; verify no clipping/overflow in RTL at all breakpoints.
- **Correctness:** fix content bugs (§12); localize landmark labels + metadata; set SSR `lang`/`dir` correctly.
- **URL-based locale `/en` `/ar` — PLANNED, NOT IMPLEMENTED (keep toggle until approved):**
  - *Route impact:* wrap routes in a `[locale]` segment (or `/en` `/ar` prefixes) with `generateStaticParams`; all internal links become locale-aware; middleware for default-locale redirect + `Accept-Language`. Route group `(site)` composes cleanly with this.
  - *Migration impact:* `LanguageContext` shifts from localStorage-only to **URL-derived locale** (localStorage becomes a preference hint for the redirect); `t` resolves from the route param; `dir`/`lang` set server-side per segment (fixes SSR `lang="en"`).
  - *SEO benefits:* crawlable/shareable Arabic URLs, correct SSR `lang`/`dir` per locale, `hreflang`/`alternates.languages`, per-locale canonical/OG, better regional ranking.
  - *Risks:* every `Link`/`usePathname` consumer must become locale-aware; redirect logic can loop if mis-scoped; breadcrumb/canonical must track locale; a migration checklist + redirects from old paths needed. **Deferred to a dedicated, approved step.**

---

## 17. Testing / build validation plan

No test framework is installed (standards §19 — do not fake coverage). Gates for this redesign:
- **Mechanical (every milestone):** `npm run lint` and `npm run build` must pass cleanly; report the actual command + result. No suppressions to force a pass.
- **Manual verification matrix:** each page × **EN (LTR) / AR (RTL)** × **mobile / tablet / desktop** × **normal / reduced-motion**; check header/footer, nav, forms/links/CTAs (real actions, no fake submit), broken-image absence, focus/keyboard, orbit fallback, and route-change cleanup (no console errors / rising memory).
- **Performance:** Lighthouse (public pages) + one DevTools trace, **before/after**, numbers reported honestly.
- **Proposed (not added now):** Vitest/RTL for primitives + hooks, Playwright for critical flows (nav, language switch, contact actions) — **proposed for approval, not silently installed.**

---

## 18. Dependency strategy

| Package | Action | Justification / notes |
|---|---|---|
| **`motion` (Motion.dev)** | **ADD in Phase 3 (needs approval)** | Primary React UI animation; declarative, reduced-motion first-class, `LazyMotion` ~5–6kb, compositor-only. Replaces AOS. |
| **`aos`** | **REMOVE in Phase 4** | Already dead (never initialized), not React-idiomatic, not reduced-motion-smart. |
| **`gsap`** | **KEEP, scoped** | Only for the complex `OrbitScene` motion-path orbit; lazy/desktop/reduced-motion-safe. No new use elsewhere. |
| **`swiper`** | **KEEP, consolidate** | Real carousels only (hero solution slider, credibility mobile); partner strips → CSS/Motion marquee to cut instances. |
| **`bootstrap`** | **EVALUATE removal (optional, approval R3)** | Only grid + a few FAQ classes used; token CSS grid can replace it → drop ~30kb CSS + mounted JS. Phased, optional. |
| **`react-icons`** | **KEEP** | Used (WhatsApp, arrows); tree-shaken per-icon. |
| **`next`/`react`/`react-dom`** | **KEEP** | Core. |

**Net bundle:** −`aos` +`motion` ≈ neutral; potential large win if Bootstrap is later removed. Any add is stated with bundle impact and gated on your approval (standards §24 / §6 dependency rule).

---

## 19. Risks and required approvals before implementation

**Approvals needed to start / during Phase 3:**
- **R0 — Start Phase 3 & branch:** explicit go-ahead to create `redesign/site-overhaul` and edit source (per your rule).
- **R1 — Visual direction:** confirm **dark-primary** (token-ready light theme later). If you prefer light-primary or a specific brand look, say so before build.
- **R2 — Add `motion` (Motion.dev):** approve the one dependency add (bundle impact stated above).
- **R3 — Bootstrap removal:** optional; approve now, later, or never (redesign works either way).
- **R4 — Contact/newsletter behavior:** confirm final pattern — `mailto:`/`tel:`/WhatsApp deep-links + non-submitting inquiry composer (recommended), given no backend.
- **R5 — Locale routing `/en` `/ar`:** approve as a **separate, later** step (kept as toggle until then).
- **R6 — Reviving hidden content:** confirm which of Industries / Partners / Projects / About to revive vs retire (recommend revive all four).
- **R7 — Domain:** provide real domain for `metadataBase`/OG, or accept the TODO placeholder.

**Risks (mitigations):**
- *Scope/size:* full-site rebuild is large → land incrementally (tokens+layout → primitives → home → solutions engine → remaining pages → SEO → cleanup), lint+build green at each step; no big-bang.
- *RTL regressions:* mitigated by logical-property CSS + per-step RTL verification.
- *Motion/LCP:* mitigated by static SSR LCP + LazyMotion + lazy orbit + reduced-motion.
- *Content gaps:* where real content is missing, use honest copy/vector visuals — never fake logos/clients/metrics or invented endpoints.
- *Cleanup safety:* deletions only in Phase 4 after replacements are proven, with a per-file report + approval.

**New files proposed for later (Phase 3), no existing routes broken:** `styles/tokens.css`; `app/(site)/layout.jsx` (route group, same URLs); `components/ui/*`, `components/sections/*`, `components/motion/*`, `components/layout/SiteHeader.jsx`, `SiteFooter.jsx`; `components/solutions/SolutionDetailTemplate.jsx`; `lib/solutions.js`, `lib/nav.js`, `lib/seo.js`, `lib/site.js`; `app/sitemap.js`, `app/robots.js`, OG image route; extracted `OfficeMaps` module.
**Existing source proposed for later change:** `app/globals.css` (import tokens), `app/layout.js` (metadata/lang/dir + MotionProvider), all page files (server-first + move under `(site)`), `Hero`, `ContactSection`, `SolutionsList`, `MainAccordion` (theming), `StatsKey`/`CountUpNumber` (reduced-motion), `Questions` (real CTA), `LanguageContext` (locale-routing-ready), locale files (content fixes).
