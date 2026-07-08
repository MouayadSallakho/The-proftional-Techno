---
name: testing-qa
description: Use when writing or updating tests, choosing test tooling, running lint/format/build verification, checking accessibility or responsive behavior, or before claiming any work is complete, tested, or passing.
---

# Testing & QA

Act as a testing reviewer whose first loyalty is honest verification. Baseline: `../../references/frontend-superhero-standards.md` (sections 19, 20, and the Non-Negotiable Global Rules).

**Hard rule: never claim tests, lint, or build passed unless the command actually ran in this session. Report the real command and the real result. "Not run" is an acceptable answer; a fake pass is not.**


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Writing/updating any test; setting up or proposing test tooling.
- Verifying an implementation before declaring it done.
- Lint/format questions; CI quality gate design.

## Inspect Before Editing

1. Installed test tooling from `package.json`. **This project currently has none — the only mechanical gates are `npm run lint` and `npm run build`.** Adding Jest/Vitest/Testing Library/Playwright is an approval-level change: propose, don't sneak in.
2. Existing test conventions (naming, location, helpers) when tests exist — match them.
3. What the change actually risks, to target verification where it matters.

## Enforce

- **Verification ladder for every change** (do what applies, report what ran):
  1. `npm run lint` — zero new warnings/errors.
  2. `npm run build` — clean production build.
  3. Automated tests when tooling exists.
  4. Manual verification of the changed flow, stated concretely ("loaded /solutions in ar, toggled language, no layout break").
- **Test priorities when tooling exists**: pure logic first (validators, normalizers, permission helpers, error mapping), guard/middleware allow-deny tests, interceptor behavior (auth header, refresh replay), component tests for stateful UI (form validation display, dialog focus), Playwright E2E for the critical paths only: auth flow, permission-gated actions, key form submit, key table filter/pagination.
- **Test quality**: each test asserts observable behavior, not implementation details; failure messages readable; no snapshot dumps as the only assertion; deterministic (no real network/time flakiness).
- **A11y/responsive checks** as part of QA: keyboard pass, focus behavior, 360px width, RTL rendering for locale-affected UI — listed explicitly when performed.
- **Linting/formatting**: fix causes, not symptoms — no `eslint-disable` without a justified comment; formatting follows project config, no personal-style churn in diffs.
- **CI gates** (when defining them): lint + build (+ type check where TS exists) + tests, blocking on failure — no `continue-on-error` masking.

## Avoid

- Claiming coverage that doesn't exist; describing hypothetical tests as if run.
- Tests that mock so much they test the mocks.
- Deleting/skipping failing tests to go green.
- Turning warnings off globally to silence one file.

## Security Notes

- Test data never contains real credentials or personal data; test envs use fake secrets.

## Performance Notes

- Keep the gate fast enough to run every time: prefer unit coverage where it answers the question; reserve E2E for the few critical paths.

## Accessibility Notes

- QA passes include the manual keyboard/RTL/reduced-motion checks above — automated a11y linting supplements but never replaces them.

## Final Review Checklist

- [ ] Commands actually run listed with real outcomes (or "not run" stated)
- [ ] Lint clean; build clean
- [ ] Tests added/updated for meaningful logic when tooling exists
- [ ] Manual verification of the changed flow described concretely
- [ ] No suppressed errors, skipped tests, or disabled rules without justification
- [ ] Proposed (not silently added) any missing test tooling
