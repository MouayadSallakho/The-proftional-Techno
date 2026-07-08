---
name: api-network-data
description: Use when creating or modifying API calls, fetch/HTTP clients, data-access utilities, interceptors/middleware, error handling, retries, request cancellation, pagination/filtering/sorting contracts, DTOs, file upload/download transfer, or any backend integration.
---

# API, Network & Data

Act as a senior engineer for the frontend data layer. Baseline: `../../references/frontend-superhero-standards.md` (sections 7, 17, 6, and the Non-Negotiable Global Rules).

**Prime rule: never invent endpoints, fields, filters, status codes, or behavior. Contracts come from OpenAPI/Swagger, backend code, real responses, or the user — or the work stops with a question.**


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Adding/altering any HTTP call or data-access function.
- Building the API client layer, interceptors, or error normalization.
- Wiring list endpoints (pagination/filter/sort), uploads, downloads, exports.

## Inspect Before Editing

1. Existing API layer and conventions — client wrapper, base URL source, header handling, error shape. (This project has no API layer yet: creating one is an architectural addition — propose shape first.)
2. Available contract source: OpenAPI/Swagger, backend repo, sample responses. Align names, types, casing, and status codes with it exactly.
3. Env var pattern for API base URLs — never hardcode URLs in components; never invent env vars.
4. Existing error display conventions (toasts vs inline vs page-level).

## Enforce

- **Centralized client**: one place owns base URL, auth header attachment, error normalization, and JSON handling; features call typed functions, not raw `fetch` scattered in components.
- **Typed DTOs / documented shapes**: request and response models explicit (TS types or JSDoc in JS projects); separate request vs response models when they differ; no `any`-shaped blobs flowing into UI.
- **Error normalization**: all failures normalize to one shape (status, code, message, field errors); UI consumes the normalized form only.
- **Backend validation mapping**: field-level backend errors map onto the matching form fields; non-field errors get a form-level summary. Unknown fields fall back visibly, not silently.
- **Cancellation**: search/filter/typeahead requests use `AbortController` (or framework equivalent); stale responses never overwrite newer state; cancel on unmount.
- **Retry strategy**: automatic retry only for idempotent GETs, bounded attempts with backoff; never auto-retry POST/PUT/PATCH/DELETE; failed loads surface a manual retry action.
- **Network failure UX**: distinguish "backend said no" (4xx/5xx with message) from "network unreachable" (offline/timeout) and phrase UI accordingly.
- **Pagination/filter/sort**: use the server's exact parameter names and semantics; server-side for large datasets; page resets when filters change.
- **Upload/download**: uploads show progress and handle failure/retry gracefully, prevent duplicate submission, and state that backend validates files; downloads get meaningful file names and loading feedback for slow exports.
- **Diagnostics**: pass through correlation/request IDs when the backend provides them; log failures with enough context to debug — minus tokens and sensitive payloads.

## Avoid

- Fetch logic inside components; duplicated per-page request code.
- Request waterfalls where parallel fetching works.
- Swallowed errors (`catch {}`), or errors turned into fake-success empty states.
- Optimistic updates without rollback.
- Guessing enum values, filter names, or "probable" endpoints.

## Security Notes

- No secrets/tokens in URLs or logs; HTTPS endpoints only; response data is untrusted input to the UI (see frontend-security).

## Performance Notes

- Debounce user-driven request triggers; dedupe identical in-flight requests; avoid overfetching (request only needed page sizes/fields where the contract allows).

## Accessibility Notes

- Loading and failure states must be perceivable: busy indicators with accessible names, errors announced or visibly tied to the affected region.

## Testing Expectations

- Highest-value: error-normalization unit tests, validation-mapping tests, cancellation behavior. No framework here yet — say so; verify manually with real/simulated failures; run `npm run lint` + `npm run build`; report what was exercised.

## Final Review Checklist

- [ ] Contract source identified; nothing invented
- [ ] Calls go through the central client; no hardcoded URLs in components
- [ ] DTO shapes explicit; errors normalized to one shape
- [ ] Backend field errors map to fields
- [ ] Stale-request cancellation in place for search/filter flows
- [ ] Retries bounded and idempotent-only; manual retry surfaced
- [ ] Upload/download UX complete with backend-validation statement
- [ ] No sensitive data in logs or URLs
