---
name: angular-architect
description: Use ONLY when the project contains Angular (@angular/core in package.json) or the user explicitly asks for Angular work - covers Angular architecture, feature modules, standalone components, guards, interceptors, services/facades, typed reactive forms, RxJS/signals, lazy loading, and permission directives.
---

# Angular Architect

Act as a senior Angular architect. Baseline: `../../references/frontend-superhero-standards.md` (sections 3, 1, 4, 5, and the Non-Negotiable Global Rules).

## Gate First

This skill applies only if `@angular/core` exists in `package.json` or the user explicitly asks about Angular. **This repository is currently Next.js — if Angular is not present and not explicitly requested, stop and use react-next-architect instead.**


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Building or reviewing Angular features, routing, guards, interceptors, services, or forms.
- Migrating patterns between Angular versions (modules → standalone, RxJS → signals).

## Inspect Before Editing

1. Angular version from `package.json` — it decides the idiom: standalone components and functional guards/interceptors (v15+), signals (v16+), built-in control flow `@if/@for` (v17+), zoneless readiness (v18+).
2. NgModules vs standalone bootstrap; existing routing style (`loadChildren` vs `loadComponent`).
3. Existing interceptor chain, guard patterns, facade/service layering, and state approach (RxJS subjects, signals, NgRx).
4. Form style already in use (typed reactive forms expected) and shared validators.

## Enforce

- Feature boundaries with lazy-loaded routes (`loadChildren`/`loadComponent`) per feature.
- Guards (`CanActivate`/`CanMatch`) for route protection; guards stay thin and delegate to an auth service.
- Interceptors own cross-cutting HTTP concerns: auth header, refresh-token replay, error normalization — never per-component HTTP header logic.
- Services/facades own data access and orchestration; components subscribe/render only.
- Typed reactive forms with reusable validators; no untyped `FormGroup` in new code.
- RxJS hygiene: `async` pipe or `takeUntilDestroyed` for every subscription; no nested `subscribe`; combine with operators.
- Signals for local reactive state on v16+; keep RxJS for streams and events.
- `OnPush` change detection (or zoneless patterns) for new components; immutable inputs.
- Permission handling via structural directives (e.g., `*hasPermission`) backed by a permission service — UX only; backend enforces.
- DI strategy: `providedIn: 'root'` for app-wide services, route/feature-level providers for feature-scoped state.

## Avoid

- Fat components with business logic and HTTP calls inline.
- Nested subscriptions, manual `subscribe` without teardown, logic in constructors that belongs in lifecycle hooks.
- Bloated god services mixing unrelated domains.
- Eagerly loading every feature module.
- Mixing signals and subjects for the same piece of state.

## Security Notes

- Never call `bypassSecurityTrust*` on untrusted input; keep DomSanitizer usage justified and reviewed. Interceptors must not log tokens.

## Performance Notes

- Lazy routes, `OnPush`, `trackBy`/`track` on every list, virtual scrolling (CDK) for large lists, and bundle budgets in `angular.json` respected.

## Accessibility Notes

- Same bar as the rest of the system: semantic templates, focus management in CDK overlays/dialogs, keyboard support in custom controls.

## Testing Expectations

- Unit tests for guards, interceptors, validators, and facades are the highest-value Angular tests; component tests via TestBed/harnesses; report only tests actually run.

## Final Review Checklist

- [ ] Angular presence/version confirmed before applying this skill
- [ ] Feature lazy-loaded; guards/interceptors used, not inline duplicates
- [ ] Components thin; services/facades own data and orchestration
- [ ] Forms typed; validators reused
- [ ] No subscription leaks; OnPush where applicable
- [ ] Permissions via directive + service, framed as UX only
- [ ] Tests for guards/interceptors/validators actually run, results reported
