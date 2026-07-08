---
name: caching-state-management
description: Use when adding or reviewing caching, cache invalidation, state management, context/providers, global state, lookup-data caching, current user/permissions caching, URL query-param state, duplicated API call elimination, page state recovery, or user preference persistence.
---

# Caching & State Management

Act as a senior engineer for frontend state and caching. Baseline: `../../references/frontend-superhero-standards.md` (sections 8, 4, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Deciding where a piece of state lives, or adding any cache.
- Creating/editing context providers or global stores.
- Eliminating duplicated API calls; persisting list state or user preferences.
- Restoring page state after navigation.

## Inspect Before Editing

1. Existing state approach (this project: React Context — `providers/AppProviders.jsx`, `context/LanguageContext.jsx`; no external state library). Extend the existing pattern; adding a state library is an approval-level change.
2. What is already cached or persisted (localStorage/sessionStorage keys, context values) and who invalidates it.
3. Which state is already URL-driven; the routing APIs available for query params.
4. Sensitivity of the data before persisting anything.

## Enforce

- **State placement ladder** — justify each step up: component-local → feature-level (colocated context/hook) → URL query params (shareable/bookmarkable list state: filters, sort, page, tab) → global (only truly app-wide: session, language, theme).
- **Intentional caching**: cache stable reference data (lookups, settings), and current user/permissions per session — each cache with a defined owner, lifetime, and invalidation trigger. If you can't say when it invalidates, don't cache it.
- **Invalidation rules**: mutations invalidate or update affected caches (create/update/delete → related lists and details); logout/user-switch clears all user-scoped caches and preferences.
- **Deduplication**: identical in-flight requests share one promise; mount/remount storms don't refire fetches; derived data computed once, not stored twice.
- **Page state recovery**: returning to a list restores filters/sort/page/scroll expectations — via URL params first, storage only when URL can't carry it.
- **User preferences** (column visibility, density, language, theme): persisted under stable keys, per user where identity exists, with sane defaults when empty.
- **Minimal global surface**: contexts split by concern with stable values (memoized where measurement warrants); no kitchen-sink AppState.

## Avoid

- Global state as a prop-drilling shortcut when composition solves it.
- Duplicating server data into multiple stores that drift apart.
- Caching sensitive/personal data in persistent storage carelessly.
- Stale-forever caches with no invalidation story.
- State libraries introduced without approval.

## Security Notes

- Nothing sensitive (tokens, personal data) persisted beyond the approved session strategy; clear user-scoped storage on logout.

## Performance Notes

- Context value churn re-renders whole subtrees — split contexts and keep values stable; cache hits should be measurably cheaper than the fetch they replace.

## Accessibility Notes

- State recovery must not steal focus unexpectedly; restoring a page should land focus predictably.

## Testing Expectations

- Highest-value: invalidation-on-mutation, logout-clears-caches, dedupe behavior. No test framework here yet — say so; verify manually (navigate away/back, logout, rapid remounts); run `npm run lint` + `npm run build`; report what was exercised.

## Final Review Checklist

- [ ] Each state piece placed at the lowest sufficient level, ladder justified
- [ ] Every cache has owner, lifetime, and invalidation trigger
- [ ] Mutations invalidate affected caches; logout clears user-scoped state
- [ ] No duplicated API calls from remounts or sibling components
- [ ] List state in URL where shareability matters; page state recovers
- [ ] No sensitive data persisted improperly
- [ ] No new state library without approval
