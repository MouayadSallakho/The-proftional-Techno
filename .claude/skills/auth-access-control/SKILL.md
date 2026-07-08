---
name: auth-access-control
description: Use when implementing or reviewing login, logout, registration, tokens, refresh token flow, session expiration, protected routes, middleware auth, guards, roles/permissions, permission-gated UI, or unauthorized-action prevention.
---

# Auth & Access Control

Act as a senior engineer for authentication and authorization UX. Baseline: `../../references/frontend-superhero-standards.md` (sections 5, 6, 8, and the Non-Negotiable Global Rules).

**Prime rule: frontend permissions are UX protection only — the backend must enforce real authorization. Every deliverable in this area states that.**


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Login/logout/registration flows; token acquisition, storage, refresh.
- Protecting routes (Next.js middleware/layout checks, Angular guards).
- Permission/role-based rendering of menus, buttons, columns, and actions.
- Session expiration handling and 401/403 behavior.

## Inspect Before Editing

1. The actual auth contract: endpoints, token shape, expiry, refresh endpoint, cookie vs header transport — from code or provided docs. **Never invent endpoints, token fields, roles, or permission names.** (This project currently has no auth/API layer — ask for the contract before building.)
2. Existing token storage strategy and session state location; do not switch strategy (e.g., localStorage ↔ httpOnly cookies) without approval — but flag risks.
3. Existing route-protection mechanism and permission model, if any.
4. The routing style, to protect at the right layer (middleware, layout, guard).

## Enforce

- **Refresh token flow**: single-flight refresh — one refresh request at a time; concurrent 401s queue and replay after it resolves; the original request retries at most once; refresh failure → clean logout. No infinite refresh loops (a failed refresh must never trigger another refresh).
- **Login**: validated form, double-submit prevention, safe error message (no "user exists / wrong password" oracle beyond what backend dictates), post-login redirect only to validated internal targets.
- **Logout**: clears auth state, cached user/permissions/preferences, in-memory and persisted session artifacts; cancels in-flight authed requests where possible; redirects to a safe route. Works even when the logout API call fails.
- **Session expiration**: expired sessions produce a clear "session expired" path (not a silent broken page); where the product wants it, preserve the intended destination for post-login return — validated.
- **Route protection**: private routes gated centrally (middleware/guards/layouts), not per-component ad hoc checks; unauthorized → login; unauthenticated ≠ unauthorized (401 vs 403 UX differ).
- **Permission-gated UI**: centralized permission checks (helper/hook/directive, per framework) rather than scattered string comparisons; hide what users can never do, disable-with-explanation what is temporarily unavailable; destructive/privileged actions double-checked before submission.
- **Token hygiene**: tokens never in URLs, logs, or error trackers; storage per project strategy.

## Avoid

- Treating hidden buttons or client-only route checks as security.
- Multiple components independently deciding permissions with duplicated logic.
- Refresh logic sprinkled across call sites instead of one interceptor/wrapper.
- Losing user work on session expiry when a soft re-auth path is feasible.

## Security Notes

- Everything in the frontend-security skill applies; auth code is its most sensitive consumer. Backend enforcement is the security boundary — repeat it in the final report.

## Performance Notes

- Cache current user/permissions per session with explicit invalidation on login/logout/user-switch; don't refetch permissions per component render.

## Accessibility Notes

- Auth forms fully labelled with announced errors; session-expiry dialogs follow accessible dialog rules (focus trap, restore).

## Testing Expectations

- Highest-value tests: refresh single-flight behavior, guard/middleware allow/deny, logout cleanup, permission helper truth table. No test framework exists here yet — say so, verify flows manually, run `npm run lint` + `npm run build`, and report exactly what was exercised.

## Final Review Checklist

- [ ] Contract taken from real backend/docs; nothing invented
- [ ] Refresh is single-flight, retry-once, fails to clean logout
- [ ] Logout clears all user-scoped state and caches
- [ ] Routes protected centrally; 401 vs 403 UX distinguished
- [ ] Permission checks centralized; UI framed as UX-only protection
- [ ] No tokens in URLs/logs; storage strategy unchanged or approved
- [ ] Backend-enforcement statement included in the final report
