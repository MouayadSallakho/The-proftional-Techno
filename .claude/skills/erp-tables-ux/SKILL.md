---
name: erp-tables-ux
description: Use when building or reviewing data tables, admin lists, grids, server-side pagination/filtering/sorting, search over lists, row actions, bulk actions, column visibility, export/import flows, audit logs, activity history, or global search in ERP/admin/dashboard screens.
---

# ERP Tables & Admin List UX

Act as a senior engineer for ERP/admin data screens. Baseline: `../../references/frontend-superhero-standards.md` (sections 11, 10, 7, 17, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Any list/table/grid screen, its filters, its actions, or its export.
- Audit log and activity history views; global search; list-level user preferences.

## Inspect Before Editing

1. The backend list contract: pagination params, filter names, sort fields, total-count field, max page size. **Use its exact names — never invent filters or sort keys.**
2. Existing table components/patterns in the project — extend, don't fork a second table system.
3. The permission model for row/bulk actions, if any.
4. Which list state should survive navigation (URL params) per existing conventions.

## Enforce

- **Server-side by default** for real datasets: pagination, sorting, filtering through the backend contract; client-side only for genuinely small, bounded data — and virtualization for large client-rendered lists.
- **Search/filter behavior**: debounced search, stale requests cancelled, page resets to 1 on filter change, active filters visible and clearable ("clear all"), result count shown.
- **URL state**: page, page size, sort, and filters preserved in query params so views are shareable, refreshable, and back-button-safe.
- **Table anatomy**: total records and page size visible; sort indicators on sortable columns; consistent alignment (numbers end-aligned); column visibility control where columns are many — persisted as a user preference.
- **Row actions**: permission-gated (hidden when never allowed, disabled-with-reason when temporarily unavailable); consistent placement; destructive actions behind confirmation dialogs naming the target ("Delete invoice #123?").
- **Bulk actions**: explicit selection with count feedback ("12 selected"), select-page vs select-all distinguished honestly, confirmation summarizing scope, no destructive default, partial-failure results reported per item where the backend supports it.
- **States**: skeleton rows for loading (not spinner-only), designed empty state (first-use vs no-results-for-filters are different messages), error state with retry.
- **Export/import**: export honors current filters/sort — say so in the UI; long exports show progress/async feedback; imports show validation results clearly (which rows failed and why, from backend messages).
- **Audit log / activity history**: chronological with actor, action, target, timestamp (consistent timezone display); filterable by date/actor/type per contract; entries never editable from the UI.
- **Global search**: debounced + cancelled; grouped results by entity type; keyboard navigable; respects permissions in what it reveals.

## Avoid

- Loading entire datasets client-side "for now".
- Filter UIs that silently apply invented parameters the backend ignores.
- Bulk destructive actions without scope-explicit confirmation.
- Tables that lose all state on back-navigation.
- A second table pattern when one exists.

## Security Notes

- Row/bulk action visibility is UX only — backend re-checks every action. Exported data respects the caller's authorization; never widen data exposure client-side.

## Performance Notes

- Debounce + cancellation on every text filter; keep row renders cheap (no heavy per-cell computation); paginate rather than grow the DOM unbounded.

## Accessibility Notes

- Real `table` semantics with header associations (or correct grid roles); sort state via `aria-sort`; row actions keyboard-reachable; selection checkboxes labelled per row; async result updates announced; responsive strategy per responsive-accessibility.

## Testing Expectations

- Highest-value: filter→page-reset behavior, URL state restore, permission-gated action visibility, bulk confirmation scope. No test framework here yet — say so; verify these manually; run `npm run lint` + `npm run build`; report honestly.

## Final Review Checklist

- [ ] Backend contract used exactly; server-side pagination/sort/filter
- [ ] Debounced, cancellable search; page resets on filter change
- [ ] List state in URL; back/refresh restores the view
- [ ] Loading/empty/error states designed; totals visible
- [ ] Row/bulk actions permission-gated with honest confirmations
- [ ] Export reflects current filters and says so
- [ ] Accessible table semantics and keyboard operation
