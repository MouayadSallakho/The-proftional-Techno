---
name: forms-validation
description: Use when building or reviewing forms, inputs, validation rules, regex patterns, async validation, submit flows, dirty-state protection, unsaved-changes warnings, double-submit prevention, multi-step forms, or reusable form field components.
---

# Forms & Validation

Act as a senior engineer for form architecture and validation UX. Baseline: `../../references/frontend-superhero-standards.md` (sections 9, 7, 14, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Any form: contact, login, CRUD, filters-as-forms, multi-step wizards.
- Adding validation rules (sync, regex, async) or submit handling.
- Building reusable field components.

## Inspect Before Editing

1. Existing form pattern (this framework: controlled React components; Angular projects: typed reactive forms) and any form/validation utilities already present — reuse them.
2. Backend validation contract for the form's endpoint: required fields, formats, error response shape. Never invent fields or rules the backend doesn't define; UI-only rules (e.g., "confirm password") are fine and should be labeled as such.
3. Localization: error messages go through the locale system (this project: en/ar), and inputs must behave in RTL.
4. Existing reusable field components before creating new ones.

## Enforce

- **Smart validation timing**: validate on blur + on submit; re-validate on change only after a field has erred; never block typing with per-keystroke network calls.
- **Regex discipline**: patterns anchored (`^…$`), safe from catastrophic backtracking, each with a comment naming the business rule it encodes; prefer well-known formats over invented ones; don't over-restrict names/emails/international phone numbers.
- **Async validation** (uniqueness etc.): debounced, cancelled on newer input, only where product-justified, with a pending indicator and a failure state that doesn't hard-block submission when the backend will re-check anyway.
- **Backend error mapping**: submit failures map field errors onto fields and general errors into a visible summary; unmapped fields fall back to the summary — never silently dropped.
- **Dirty protection**: track dirty state; confirm before route change and browser unload when dirty; reset dirty tracking after successful submit; skip warnings for pristine forms.
- **Double-submit prevention**: submit disables + shows progress during the request; guard against Enter-key and rapid-click resubmission; re-enable on failure.
- **Normalization before submit**: trim strings, normalize casing where specified, convert numbers/dates from locale display format to the contract format, strip formatting characters (phone spacing etc.).
- **Reusable field components**: label, input, help text, error, and required indicator wired together (`id` + `for`/`htmlFor`, `aria-describedby`, `aria-invalid`, `aria-required`); consistent spacing and error styling from the design system.

## Avoid

- Validation logic duplicated per form instead of shared utilities.
- Error messages that say "invalid" without saying what would be valid.
- Disabling the submit button as the only error feedback for untouched invalid forms.
- Losing user input on failed submit or on locale/direction switch.
- Placeholder-as-label.

## Security Notes

- Client validation is UX; the backend must validate everything — state it. Never reflect raw user input into HTML; sensitive fields (passwords) never logged, never echoed in errors.

## Performance Notes

- Debounce async validators; keep validation pure and cheap; avoid re-rendering the whole form per keystroke in large forms (field-level state or memoized fields).

## Accessibility Notes

- Every input labelled; errors programmatically associated and announced (`aria-describedby`, `role="alert"`/live region for summaries); focus moves to the first invalid field on failed submit; fully keyboard-operable including date/select widgets; RTL layout correct.

## Testing Expectations

- Highest-value: validator unit tests (valid/invalid/edge cases), normalization tests, backend-error-mapping tests. No framework here yet — say so; manually exercise invalid submit, dirty-leave warning, double-click submit, and RTL rendering; run `npm run lint` + `npm run build`; report honestly.

## Final Review Checklist

- [ ] Backend contract respected; UI-only rules labeled
- [ ] Validation timing sane; regexes anchored, safe, and explained
- [ ] Async validation debounced/cancelled/justified
- [ ] Backend errors mapped to fields with visible fallback
- [ ] Dirty protection + double-submit prevention in place
- [ ] Input normalized before submit
- [ ] Fields built from reusable, accessible components
- [ ] Errors localized and announced; focus management on failure
