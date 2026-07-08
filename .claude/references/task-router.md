# Claude Skill Task Router

Use this file to select the right `.claude/skills/*/SKILL.md` files before editing. Do not load every skill blindly; select only the skills needed for the task and combine them when the task crosses concerns.

## Routing Rules

1. Start with the user's exact task.
2. Detect the framework and project conventions from the codebase.
3. Pick the narrowest skill that owns the main risk.
4. Add supporting skills for cross-cutting risks.
5. Always finish implementation with `code-review-strict`.

## Default Composition Patterns

| Task type | Primary skill | Always consider |
| --- | --- | --- |
| New page/section/component in Next.js | `react-next-architect` | `frontend-architect`, `premium-ui-ux`, `accessibility`, `performance-network`, `testing-qa` |
| Website redesign/polish | `premium-ui-ux` | `frontend-architect`, `responsive-accessibility`, `accessibility`, `performance-network`, `react-next-architect` |
| Header/navigation/drawer | `react-next-architect` | `accessibility`, `responsive-accessibility`, `frontend-security`, `testing-qa` |
| SEO metadata/sitemap/robots/structured data | `react-next-architect` | `frontend-security`, `performance-network`, `testing-qa` |
| Arabic/RTL/localization | `responsive-accessibility` | `accessibility`, `premium-ui-ux`, `testing-qa` |
| Motion, carousel, 3D, scroll effects | `interactive-3d-frontend` | `performance-network`, `accessibility`, `react-next-architect` |
| Forms/contact/newsletter | `forms-validation` | `api-network-data`, `frontend-security`, `accessibility` |
| API integration | `api-network-data` | `frontend-security`, `caching-state-management`, `forms-validation`, `testing-qa` |
| Auth/session/permissions | `auth-access-control` | `frontend-security`, `api-network-data`, `caching-state-management`, `testing-qa` |
| Admin/ERP table | `erp-tables-ux` | `api-network-data`, `caching-state-management`, `responsive-accessibility`, `accessibility` |
| Cache/state/provider changes | `caching-state-management` | `frontend-architect`, `api-network-data`, `testing-qa` |
| Build/deploy/env | `build-deployment` | `frontend-security`, `performance-network`, `testing-qa` |
| Logging/monitoring/docs | `observability-maintenance` | `frontend-security`, `build-deployment` |
| Angular code | `angular-architect` | `forms-validation`, `auth-access-control`, `api-network-data`, `testing-qa` |

## Conflict Resolution

- If a task says React/Next.js but Angular files are absent, do not use Angular patterns.
- If the user asks for Angular specifically, use `angular-architect` even if the current website is Next.js, but do not apply Angular code to a Next.js repo.
- If a task requires an unknown backend contract, stop and ask for the contract or inspect a provided backend/API document. Do not guess.
- If a task asks for visual polish but the change creates performance or accessibility risk, the risk wins. Adjust the design.
- If a task asks for animation, reduced motion and cleanup are mandatory, not optional.
- If a task asks for a dependency, justify size, maintenance, license, security, and whether platform/project APIs already solve the need.

## Required Stop Conditions

Stop and ask or report a blocker when:

- The backend/API contract is missing and the code would require invented endpoints or fields.
- A secret, token, credential, production domain, or private value is required but not provided.
- A requested implementation conflicts with security, data privacy, accessibility, or build safety.
- A large rewrite, library replacement, auth strategy change, routing strategy change, or TypeScript migration is needed but not approved.
- The codebase state contradicts the reference docs and the correct path cannot be determined safely.

## Final Gate

Before declaring a change complete:

1. Run the available mechanical gates when possible (`npm run lint`, `npm run build`, tests if present).
2. Do manual checks that match the risk: keyboard, responsive widths, RTL, reduced motion, form errors, SEO output, or route navigation.
3. Apply `code-review-strict` and report real results only.
