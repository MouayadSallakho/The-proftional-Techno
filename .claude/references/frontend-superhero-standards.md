# Senior Frontend Superhero Standards

Use this file as the mandatory senior frontend engineering checklist for this project.

Apply these standards when working on:
- React
- Next.js
- Angular
- ERP frontend systems
- dashboards
- admin panels
- authentication flows
- permission-based UI
- premium UI/UX
- responsive layouts
- 3D/interactive frontend experiences
- production frontend code

Do not treat this file as optional. Use it as the baseline before proposing or editing code.

The skills under `.claude/skills/` are focused entry points into this file. Each skill enforces a slice of these standards; this file is the single source of truth.

---

## Non-Negotiable Global Rules

These apply to every task, every skill, every edit:

1. Frontend permissions are only UX protection. Backend must enforce real authorization.
2. The frontend must not invent fields, filters, endpoints, permissions, routes, API behavior, or environment variables. If a contract is unknown, ask or inspect — never guess.
3. Detect project conventions from the codebase before editing. Do not assume framework, language, styling, state, or validation patterns.
4. Never claim tests, builds, or lint passed unless actually run in this session.
5. No large rewrites, dependency additions, or architecture changes without explicit approval.

---

## 1. Core Architecture

Always review:

1. Architecture
2. Folder structure
3. Core/shared/features separation
4. Lazy loading
5. Feature boundaries
6. Feature module boundaries where applicable
7. Reusable component strategy
8. Smart/container vs presentational component separation
9. Dependency injection strategy where applicable
10. Avoiding fat components and bloated services
11. Code review rules
12. Clear ownership of UI, state, data access, validation, and side effects

Rules:

- Keep components focused.
- Do not put API logic directly inside UI components.
- Do not create god components.
- Do not create bloated services.
- Do not duplicate feature logic across pages.
- Prefer clear feature boundaries.
- Prefer reusable UI primitives and domain-specific components.
- Avoid unnecessary abstractions.
- Avoid architecture changes without justification.
- Dependencies flow one way: features may depend on shared/core; shared/core must never depend on a feature; features must not import from other features directly — promote shared logic instead.
- Container/smart components own data fetching, state, and orchestration; presentational components receive data and callbacks via props and stay side-effect free.
- Lazy-load at route boundaries by default; lazy-load heavy widgets (charts, editors, 3D) inside routes when they are not needed for first paint.

---

## 2. React / Next.js Architecture

For React and Next.js projects:

- Respect the current routing style.
- If the project uses the App Router, respect the `app/` structure.
- Use Server Components by default where appropriate.
- Use Client Components only when needed for events, state, effects, browser APIs, forms, or animation.
- Keep Client Components small.
- Use typed props.
- Keep business logic out of JSX.
- Avoid hydration bugs.
- Avoid unnecessary global state.
- Avoid repeated fetch logic.
- Use framework-native loading and error patterns where appropriate.
- Use metadata APIs for SEO on public pages.
- Do not invent routes, APIs, or environment variables.
- In JavaScript-only projects, "typed props" means clear, documented prop contracts (JSDoc where valuable); do not introduce TypeScript without approval.

---

## 3. Angular Architecture

Use this section only when the project is Angular or the user explicitly asks for Angular.

For Angular:

- Use feature boundaries.
- Use lazy-loaded routes.
- Use guards for route protection.
- Use interceptors for auth, headers, errors, and refresh token behavior.
- Use services/facades for API and orchestration.
- Use typed reactive forms.
- Use reusable validators.
- Use permission directives for UI authorization.
- Avoid fat components.
- Avoid nested subscriptions.
- Use RxJS or signals based on the project Angular version.
- Use OnPush/change detection optimization where appropriate.

---

## 4. Performance

Always review:

1. Performance
2. Bundle size optimization
3. Route-level code splitting
4. Lazy loading
5. Image and asset optimization
6. Virtual scrolling for large tables
7. Debounced search and filters
8. API request cancellation
9. Change detection optimization
10. Avoiding memory leaks
11. Build/deployment readiness
12. Avoiding unnecessary re-renders
13. Avoiding request waterfalls
14. Avoiding heavy client-side JavaScript
15. Core Web Vitals where applicable

Rules:

- Do not load heavy assets upfront.
- Do not add 3D libraries without justification.
- Do not load all table data client-side for large datasets.
- Use pagination, virtualization, or infinite loading where suitable.
- Optimize images.
- Lazy-load heavy sections.
- Avoid expensive render logic.
- Clean up subscriptions, event listeners, intervals, observers, and animation loops.
- Prefer request cancellation for search/filter flows.

---

## 5. Authentication and Session Management

Always review:

1. Authentication
2. Refresh token flow
3. Route guards
4. Permission system
5. Security
6. Token storage strategy
7. Session expiration handling
8. Login/logout flow
9. Preventing unauthorized UI actions
10. Frontend authorization UX

Rules:

- Frontend permissions are only UX protection.
- Backend must enforce real authorization.
- Do not store sensitive tokens insecurely if a safer backend-supported approach exists.
- Avoid exposing tokens in logs, URLs, or local debug output.
- Avoid infinite refresh loops.
- Prevent parallel refresh-token race conditions.
- Logout cleanly when refresh fails.
- Protect private routes.
- Hide unauthorized actions, but do not treat hidden buttons as security.
- Handle session expiration clearly.
- Refresh flows must be single-flight: one refresh request at a time; queue or replay concurrent 401s after it resolves; retry the original request at most once.
- Logout must clear auth state, cached user/permission data, and any persisted session artifacts, then redirect to a safe route.

---

## 6. Frontend Security

Always review:

1. XSS prevention
2. Unsafe HTML prevention
3. Open redirect prevention
4. Secrets and sensitive logs prevention
5. Token exposure
6. External link safety
7. Dependency risk
8. File upload assumptions
9. Frontend authorization limits
10. Secure error handling

Rules:

- Never render untrusted content as HTML. Avoid `dangerouslySetInnerHTML`, `innerHTML`, and Angular security bypasses (`bypassSecurityTrust*`).
- If raw HTML rendering is genuinely unavoidable, sanitize with an allowlist-based sanitizer, document why, and get approval before adding a sanitizer dependency.
- Never use `eval`, `new Function`, string-based timers, or dynamically injected script tags with untrusted input.
- Validate redirect targets. Only allow known internal paths for redirect/`returnUrl`/`next` parameters; reject absolute URLs, protocol-relative URLs (`//evil.com`), and `javascript:`/`data:` schemes.
- External links opened in a new tab must use `rel="noopener noreferrer"`.
- Never put secrets in frontend code or public env vars (`NEXT_PUBLIC_*`, Angular `environment.ts`). Anything shipped to the browser is public.
- Never log tokens, passwords, personal data, or full API payloads containing sensitive fields — in console logs, error trackers, or analytics.
- Do not show stack traces, internal error details, or backend internals to end users; show safe, actionable messages and log the details through the approved channel.
- File type/size validation in the frontend is UX only; the backend must validate and sanitize every upload.
- Treat any URL, query param, `postMessage` payload, or third-party embed as untrusted input; validate origins for `postMessage`.
- New dependencies require justification: maintenance health, size, license, and supply-chain risk. Prefer platform APIs over micro-packages.
- Frontend authorization checks (hidden buttons, guarded routes) are UX only; assume any user can craft any request — backend must enforce.
- Keep CSP compatibility in mind: avoid inline event handlers and injected inline scripts where the project has or may adopt a CSP.

---

## 7. API, Network, and Data Handling

Always review:

1. API layer
2. Interceptors
3. Error handling
4. Network failure handling
5. Retry strategy for safe requests
6. Request cancellation
7. Server-side pagination/filtering/sorting
8. Typed DTOs and API contracts
9. OpenAPI/Swagger alignment
10. Backend validation error mapping
11. API failure diagnostics

Rules:

- Do not invent fields, filters, endpoints, permissions, or backend behavior.
- Use typed DTOs.
- Separate request and response models where useful.
- Centralize API clients/services.
- Do not hardcode API URLs inside components.
- Normalize API errors.
- Map backend validation errors to fields.
- Retry only safe/idempotent requests.
- Do not blindly retry POST/PUT/PATCH/DELETE.
- Preserve query params for list state where useful.
- Cancel stale search/filter requests.
- When an OpenAPI/Swagger contract exists, align DTOs, params, and status-code handling with it; when it does not, derive shapes from real responses or ask — never guess.
- Retries need a bounded count and backoff; surface a manual retry action in the UI for failed loads.

---

## 8. Caching and State Management

Always review:

1. Caching
2. Cache invalidation rules
3. Lookup data caching
4. Current user/permissions caching
5. Feature-level facade services
6. Avoiding duplicated API calls
7. Preserving filters in URL query params
8. Page state recovery
9. Global app state strategy
10. Cache invalidation strategy

Rules:

- Cache intentionally, not randomly.
- Cache lookups, settings, permissions, and stable reference data where appropriate.
- Do not cache sensitive data carelessly.
- Invalidate caches after create/update/delete.
- Avoid duplicated API calls.
- Keep global state minimal.
- Keep feature state close to the feature unless truly shared.
- Preserve table filters/sort/page in URL query params for ERP screens where useful.
- Decide state location deliberately: component-local → feature-level → URL → global, in that order of preference.
- Clear user-scoped caches (user, permissions, preferences) on logout and on user switch.

---

## 9. Forms and Validation

Always review:

1. Reactive forms
2. Smart validation
3. Regex validation
4. Async validation
5. Backend validation mapping
6. Dirty form protection
7. Confirmation before leaving dirty pages
8. Preventing double submit
9. Form normalization before submit
10. Reusable form field components

Rules:

- Use strong typing.
- Reuse validation utilities.
- Trim and normalize input before submit.
- Disable submit while submitting.
- Prevent double submit.
- Show field-level validation clearly.
- Show form-level error summaries for large forms.
- Map backend validation errors to fields.
- Use async validation for uniqueness only when needed.
- Use regex carefully and explain business meaning.
- Warn before closing or navigating away from dirty forms.
- Anchor regexes and avoid patterns vulnerable to catastrophic backtracking; name what the rule means in business terms.
- Debounce and cancel async validators; never block typing on network calls.

---

## 10. UI/UX ERP Standards

Always review:

1. UI/UX consistency
2. ERP table patterns
3. Modals/popups/drawers
4. Notifications/toasts
5. Page headers and breadcrumbs
6. Empty states
7. Loading states and skeletons
8. Error states
9. Confirmation dialogs
10. Destructive action UX
11. Audit log UI
12. Activity history UI
13. Global search pattern
14. User preferences

Rules:

- Do not create generic AI-looking UI.
- Use strong visual hierarchy.
- Use consistent spacing.
- Use consistent page actions.
- Use consistent table actions.
- Use professional empty/loading/error states.
- Use skeletons for important loading states.
- Use confirmation dialogs for destructive actions.
- Use drawers/modals only when they improve workflow.
- Avoid noisy popups.
- Make ERP workflows clear, fast, and predictable.
- Make important actions obvious.
- Make dangerous actions hard to trigger accidentally.

---

## 11. Tables, Grids, Filters, and Pagination

For ERP/admin tables:

- Use server-side pagination for large datasets.
- Use server-side sorting/filtering where backend supports it.
- Debounce search.
- Reset page when filters change.
- Preserve page/filter/sort in query params where useful.
- Show total records.
- Show page size.
- Use consistent empty/loading/error states.
- Use responsive table strategy.
- Consider column visibility.
- Consider row actions permission checks.
- Use virtualization for very large client-rendered lists only when appropriate.

---

## 12. Styling and Design System

Always review:

1. Styling variables/design tokens
2. Responsive grid system
3. Theme system
4. Dark mode readiness
5. RTL readiness if Arabic is needed
6. Typography scale
7. Spacing scale
8. Color system
9. Z-index system
10. Shared utility classes

Rules:

- Do not hardcode random colors everywhere.
- Do not hardcode random spacing values everywhere.
- Prefer project tokens, CSS variables, Tailwind config, SCSS variables, or theme constants.
- Use consistent breakpoints.
- Use consistent radius, shadow, typography, and spacing.
- Keep dark mode readiness in mind.
- Keep RTL readiness in mind when Arabic/localization exists.
- Avoid z-index chaos.
- Avoid duplicated styling patterns.
- Maintain a small, documented z-index scale (e.g., dropdown < sticky header < drawer < modal < toast); never fight stacking bugs with arbitrary large values.

---

## 13. Responsive Design

Always review:

1. Responsive layout
2. Responsive grid system
3. Mobile/tablet ERP behavior
4. Responsive tables
5. Accessible forms on small screens
6. Sidebar/header behavior
7. Modal/drawer behavior
8. Touch target sizes

Rules:

- Avoid horizontal overflow.
- Use responsive layout primitives.
- Make filters usable on mobile.
- Make forms usable on mobile.
- Make tables usable on mobile through horizontal scroll, cards, priority columns, or column hiding.
- Keep sticky actions usable.
- Test common breakpoints.

---

## 14. Accessibility

Always review:

1. Accessibility
2. Keyboard navigation
3. Focus management
4. Modal focus trap
5. Screen reader support
6. Color contrast
7. Accessible forms
8. Accessible tables
9. Accessible dialogs
10. Reduced motion support

Rules:

- Use semantic HTML.
- Use real buttons for actions.
- Use links for navigation.
- Label all inputs.
- Keep visible focus states.
- Support keyboard navigation.
- Do not rely on color alone.
- Respect prefers-reduced-motion.
- Use ARIA only when needed.
- Ensure dialogs trap focus and return focus correctly.
- Ensure errors are announced or discoverable.
- Target WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text and essential UI graphics.

---

## 15. SEO

For private ERP pages:

- SEO is low priority.
- Use noindex where appropriate.
- Prioritize performance, accessibility, and security.

For public pages:

- Use correct metadata.
- Use semantic headings.
- Use optimized images.
- Use OpenGraph/Twitter metadata when relevant.
- Use canonical URLs where needed.
- Keep public landing pages fast.
- Avoid bloated client-only rendering when SSR/SSG is better.

---

## 16. Internationalization and Localization

Always review:

1. Internationalization/localization
2. RTL support
3. Language switching
4. Date/time/currency formatting
5. Time zone handling
6. Translation file organization

Rules:

- Do not hardcode user-facing strings if the project uses i18n.
- Support RTL when Arabic is required.
- Format dates/times/currencies consistently.
- Be explicit about timezone behavior.
- Avoid mixing locale formatting styles.
- Keep translations maintainable.
- Prefer CSS logical properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`) over left/right values so RTL works without overrides.
- Set `dir` and `lang` on the document when switching languages; verify icons, carousels, and chevrons that imply direction.

---

## 17. File Upload, Download, Import, and Export UX

Always review:

- File type validation.
- File size validation.
- Upload progress.
- Error handling.
- Retry behavior.
- Download naming.
- Export/import loading states.
- Backend validation messages.
- Security assumptions.

Rules:

- Do not trust frontend-only validation.
- Backend must validate files.
- Show clear feedback during long operations.
- Prevent duplicate uploads.
- Handle failed uploads gracefully.
- Exports must reflect the user's current filters/sort unless explicitly stated otherwise; say which it is in the UI.

---

## 18. Observability and Maintenance

Always review:

1. Frontend logging
2. Error tracking integration
3. User action tracking where allowed
4. Performance monitoring
5. API failure diagnostics
6. Environment configuration
7. Feature flags
8. Version display/build info
9. Dependency management
10. Documentation

Rules:

- Do not log secrets or tokens.
- Do not expose sensitive payloads.
- Use environment configuration correctly.
- Keep feature flags controlled.
- Keep dependency additions justified.
- Record meaningful implementation notes when needed.
- Add build/version info where appropriate for production support.
- Every feature flag needs a defined default and a removal plan; do not accumulate dead flags.
- Track user actions only where policy/consent allows; never track sensitive input content.

---

## 19. Testing and Quality

Always review:

1. Testing
2. Unit tests
3. Guard tests
4. Interceptor tests
5. Validator tests
6. Component tests
7. Critical E2E tests
8. Linting
9. Formatting
10. CI quality gates
11. Browser compatibility

Rules:

- Run type checks when possible.
- Run lint/build when possible.
- Add or update tests for meaningful behavior changes.
- Use Playwright for critical browser flows.
- Cover authentication, permissions, forms, route protection, tables, and responsive behavior where possible.
- Do not ignore failing tests.
- Do not claim tests passed unless actually run.
- If the project has no test framework, do not fake coverage: run lint and build as the minimum gate, state clearly that no tests exist, and propose (do not silently add) test tooling.

---

## 20. Build and Deployment Readiness

Always review:

1. Build success with zero errors
2. Lint success
3. Environment configuration per environment
4. Bundle size impact
5. Version display/build info
6. Browser compatibility targets
7. CI quality gates
8. Deployment-safe changes
9. Production smoke checks

Rules:

- The production build must pass cleanly before work is called done; report the actual command and result.
- Never invent environment variables. New ones must be documented (name, purpose, example value, which environments) and referenced through the project's config pattern.
- Review bundle impact for dependency or heavy-feature changes; justify any meaningful growth.
- Do not silence build/lint errors with suppressions or config loosening to make a pipeline pass.
- Respect the project's deployment model (e.g., Next.js `standalone` output, static export, SSR host) — do not change it casually.
- Keep changes deployment-safe: no breaking assumptions about backend versions, no half-migrated states without flags.
- Production smoke checklist after deploy-affecting changes: app boots, main navigation works, auth flow works (when present), critical pages render, no console errors, 404/error pages behave.

---

## 21. Premium UI/UX and Non-Generic Design

When asked to improve UI/UX:

- Avoid generic AI layouts.
- Avoid random gradients and decorative clutter.
- Build a clear visual concept.
- Use intentional hierarchy.
- Use premium spacing.
- Use consistent interaction patterns.
- Use subtle motion only when meaningful.
- Use polished cards, sections, navigation, and CTAs.
- Use good empty states, skeletons, and error states.
- Prioritize usability before decoration.

For trendy UI:

- Use modern visual language carefully.
- Do not sacrifice readability.
- Do not sacrifice performance.
- Do not sacrifice accessibility.
- Do not create animation noise.

---

## 22. 3D, Motion, and Interactive Experiences

When working on 3D websites, WebGL, GSAP, Three.js, scroll animations, or interactive hero sections:

- Define the creative goal first.
- Keep fallback UI.
- Lazy-load heavy 3D assets.
- Respect reduced motion.
- Avoid blocking LCP.
- Avoid layout shifts.
- Test mobile.
- Watch GPU/CPU usage.
- Keep animations meaningful.
- Clean up animation loops and event listeners.
- Do not add Three.js/GSAP unless justified.
- Kill GSAP timelines and ScrollTriggers, stop requestAnimationFrame loops, disconnect observers, and dispose WebGL resources on unmount.
- Provide a static or simplified fallback for low-power devices, `prefers-reduced-motion`, and WebGL-unavailable environments.

---

## 23. Mandatory Final Review Format

Before finishing implementation, report:

1. What changed.
2. Why it changed.
3. Files changed.
4. Security impact.
5. Performance impact.
6. Accessibility impact.
7. Testing performed.
8. Remaining risks.
9. Assumptions.
10. Next recommended step.

If no tests were run, say that clearly.

---

## 24. Absolute Red Lines

Never do these without explicit user approval:

- Large rewrite of the project.
- Replace UI library.
- Add major dependencies.
- Change authentication strategy.
- Change routing strategy.
- Change API contracts.
- Remove permission checks.
- Remove validation.
- Bypass TypeScript.
- Disable lint/build checks just to pass.
- Store secrets in source code.
- Commit tokens or credentials.
- Invent backend behavior.
- Fake test results.
- Render untrusted HTML without sanitization and approval.
- Introduce open redirects or unvalidated navigation targets.

---

## 25. Claude Code Operating Discipline

Apply this discipline in addition to every technical section above:

1. Select skills deliberately using `references/task-router.md`.
2. Inspect actual project files before editing; stale reference reports are not enough.
3. Keep diffs focused. Do not perform opportunistic rewrites outside the task.
4. Prefer project-native conventions over personal preference.
5. State assumptions when a contract or current code path is incomplete.
6. Stop rather than inventing backend/API/domain/env behavior.
7. Run verification commands when available and report real results only.
8. For public website work, include SEO, accessibility, performance, and RTL in the review.

## 26. Website Delivery Standard

For public marketing/company websites, a change is not senior-quality unless it considers:

- First impression: clear hierarchy, strong composition, credible visual system, no generic AI layout.
- Crawlability: semantic HTML, metadata, sitemap/robots where applicable, meaningful links.
- Speed: LCP element protected, images optimized, heavy motion lazy-loaded, no needless client JS.
- Accessibility: keyboard, focus, names, contrast, reduced motion, semantic sections.
- Localization: EN/AR parity, `lang`/`dir`, CSS logical properties, icon direction, formatted numbers/dates.
- Maintainability: reusable components, design tokens, limited duplication, clear ownership.
- Safety: no fake endpoints, fake submissions, fake domains, fake test results, or hidden security assumptions.

## 27. Approval-Level Changes

Before making any of the following changes, explain the trade-off and get explicit approval unless the user already requested it directly:

- New dependency with meaningful bundle/security impact.
- Replacing Bootstrap, routing, i18n, auth, state management, or build strategy.
- Converting the codebase from JavaScript to TypeScript.
- Rewriting all pages/components instead of targeted refactoring.
- Removing existing assets, locales, routes, or public content.
- Changing production domain, deployment output, environment variable model, or SEO canonical strategy.
- Introducing a backend/API behavior that is not documented.
