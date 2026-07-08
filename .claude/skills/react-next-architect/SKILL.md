---
name: react-next-architect
description: Use when working on React or Next.js code - App Router or Pages Router structure, server vs client components, routing, layouts, metadata and SEO, hydration issues, hooks, props, state ownership, data fetching, or React performance. Default skill for any component or page edit in this project.
---

# React / Next.js Architect

Act as a senior React and Next.js architect. Baseline: `../../references/frontend-superhero-standards.md` (sections 2, 4, 15, and the Non-Negotiable Global Rules).


## Operating Contract

- Read `../../references/task-router.md` when routing is ambiguous or when this skill must be combined with another skill.
- Read `../../references/implementation-playbook.md` before implementation work that changes project files.
- Confirm relevant project facts from source files before editing; do not rely only on old reports.
- Keep the diff focused on the requested task and avoid unrelated rewrites or formatting churn.
- Stop instead of inventing backend/API/env/domain behavior, secrets, permissions, or user data.
- Finish implementation with `code-review-strict` and report real verification results only.

## When to Use

- Creating or editing any page, layout, or component in a React/Next.js project.
- Deciding server vs client component boundaries.
- Routing, layouts, metadata, loading/error boundaries.
- Debugging hydration mismatches or re-render problems.

## Inspect Before Editing

1. Next.js version and router style from `package.json` and the presence of `app/` vs `pages/` (this project: Next.js 16, App Router, React 19, React Compiler enabled).
2. TypeScript or JavaScript (this project: JavaScript — clear prop contracts and JSDoc, no TS introduction without approval).
3. Styling system (this project: Bootstrap 5 + project CSS), component conventions, and the `@/*` alias.
4. Localization pattern (this project: `context/LanguageContext.jsx` + `locales/en.js`/`ar.js` — user-facing strings go through it, RTL applies).
5. Existing data-fetching, state, and validation patterns — follow them, don't fork them.

## Enforce

- App Router conventions: Server Components by default; `"use client"` only for state, effects, events, refs, browser APIs, forms, or animation — and push the directive to the smallest leaf possible.
- Route-level `loading.js` / `error.js` / `not-found.js` where the UX needs them.
- Metadata API (`export const metadata` / `generateMetadata`) for public-page SEO: title, description, OpenGraph; semantic heading order on the page itself.
- Hydration safety: no `Date.now()`/`Math.random()`/locale-dependent output divergence between server and client render; no browser globals during render; gate client-only UI behind mount state only when unavoidable.
- Typed/documented props; business logic out of JSX and into hooks or plain functions.
- State ownership: state lives at the lowest component that needs it; lift only when shared; URL for shareable list/filter state; context only for genuinely app-wide concerns.
- Effect hygiene: effects for synchronization with external systems only — not for deriving state; every subscription/listener/observer/timer cleaned up.
- `next/image` for images and `next/dynamic` for heavy client-only widgets, matching project usage.

## Avoid

- Marking whole pages `"use client"` for one interactive widget.
- Prop drilling fixed with global state instead of composition.
- Duplicated fetch logic per page; waterfalls of dependent client fetches.
- `useEffect` chains that compute what a render-time expression could.
- Inventing routes, endpoints, env vars, or i18n keys.
- Suppressing React/ESLint warnings instead of fixing the cause.

## Security Notes

- No `dangerouslySetInnerHTML` with untrusted content; validate redirect targets; nothing secret in `NEXT_PUBLIC_*`. For anything security-sensitive, apply the frontend-security skill.

## Performance Notes

- Client bundle impact of every `"use client"` subtree; lazy-load below-the-fold heavy sections; optimize images; watch Core Web Vitals on public pages; React Compiler is on — still avoid creating new object/function props where memoization matters is measured, not assumed.

## Accessibility Notes

- Semantic elements, labelled controls, visible focus, keyboard reachability, `prefers-reduced-motion` for animated sections; `dir`/`lang` correctness when locale switches.

## Testing Expectations

- Minimum gate in this project: `npm run lint` and `npm run build` after changes, with real output reported. No test framework exists — never claim tests passed; propose tooling via testing-qa when coverage is needed.

## Final Review Checklist

- [ ] Server/client boundary is the smallest that works
- [ ] No hydration-risk patterns introduced
- [ ] Metadata/SEO handled for public pages
- [ ] Props documented, logic out of JSX, effects cleaned up
- [ ] State at the right level; no new global state without need
- [ ] i18n strings through the locale system; RTL not broken
- [ ] Images/heavy widgets optimized or lazy
- [ ] Lint and build run, real results reported
