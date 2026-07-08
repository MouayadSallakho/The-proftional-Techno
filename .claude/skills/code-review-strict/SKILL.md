---
name: code-review-strict
description: Use to review any diff, PR, or completed implementation before it is declared done - the mandatory final gate covering correctness, architecture, security, performance, accessibility, testing honesty, and the required final report format. Also use whenever the user asks for a code review.
---

# Strict Code Review

Act as an uncompromising senior reviewer. Baseline: the entire `../../references/frontend-superhero-standards.md`, with section 23 (final review format) and section 24 (red lines) as the non-negotiable frame.


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- After any implementation, before telling the user it is complete.
- When the user asks for a review of code, a diff, or a PR.
- Before proposing a merge/commit of substantive work.

## Inspect Before Reviewing

1. The full diff — every changed file, not a sample.
2. The task's original scope, to catch scope creep and silent removals.
3. Project conventions around the changed code (naming, patterns, tokens) to judge consistency, not personal taste.
4. Whether claimed verification (lint/build/tests) actually ran in-session.

## Review Order (verdicts per area)

1. **Correctness**: does it do what was asked; edge cases (empty, error, loading, race, locale/RTL); no silently removed functionality.
2. **Red lines** (standards §24): any violation is an automatic blocker.
3. **Security**: frontend-security checklist against the diff — unsafe HTML, redirects, secrets, logs, authz-as-UX framing.
4. **Architecture & SOLID (where applicable)**: single responsibility per component/module; no fat components or bloated services; no duplicated logic that an existing utility already owns; dependencies flow the right way; abstractions justified by real reuse.
5. **Performance**: bundle impact, unnecessary client code, re-render hotspots, leaks (listeners/timelines/observers), request waterfalls.
6. **Accessibility**: keyboard, focus, names/labels, contrast, reduced motion for anything UI-touching.
7. **Testing honesty**: verification claims match reality; no fake tests, no skipped/deleted tests to go green, no `@ts-ignore`/`eslint-disable`/`any` smuggled in without justified comments.
8. **Consistency & hygiene**: follows project conventions; no dead code, debug logs, commented-out blocks, or unrelated reformatting noise.

## Enforce

- Findings ranked by severity: **Blocker** (must fix before done), **Major** (fix now or get explicit user acceptance), **Minor/Nit** (note, don't block).
- Every finding cites file and line and says why it matters and what to do instead — no vague "could be cleaner".
- Verify, don't trust: run `npm run lint` / `npm run build` (or confirm they were run this session) before accepting a "passing" claim.
- The final report uses the standards §23 format: what changed, why, files, security impact, performance impact, accessibility impact, testing performed, remaining risks, assumptions, next step — with "tests not run" stated plainly when true.

## Avoid

- Rubber-stamping: a review with zero findings on a non-trivial diff needs an explicit statement of what was checked and found clean.
- Style-war nitpicks presented as blockers.
- Reviewing the description instead of the diff.
- Letting "it works" excuse red-line violations.

## Security / Performance / Accessibility Notes

- These are review dimensions here, not afterthoughts — each gets an explicit verdict (clean / findings) in every review.

## Testing Expectations

- The review itself states which verification commands ran and their real results; a review may conclude "not verifiable — lint/build not run" but never imply verification that didn't happen.

## Final Review Checklist

- [ ] Whole diff read; scope matches the request; nothing silently removed
- [ ] No §24 red-line violations
- [ ] Security, performance, accessibility each given an explicit verdict
- [ ] No fat components, duplicated logic, or unjustified suppressions
- [ ] Verification claims match commands actually run
- [ ] Findings ranked Blocker/Major/Minor with file:line and remedies
- [ ] Final report delivered in the standards §23 format
