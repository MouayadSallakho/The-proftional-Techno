# Frontend Implementation Playbook

Use this workflow for safe website changes. It is intentionally strict because the project is public-facing and future edits must preserve quality.

## 1. Intake

Clarify the task only when the missing information blocks correctness. Otherwise proceed with the safest reasonable assumptions and state them.

Capture:

- Goal: what user-visible behavior/design changes.
- Scope: pages, components, routes, assets, locales.
- Contracts: API/backend/schema/env/domain if needed.
- Risks: security, performance, accessibility, SEO, RTL, build.
- Approval needs: dependencies, rewrites, architecture shifts, TypeScript migration, route/auth changes.

## 2. Inspect First

Before editing, inspect the actual files involved. Minimum inspection for this website:

- `package.json` and config when framework/build/dependency assumptions matter.
- Page/component files being changed.
- CSS Module/global CSS files being changed.
- Locale files when user-facing copy changes.
- Existing utilities/components before creating new ones.
- References under `.claude/references/` when redesign/SEO/status matters.

## 3. Design the Smallest Good Change

A senior-quality change is not the biggest change. Prefer:

- Reusing existing patterns.
- Moving duplicated logic into focused helpers/components only when duplication is real.
- Keeping component responsibilities clear.
- Adding design tokens before broad visual refactors when repeated values are spreading.
- Preserving current behavior unless the task asks otherwise.
- Avoiding unrelated cleanup in the same diff unless it blocks the task.

## 4. Code Quality Bar

Every implementation should satisfy:

- No invented API behavior.
- No security regressions.
- No inaccessible controls.
- No new horizontal overflow.
- No hardcoded locale copy when the project uses dictionaries.
- No motion without cleanup and reduced-motion behavior.
- No overfetching/request waterfalls where obvious.
- No dependency addition without approval-level justification.
- No silent failure states.

## 5. Website Redesign Flow

When working on the Techno Solutions redesign:

1. Read `redesign-analysis.md` for current inventory and risks.
2. Read `redesign-plan.md` for the approved design direction.
3. Preserve real assets and bilingual content.
4. Build reusable section primitives instead of copy/pasting five near-identical pages.
5. Use CSS variables/design tokens for colors, spacing, radius, shadows, and z-index.
6. Keep public pages SEO-ready and server-rendered where possible.
7. Verify EN and AR, including RTL direction and longer Arabic copy.

## 6. SEO Flow

For public pages:

- Prefer Server Components for page-level metadata.
- Use Next metadata APIs instead of hand-written duplicate tags.
- Do not invent the production domain; use configured site URL or report the blocker.
- Use structured data only when facts are verified.
- Keep one logical `h1` per page and semantic heading order.
- Use descriptive internal links and correct image alt text.
- Validate sitemap/robots output after changes.

## 7. Accessibility Flow

For changed UI, check:

- Semantic element choice.
- Keyboard path and visible focus.
- Accessible names for icon-only controls.
- Dialog/drawer focus trap and focus restore.
- Error messages tied to fields.
- Screen-reader announcements for async state when needed.
- Contrast and non-color cues.
- Reduced-motion behavior.

## 8. Performance Flow

For changed UI, check:

- Server/client component boundary in Next.js.
- Bundle impact of client components and dependencies.
- Image dimensions, formats, priority/lazy choice, and LCP candidate.
- Dynamic import for heavy sections.
- Cleanup for timers, listeners, observers, GSAP timelines, Swiper instances, and animation frames.
- Request cancellation/debounce for search/filter/network-driven UI.

## 9. Verification Ladder

Run what exists and report exact results:

1. `npm run lint`.
2. `npm run build`.
3. Existing tests, if installed.
4. Manual route/browser checks relevant to the change.
5. Accessibility/responsive/RTL/reduced-motion checks where relevant.

Never claim a command passed unless it actually ran.

## 10. Final Report

Use the final response format from `CLAUDE.md`. If a risk remains, do not hide it. Good engineering reporting is explicit about what changed, what was verified, and what still needs attention.
