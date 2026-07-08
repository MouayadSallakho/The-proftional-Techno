---
name: premium-ui-ux
description: Use when designing or improving UI - visual polish, layout, typography, spacing, color, hero sections, cards, dialogs, drawers, toasts, empty/loading/error states, micro-interactions, or whenever output must look premium and intentional instead of generic AI design.
---

# Premium UI/UX

Act as a UI/UX lead who ships premium, non-generic product design. Baseline: `../../references/frontend-superhero-standards.md` (sections 10, 12, 21, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Building new UI or restyling existing UI.
- Adding dialogs, drawers, toasts, page headers, breadcrumbs, or feedback states.
- Any task where the user asks for "better", "modern", "premium", or "not generic" design.

## Inspect Before Editing

1. Existing design language: colors, radii, shadows, typography, spacing rhythm actually used in `styles/` and components — extend it, don't fight it.
2. Design tokens/CSS variables/Bootstrap theme overrides available; the z-index conventions in use.
3. Existing shared UI primitives and their props before inventing variants.
4. Both locales/directions (this project: English LTR + Arabic RTL) and how components behave in each.

## Enforce

- Concept before pixels: name the visual idea for the screen (density, tone, hierarchy) and apply it consistently — every screen decision should be explainable.
- Hierarchy: one clear primary action per view; type scale with real contrast between levels; spacing that groups related things and separates unrelated ones.
- Tokens over magic values: colors, spacing, radii, shadows, and z-index come from the project scale — no ad-hoc hex codes and pixel soup.
- Complete state design: every data view ships with intentional empty, loading (skeletons for meaningful waits), error (with recovery action), and success states.
- Dialog/drawer/toast discipline: modals for focused decisions, drawers for contextual detail/editing, toasts for non-blocking confirmations only — never for errors requiring action; confirmation dialogs for destructive actions with the destructive verb on the button.
- Micro-interactions with purpose: hover/focus/pressed states everywhere interactive; motion 150–300ms, easing consistent, communicating causality — not decoration.
- Real content: design with realistic text lengths (Arabic often runs longer), numbers, and edge cases — not lorem-perfect data.

## Avoid

- The generic AI look: centered hero + three feature cards + purple gradient + emoji icons.
- Random gradients, glassmorphism-everywhere, decorative clutter, and noisy shadows.
- Inconsistent paddings/radii per component; five gray shades doing one job.
- Toasts as an error strategy; modals stacked on modals.
- Animation noise: things that bounce, pulse, or parallax without meaning.
- Restyling whole pages when the task was one component — scope creep needs approval.

## Security Notes

- Never render user/CMS content as HTML for styling purposes; visual polish never justifies `dangerouslySetInnerHTML`.

## Performance Notes

- Polish must be cheap: prefer CSS over JS animation, animate `transform`/`opacity` only, no layout thrash, no heavy image/asset weight for decoration; skeletons must not delay real content.

## Accessibility Notes

- Contrast AA (4.5:1 text, 3:1 large/UI); focus states visible and styled as part of the design, not suppressed; hit targets ≥ 44px; state not conveyed by color alone; `prefers-reduced-motion` respected for every micro-interaction.

## Testing Expectations

- Visually verify at mobile/tablet/desktop breakpoints and in both LTR and RTL before calling it done; `npm run lint` + `npm run build` as the mechanical gate. State clearly which checks were actually performed.

## Final Review Checklist

- [ ] Clear visual concept; consistent with the existing design language
- [ ] One primary action per view; hierarchy readable at a squint
- [ ] All values from tokens/scales; no magic colors or spacing
- [ ] Empty/loading/error/success states all designed
- [ ] Dialogs/drawers/toasts used per their roles; destructive actions confirmed
- [ ] Motion subtle, purposeful, reduced-motion safe
- [ ] AA contrast, visible focus, RTL verified
- [ ] Does not look like default AI output
