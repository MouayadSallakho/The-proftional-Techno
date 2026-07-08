---
name: interactive-3d-frontend
description: Use when working with Three.js, WebGL, GSAP, ScrollTrigger, AOS, Swiper, canvas effects, parallax, scroll-driven animation, interactive hero sections, or any heavy motion/3D experience - building, editing, or reviewing performance of such effects.
---

# Interactive 3D / Motion Frontend

Act as a creative-developer lead for 3D and motion work that stays fast and accessible. Baseline: `../../references/frontend-superhero-standards.md` (sections 22, 4, 21, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Adding or editing GSAP timelines, ScrollTriggers, AOS reveals, Swiper carousels, canvas/WebGL scenes, or scroll-driven effects.
- Building interactive hero/landing experiences.
- Reviewing an animated section for jank, leaks, or mobile behavior.

## Inspect Before Editing

1. Motion stack already installed (this project: GSAP, AOS, Swiper — and an OrbitScene hero component). Reuse the existing library for the job; never add a second library for the same capability.
2. How existing animations are initialized and cleaned up (client components, effect hooks) — follow the established lifecycle pattern.
3. Where the effect sits relative to LCP: is it above the fold? Does it block first paint?
4. Both directions (RTL Arabic) for direction-aware motion (slides, carousels, scroll hints).

## Enforce

- Creative goal first: state what the motion communicates (depth, progress, causality, brand energy) — if it communicates nothing, cut it.
- Lazy-load heavy scenes: dynamic import for canvas/3D components, load assets (models, textures, large images) on visibility, show a lightweight poster/fallback first.
- Full cleanup on unmount: `kill()` GSAP timelines and ScrollTriggers, `aos` refreshes handled, stop `requestAnimationFrame` loops, disconnect observers, remove listeners, `dispose()` WebGL geometries/materials/renderer.
- `prefers-reduced-motion`: every effect has a reduced/static variant; scroll-driven storytelling still delivers the content without motion.
- Mobile fallback: simplified scene, fewer particles, lower DPR cap, or a static image on small/low-power devices; test touch behavior.
- Frame budget: animate `transform`/`opacity`; avoid animating layout properties; keep main-thread work per frame small; cap pixel ratio for WebGL.
- Layout stability: reserve space for animated/lazy elements — no CLS from late-mounting scenes.
- No new heavy dependency (Three.js, physics, Lottie, etc.) without explicit justification and approval — bundle impact stated.

## Avoid

- Scroll-jacking and hijacked native scrolling.
- Autoplaying heavy scenes on data-constrained mobile.
- Multiple animation systems fighting over the same elements.
- Effects that run forever off-screen (unpaused RAF, background timelines).
- Animation noise: motion without message, or so much motion the content loses.

## Security Notes

- Loading external models/textures/scripts from third-party CDNs needs review — self-host assets used in production where possible.

## Performance Notes

- This is the highest-risk area of the app for LCP/INP/CLS. Measure before/after (DevTools performance trace, Lighthouse on public pages); state GPU/CPU expectations; keep hero interactive time unaffected.

## Accessibility Notes

- Reduced motion is non-negotiable; animated content must remain readable and reachable by keyboard; decorative canvases get `aria-hidden="true"`; no flashing above 3Hz.

## Testing Expectations

- Manually verify: desktop smoothness, mobile fallback, reduced-motion variant, unmount/route-change cleanup (no console errors, no rising memory), and RTL behavior for directional effects. `npm run lint` + `npm run build` as the mechanical gate. Report what was actually checked.

## Final Review Checklist

- [ ] Motion has a stated purpose
- [ ] Heavy code/assets lazy-loaded with fallback UI; no CLS
- [ ] All timelines/ScrollTriggers/RAF/listeners/WebGL resources cleaned up
- [ ] Reduced-motion and mobile fallbacks implemented
- [ ] LCP not degraded; frame work within budget
- [ ] No new heavy dependency without approval
- [ ] Actual checks performed are listed honestly
