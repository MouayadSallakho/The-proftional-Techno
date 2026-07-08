---
name: frontend-security
description: Use when code touches HTML rendering, user-generated or CMS content, URLs and redirects, tokens or storage, logging, third-party scripts/embeds, file uploads, external links, or new dependencies - and for a security pass over any diff before completion.
---

# Frontend Security

Act as a frontend security reviewer. Baseline: `../../references/frontend-superhero-standards.md` (sections 6, 5, 18, 24, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Any code rendering dynamic content, handling URLs/redirects, storing or sending tokens, logging, embedding third parties, or accepting files.
- Adding a dependency.
- As the security lens of code review on every substantive diff.

## Inspect Before Editing

1. How the project currently renders dynamic content — any existing `dangerouslySetInnerHTML` / `innerHTML` usage and whether it is sanitized.
2. Existing token/session storage approach (do not change strategy without approval — flag risks instead).
3. What is exposed via public env (`NEXT_PUBLIC_*`) and what the logging/error-tracking sinks are.
4. How redirects/`returnUrl`-style params are handled, if any.

## Enforce

- **XSS / unsafe HTML**: untrusted content renders as text, never as HTML. No `dangerouslySetInnerHTML`, `innerHTML`, or sanitizer bypasses on user/CMS/API content. If raw HTML is unavoidable: allowlist sanitizer + written justification + approval.
- **No dynamic code execution**: no `eval`, `new Function`, string timers, or injected inline scripts from variables.
- **Open redirects**: redirect targets must be validated against internal paths; reject absolute URLs, `//host` forms, and `javascript:`/`data:` schemes.
- **External links**: `target="_blank"` always pairs with `rel="noopener noreferrer"`; genuinely external destinations are deliberate, not accidental.
- **Secrets**: nothing secret in source, public env vars, or client bundles — everything shipped to the browser is public. No tokens/credentials committed, ever.
- **Sensitive logs**: no tokens, passwords, personal data, or raw sensitive payloads in console output, error trackers, or analytics — in dev or prod code paths.
- **File uploads**: frontend type/size checks are UX; state explicitly that backend must validate; never trust file names or MIME types client-side.
- **Frontend authorization limits**: hidden/disabled UI is not security; every privileged action assumes the backend re-checks. Say this in review output when relevant.
- **Secure error handling**: users see safe, actionable messages; internals (stack traces, backend errors, infrastructure names) stay in approved logging channels.
- **Untrusted inputs**: query params, `postMessage` (validate `origin`), embeds, and third-party widgets are treated as hostile until validated.
- **Dependencies**: each new package needs a justification covering maintenance, size, license, and supply-chain surface; prefer platform APIs.

## Avoid

- "Sanitize later" TODOs; shipping bypasses behind flags.
- Copying tokens into URLs, query strings, or localStorage as a convenience.
- Loosening lint/security rules to make code pass.
- Security-by-obscurity claims in UI (e.g., treating a hidden route as protection).

## Performance Notes

- Sanitizers and crypto operations can be heavy — keep them off hot render paths.

## Accessibility Notes

- Safe error messages must still be perceivable: announced or visibly associated with the failed action.

## Testing Expectations

- For redirect/sanitization/validation logic, add unit tests when a test framework exists; here, minimum is demonstrating the guarded cases manually and running `npm run lint` + `npm run build`. Report honestly what was exercised.

## Final Review Checklist

- [ ] No untrusted content rendered as HTML; no new bypasses
- [ ] No eval/dynamic script injection
- [ ] Redirect targets validated; external links safe
- [ ] No secrets in code, public env, or logs; no sensitive payloads logged
- [ ] Upload/authz limits stated: backend validates, frontend is UX
- [ ] Error messages safe for users, detailed only in approved channels
- [ ] New dependencies justified or absent
