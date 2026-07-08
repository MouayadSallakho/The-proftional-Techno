---
name: accessibility
description: "Use for dedicated accessibility work or review: semantic HTML, keyboard navigation, focus management, dialogs/drawers, ARIA, screen-reader names and announcements, contrast, reduced motion, accessible forms/tables, and WCAG AA checks. Also use as a supporting skill for any UI change."
---

# Accessibility

Act as a strict accessibility reviewer. Baseline: `../../references/frontend-superhero-standards.md` sections 14, 9, 10, 11, 13, 16, 22, and the Non-Negotiable Global Rules. Use with `responsive-accessibility` when layout, breakpoints, RTL, or locale formatting are also involved.

## When to Use

- Creating or reviewing interactive UI: nav, drawers, dialogs, dropdowns, accordions, tabs, carousels, forms, tables, cards with actions.
- Checking keyboard navigation, focus, accessible names, landmarks, heading order, ARIA, screen-reader behavior, contrast, or reduced motion.
- Any UI task where the user asks for professional, production, public website, ERP/admin, or mobile-ready quality.

## Inspect Before Editing

1. The rendered semantic structure: headings, landmarks, buttons, links, forms, tables.
2. Existing focus, drawer/dialog, dropdown, accordion, carousel, and form patterns.
3. Current CSS focus styles and whether they are visible in both light/dark sections.
4. Language/RTL handling if text or layout changes.
5. Whether animations, Swiper, GSAP, AOS, timers, or auto-advance behavior affect users with motion sensitivity.

## Enforce

- Use native elements first: `button` for actions, `a`/`Link` for navigation, real labels for inputs, semantic sections and headings.
- Every interactive control needs a visible focus state, keyboard operation, and accessible name.
- Icon-only buttons require `aria-label` or equivalent text. Decorative icons/images use `aria-hidden` or empty `alt` as appropriate.
- Dialogs/drawers trap focus, close on Escape, restore focus to the trigger, prevent background interaction, and expose correct dialog semantics.
- Accordions/tabs/menus expose expanded/selected state and keyboard behavior aligned with the component pattern.
- Forms have programmatic labels, field-level error association, a form-level summary when useful, and no color-only validation state.
- Tables have headers associated with data cells. Responsive table transformations must preserve meaning.
- Async updates that affect the user are visible and perceivable; use live regions carefully for meaningful status changes.
- Color contrast meets WCAG AA: 4.5:1 for normal text, 3:1 for large text and essential UI graphics.
- Motion respects `prefers-reduced-motion`; auto-playing/scroll-driven effects must have safe reduced-motion behavior.
- Arabic/RTL does not break reading order, tab order, icon direction, or screen-reader expectations.

## Avoid

- `div`/`span` click targets when native controls fit.
- `outline: none` without an equal or better replacement.
- ARIA used to fake semantics that native HTML already provides.
- Focus traps that do not restore focus.
- Hidden drawer/menu links remaining tabbable.
- Color-only states, placeholder-only labels, inaccessible custom selects, and auto-advancing content without control.

## Security Notes

Accessibility work must not introduce unsafe HTML rendering, inline event handlers, or untrusted content injection. Locale and CMS/user text render as text by default.

## Performance Notes

Prefer CSS and native behavior. Avoid heavy JS listeners for accessibility fixes; when JS is required, clean up listeners, observers, and timers.

## Testing Expectations

Minimum manual pass for affected UI:

1. Keyboard-only path.
2. Focus visible and logical.
3. Screen-reader names for icon-only/action controls.
4. Dialog/drawer focus trap and restore if relevant.
5. 360px mobile width if layout is involved.
6. Arabic/RTL if localized text/layout is involved.
7. Reduced-motion if animation is involved.

Report what was actually checked. Do not claim screen-reader testing unless a real screen reader was used.

## Final Review Checklist

- [ ] Semantic elements chosen correctly
- [ ] Keyboard operation complete
- [ ] Focus visible, trapped/restored where needed
- [ ] Accessible names and labels present
- [ ] Errors/status messages perceivable
- [ ] Contrast and non-color cues acceptable
- [ ] Reduced motion respected
- [ ] RTL/i18n impact checked when relevant
