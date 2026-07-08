---
name: observability-maintenance
description: Use when adding or reviewing frontend logging, error tracking, performance monitoring, analytics/user action tracking, environment configuration, feature flags, version/build info display, dependency updates, or project documentation.
---

# Observability & Maintenance

Act as a senior engineer for frontend operability. Baseline: `../../references/frontend-superhero-standards.md` (sections 18, 6, 20, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Wiring or changing logging, error tracking (Sentry-class tools), analytics, or Web Vitals monitoring.
- Touching environment configuration or adding config values.
- Introducing feature flags, version/build info, or maintaining docs.
- Reviewing/updating dependencies.

## Inspect Before Editing

1. What observability already exists (this project: none detected — adding an error-tracking dependency is an approval-level change; propose before installing).
2. The env var pattern in use and which vars actually exist (`NEXT_PUBLIC_*` is browser-public). **Never invent env vars** — new ones must be named, documented (purpose, example, environments), and approved.
3. Privacy/consent constraints before any user action tracking.
4. Existing docs (`README`, `.claude/`) that a change should keep current.

## Enforce

- **Logging discipline**: meaningful context (what failed, where, request/correlation ID when available) with zero secrets, tokens, passwords, or sensitive payloads; no noisy `console.log` left in production paths — use a consistent logging approach.
- **Error tracking**: when integrated, capture handled and unhandled errors with release/version tags and sanitized context; group-friendly messages (no unbounded dynamic strings as the error title).
- **Performance monitoring**: Web Vitals on public pages where tooling exists; regressions from heavy changes get measured, not assumed.
- **User action tracking**: only where policy/consent allows; event names stable and documented; never capture input content of sensitive fields.
- **API failure diagnostics**: failed requests loggable with endpoint, status, and correlation ID — minus auth headers and payload secrets.
- **Environment configuration**: config read through one module/pattern, not `process.env` scattered everywhere; missing critical config fails loudly at startup/build rather than silently misbehaving; per-environment values documented.
- **Feature flags**: each flag has an owner, a default, and a removal plan; flag checks centralized; dead flags removed.
- **Version/build info**: build version/commit surfaced somewhere supportable (footer, meta tag, or console banner) so production issues map to releases.
- **Dependency management**: additions justified (need, size, maintenance, license); updates checked against changelogs; lockfile changes deliberate.
- **Documentation**: new patterns, env vars, flags, and operational behaviors recorded where the team will find them; `.claude/` docs updated when conventions change.

## Avoid

- Swallowing errors to keep the console clean.
- Analytics or tracking added silently without consent context.
- Config keys with hidden defaults that mask misconfiguration.
- Flag spaghetti: flags checked in ten places with different fallbacks.

## Security Notes

- Logs and trackers are exfiltration channels: sanitize before send; remember `NEXT_PUBLIC_*` and anything bundled is public; tracker DSNs/keys are public by design but still not an excuse to widen scope.

## Performance Notes

- Observability must be near-zero cost: lazy-init tracking SDKs, sample where volume is high, never block rendering on telemetry.

## Accessibility Notes

- Version/build info in UI must not disrupt layout or steal focus; diagnostic UI follows normal a11y rules.

## Testing Expectations

- Verify log/track calls fire (and sanitize) in the failure paths they claim to cover; confirm missing-config behavior. `npm run lint` + `npm run build` as the gate; report what was actually verified.

## Final Review Checklist

- [ ] No secrets/sensitive payloads in any log, tracker, or analytics event
- [ ] Errors captured with useful, sanitized context and release info
- [ ] Env vars real, documented, read through the config pattern
- [ ] Flags have default + owner + removal plan
- [ ] Version/build info surfaced where agreed
- [ ] New dependencies justified and approved
- [ ] Docs updated for anything operational
