# Skill Coverage Report

Maps the frontend standards to the `.claude` skill set.

- **Standards:** `references/frontend-superhero-standards.md`
- **Router:** `references/task-router.md`
- **Workflow:** `references/implementation-playbook.md`
- **Audit date:** 2026-07-05
- **Result:** 18/18 skill folders are populated. 0 empty skill folders remain.

## Skill Inventory

| Skill | Primary coverage |
| --- | --- |
| `frontend-architect` | Architecture, folder structure, boundaries, component decomposition, reusable patterns |
| `react-next-architect` | React/Next.js App Router, server/client components, metadata, hooks, hydration, state ownership |
| `angular-architect` | Angular-only architecture, standalone/features, guards, interceptors, facades, RxJS/signals, forms |
| `premium-ui-ux` | Visual design, design tokens, hierarchy, page sections, dialogs, toasts, premium non-generic UI |
| `interactive-3d-frontend` | GSAP, AOS, Swiper, Three.js/WebGL, scroll animation, cleanup, reduced motion |
| `accessibility` | WCAG, semantics, keyboard, focus, screen reader names, dialogs/drawers, contrast, reduced motion |
| `responsive-accessibility` | Responsive layout, mobile/tablet, responsive tables, i18n, RTL, dates/numbers/currency |
| `performance-network` | Core Web Vitals, bundle size, images/fonts, lazy loading, request waterfalls, cleanup, network efficiency |
| `frontend-security` | XSS, unsafe HTML, redirects, secrets, dependency risk, external links, secure logging |
| `auth-access-control` | Auth, session, tokens, refresh flow, route protection, permissions UX |
| `api-network-data` | API client/data layer, DTOs, errors, retries, cancellation, pagination/filter/sort contracts |
| `caching-state-management` | Cache ownership, invalidation, lookup/current-user caching, URL state, global state |
| `forms-validation` | Forms, validation, backend errors, dirty-state protection, double-submit prevention |
| `erp-tables-ux` | Admin/ERP tables, filters, pagination, row/bulk actions, export/import, audit/activity UI |
| `observability-maintenance` | Logging, error tracking, monitoring, analytics policy, env config, feature flags, docs |
| `testing-qa` | Tests, lint/build verification, manual QA, accessibility/responsive checks, honest reporting |
| `build-deployment` | Production build, env vars, CI gates, bundle/deploy readiness, smoke checks |
| `code-review-strict` | Mandatory final review across correctness, architecture, security, performance, accessibility, tests |

## Global Standards Coverage

| Standard area | Covered by |
| --- | --- |
| Non-negotiable rules | `frontend-superhero-standards`, `CLAUDE.md`, all skills via Operating Contract |
| Architecture / folder structure / SOLID-style separation | `frontend-architect`, `react-next-architect`, `angular-architect`, `code-review-strict` |
| React / Next.js | `react-next-architect`, `performance-network`, `testing-qa` |
| Angular | `angular-architect` gated by actual Angular presence or explicit user request |
| Performance | `performance-network`, `react-next-architect`, `interactive-3d-frontend`, `build-deployment` |
| Authentication / permissions | `auth-access-control`, `frontend-security`, `api-network-data`, `caching-state-management` |
| Frontend security | `frontend-security`, `auth-access-control`, `api-network-data`, `observability-maintenance` |
| API/network/data | `api-network-data`, `performance-network`, `caching-state-management` |
| Caching/state | `caching-state-management`, `api-network-data`, `react-next-architect` |
| Forms/validation | `forms-validation`, `api-network-data`, `accessibility` |
| UI/UX and design system | `premium-ui-ux`, `frontend-architect`, `responsive-accessibility` |
| Tables/admin UX | `erp-tables-ux`, `api-network-data`, `responsive-accessibility`, `accessibility` |
| Responsive/i18n/RTL | `responsive-accessibility`, `accessibility`, `premium-ui-ux` |
| Accessibility | `accessibility`, `responsive-accessibility`, all skills through Accessibility Notes |
| SEO | `react-next-architect`, `performance-network`, `testing-qa`, `seo-implementation-report` |
| Upload/download/export UX | `api-network-data`, `erp-tables-ux`, `frontend-security`, `forms-validation` |
| Observability/maintenance | `observability-maintenance`, `frontend-security`, `build-deployment` |
| Testing/QA | `testing-qa`, `code-review-strict` |
| Build/deploy readiness | `build-deployment`, `testing-qa`, `performance-network` |
| Motion/3D | `interactive-3d-frontend`, `performance-network`, `accessibility` |
| Final review gate | `code-review-strict`, `testing-qa`, `CLAUDE.md` final response format |

## Mandatory Composition Rules

1. Any implementation ends with `code-review-strict`.
2. Any UI work considers `accessibility` and `responsive-accessibility`.
3. Any public website/page work considers `react-next-architect`, `premium-ui-ux`, `performance-network`, and SEO impact.
4. Any motion/Swiper/GSAP/AOS work includes `interactive-3d-frontend`, `performance-network`, and `accessibility`.
5. Any API or form submission work requires a real backend contract; otherwise stop.
6. Any Angular work must be gated by actual Angular project detection or explicit user request.

## File Inventory

| File | Role |
| --- | --- |
| `CLAUDE.md` | Entry point: source-of-truth order, skill routing, project snapshot, editing rules, final response format |
| `references/frontend-superhero-standards.md` | Master standard and senior frontend checklist |
| `references/task-router.md` | Skill selection and composition map |
| `references/implementation-playbook.md` | Safe implementation workflow |
| `references/claude-skill-audit.md` | Audit summary of this upgraded `.claude` package |
| `references/redesign-analysis.md` | Project-specific site analysis and risks |
| `references/redesign-plan.md` | Project-specific redesign direction and phase plan |
| `references/seo-implementation-report.md` | Project-specific SEO status and remaining tasks |
| `references/skill-coverage-report.md` | This coverage report |
| `skills/*/SKILL.md` | Focused executable guidance for each frontend concern |

## Maintenance Rule

When a new skill is added, update:

1. `CLAUDE.md` skill table.
2. `references/task-router.md` composition rules.
3. `references/skill-coverage-report.md` inventory.
4. Any overlapping skill descriptions if routing ambiguity is introduced.
