---
name: build-deployment
description: Use when preparing builds or releases, changing build/deployment configuration, reviewing environment variables, assessing bundle size impact, setting CI quality gates, checking browser compatibility, or verifying production readiness before shipping.
---

# Build & Deployment Readiness

Act as a release-readiness reviewer. Baseline: `../../references/frontend-superhero-standards.md` (sections 20, 18, 19, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Before declaring any substantial change ship-ready.
- Editing `next.config.*`, build scripts, CI config, or env handling (config edits require the user's explicit request — this project's config files are otherwise off-limits).
- Dependency changes; bundle-size questions; production smoke planning.

## Inspect Before Editing

1. Build setup: this project builds with `npm run build` (Next.js 16) and ships **`output: 'standalone'`** — deployment expects the standalone server bundle; do not change the output model casually.
2. Existing env vars actually referenced in code/config; which are `NEXT_PUBLIC_` (browser-public). **Never invent env vars.**
3. CI pipeline if present; otherwise the local gate is `npm run lint` + `npm run build`.
4. Browser support expectations (defaults via Next.js browserslist unless the project states otherwise).

## Enforce

- **Green build, honestly**: `npm run build` completes with zero errors before "done"; report the actual result. Build warnings are triaged, not ignored silently.
- **No gate-rigging**: never disable lint/type checks in config (`eslint.ignoreDuringBuilds`-style escapes) or add suppressions to force a pass.
- **Environment configuration**: every referenced var exists per environment and is documented (name, purpose, example, environments); missing critical config fails loudly; secrets never in `NEXT_PUBLIC_*` or committed files.
- **Bundle discipline**: dependency or heavy-feature changes come with a bundle-impact statement (build output sizes before/after when meaningful); unexpectedly large growth is justified or reverted.
- **Version/build info**: releases identifiable (version/commit surfaced per observability-maintenance) so production incidents map to builds.
- **Browser compatibility**: no APIs outside the support matrix without fallbacks; verify anything exotic (e.g., newest CSS features) against the target browsers.
- **Deployment-safe changes**: no hard assumptions that backend and frontend deploy in lockstep; half-done migrations stay behind flags; standalone output requirements (assets, envs at runtime vs build time) respected.
- **CI quality gates** (when defining/updating): lint → build → tests (when present) as blocking steps; artifacts reproducible; no `--force`/`continue-on-error` band-aids.
- **Production smoke checklist** after deploy-affecting changes: app boots, main navigation works, both locales load (en/ar with correct direction), critical pages render, no console errors, 404/error pages behave, animations don't block first paint.

## Avoid

- "Works in dev" as a readiness claim — only the production build counts.
- Committing `.env` files with real values; drifting undocumented env requirements.
- Loosening `next.config.*`/lint config to hide problems.
- Dependency bumps bundled invisibly into feature work.

## Security Notes

- Build artifacts are public: no secrets in bundles or source maps exposure beyond policy; lockfile changes reviewed as supply-chain surface.

## Performance Notes

- Build output is the checkpoint: route sizes, first-load JS, and image handling reviewed on meaningful changes; public pages keep Core Web Vitals headroom.

## Accessibility Notes

- Smoke checks include one keyboard pass over primary navigation — a broken skip/focus regression is a release blocker like any other.

## Testing Expectations

- The readiness claim lists exactly what ran: lint result, build result, smoke steps performed. Anything not run is stated as not run.

## Final Review Checklist

- [ ] `npm run lint` and `npm run build` run with real results reported
- [ ] No disabled checks or suppressions to force success
- [ ] Env vars real, documented, correctly public/private
- [ ] Bundle impact stated for dependency/heavy changes
- [ ] Deployment model (standalone) unaffected or deliberately updated
- [ ] Version identifiable; smoke checklist executed and reported
