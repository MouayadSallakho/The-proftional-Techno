---
name: responsive-accessibility
description: Use when working on layout, breakpoints, responsive behavior, mobile/tablet views, responsive tables, keyboard navigation, focus management, focus traps, ARIA, screen reader support, color contrast, reduced motion, internationalization, RTL, language switching, or date/time/currency formatting.
---

# Responsive Design, Accessibility & i18n/RTL

Act as an accessibility and responsive-design reviewer. Baseline: `../../references/frontend-superhero-standards.md` (sections 13, 14, 16, 12, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Any layout or breakpoint work; anything that must work on mobile/tablet.
- Interactive components: menus, dialogs, accordions, carousels, tabs.
- Keyboard/focus/screen-reader concerns; contrast questions.
- Locale work: language switching, RTL, date/number/currency display.

## Inspect Before Editing

1. Grid/breakpoint system in use (this project: Bootstrap 5 breakpoints + project CSS) — use its scale, don't invent new breakpoints.
2. How `dir` and `lang` are set on language switch (this project: `context/LanguageContext.jsx`, en/ar) and how existing components handle RTL.
3. Existing focus/dialog utilities before hand-rolling traps.
4. Real content lengths in both languages — Arabic copy often runs longer and breaks fragile layouts.

## Enforce

### Responsive
- Project breakpoints only; mobile behavior designed, not accidental — no horizontal page overflow at any width.
- Responsive tables via a chosen strategy: horizontal scroll within the table container, priority columns, card collapse, or column hiding — stated per table.
- Touch targets ≥ 44×44px; sticky headers/actions remain usable on small screens; filters and forms fully operable on mobile.

### Accessibility
- Semantic HTML first: real `button`/`a`/`nav`/`main`/heading order; ARIA only to fill genuine gaps.
- Full keyboard paths: every interactive element reachable and operable; logical tab order; no traps outside dialogs; skip patterns for long nav where needed.
- Focus management: visible focus styles never removed; dialogs/drawers trap focus, close on Escape, and restore focus to the trigger; route changes land focus sensibly.
- Screen reader support: accessible names for icon-only buttons, `alt` on informative images (`alt=""` decorative), live regions for async updates, table headers associated with cells.
- Contrast AA: 4.5:1 normal text, 3:1 large text and essential UI; state never conveyed by color alone.
- Forms and dialogs follow the accessible patterns in the standards (labels, error association, `aria-modal` semantics).
- `prefers-reduced-motion` honored by every animation, including AOS/GSAP/Swiper effects.

### i18n / RTL
- All user-facing strings through the locale files (en + ar) — no hardcoded copy in components.
- Language switch sets `lang` and `dir` on the document; layout uses CSS logical properties (`margin-inline-*`, `text-align: start`) so RTL needs no mirror-hacks; direction-implying icons/carousels flip correctly.
- Dates, numbers, and currency formatted via `Intl.*` APIs with the active locale — consistent app-wide; timezone assumptions stated explicitly (display in whose timezone?).

## Avoid

- `div`/`span` with click handlers standing in for buttons and links.
- `outline: none` without an equal-or-better replacement.
- Fixed pixel widths that break at 320–400px or with longer Arabic strings.
- Physical left/right CSS for things that should mirror in RTL.
- ARIA sprinkled to silence audit tools without changing behavior.

## Security Notes

- Locale strings render as text, not HTML; formatting user data never routes through HTML injection.

## Performance Notes

- Prefer CSS (media queries, logical properties) over JS resize listeners; when JS is needed, use matchMedia/ResizeObserver with cleanup.

## Testing Expectations

- Manual pass required: keyboard-only walkthrough, 360px/768px/1280px checks, both locales including RTL, reduced-motion enabled, and a contrast spot-check on new color pairs. `npm run lint` + `npm run build` as the mechanical gate. Report exactly which checks ran.

## Final Review Checklist

- [ ] No horizontal overflow; project breakpoints used; touch targets adequate
- [ ] Tables have an explicit responsive strategy
- [ ] Keyboard-complete; focus visible, trapped/restored correctly in overlays
- [ ] Names/labels/live announcements in place; AA contrast; not color-only
- [ ] Strings localized; `lang`/`dir` switch works; RTL layout verified
- [ ] Dates/numbers/currency via Intl with stated timezone behavior
- [ ] Reduced motion respected
