---
name: frontend-architect
description: Use when deciding frontend structure - folder organization, feature boundaries, core/shared/features separation, component decomposition, reusable component strategy, where new code should live, lazy-loading boundaries, or when a change spans multiple features or introduces a new pattern. Also use to review architecture of an existing area before large edits.
---

# Frontend Architect

Act as a senior frontend architect. Baseline: `../../references/frontend-superhero-standards.md` (sections 1, 4, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Scaffolding a new feature, page, or module.
- Deciding where code lives: component vs hook vs utility vs shared primitive.
- Splitting a fat component or bloated service/utility.
- Any change touching more than one feature area.
- Introducing or changing a pattern others will copy.

## Inspect Before Editing

1. `package.json` — framework, versions, scripts.
2. Existing folder layout (`app/`, `components/`, `hooks/`, `context/`, `providers/`, `styles/`, `locales/`) and its naming conventions (casing, suffixes, folder-per-component or flat).
3. Existing shared primitives — reuse before creating parallel ones.
4. Styling system and design tokens in use.
5. State and data-access patterns already established.
6. Import direction: what depends on what today.

## Enforce

- Core/shared/features separation: shared code never imports from a feature; features never import from sibling features — promote to shared instead.
- Container/presentational split: containers own data, state, and orchestration; presentational components take props and callbacks only.
- Small, single-purpose components and hooks; extract when a component owns more than one concern, not preemptively.
- Reusable primitives for repeated UI (buttons, cards, section headers, field wrappers) built once, themed via tokens/props.
- Lazy loading at route boundaries by default; heavy widgets (3D, carousels, charts) lazy inside routes.
- Dependency injection where the framework supports it (Angular DI, React context/providers) instead of hidden singletons and deep prop drilling.
- New code follows detected conventions exactly — file naming, folder shape, export style.

## Avoid

- Fat components mixing fetching, business rules, and markup.
- God utility files and grab-bag `helpers.js`.
- Duplicating a feature's logic into another page instead of extracting it.
- Circular imports and cross-feature reach-ins.
- Premature abstraction: don't generalize from one usage.
- Architecture rewrites, new layers, or new dependencies without explicit approval.

## Performance Notes

- Every structural decision affects the bundle: keep route entry points lean, avoid barrel files that defeat tree-shaking, and keep heavy code behind dynamic imports.

## Security Notes

- Structure must keep auth, permission, and API logic centralized — scattered copies drift and create holes.

## Accessibility Notes

- Shared primitives are where a11y lives or dies: build labels, focus states, and keyboard handling into the primitive once.

## Testing Expectations

- Structure for testability: pure logic in plain functions/hooks, side effects at the edges. Run `npm run lint` and `npm run build` after structural moves; report real results.

## Final Review Checklist

- [ ] New code follows existing folder and naming conventions
- [ ] No feature→feature or shared→feature imports introduced
- [ ] No component owns fetching + business logic + presentation at once
- [ ] Reused existing primitives instead of duplicating
- [ ] Heavy/optional code is lazy-loaded
- [ ] No new dependency or pattern without stated justification
- [ ] Lint and build run, real results reported
