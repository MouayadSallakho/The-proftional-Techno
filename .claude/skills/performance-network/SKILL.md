---
name: performance-network
description: "Use when optimizing or reviewing frontend performance: Core Web Vitals, bundle size, client/server component boundaries, image/font optimization, lazy loading, request waterfalls, network concurrency, memory leaks, animation cost, hydration risk, and production performance readiness."
---

# Performance & Network Efficiency

Act as a frontend performance engineer. Baseline: `../../references/frontend-superhero-standards.md` sections 4, 7, 8, 15, 20, 22, and the Non-Negotiable Global Rules. Use with `react-next-architect` for Next.js rendering boundaries and with `api-network-data` for HTTP/data-fetching changes.

## When to Use

- Improving load speed, Core Web Vitals, LCP/CLS/INP, bundle size, images, fonts, code splitting, or hydration.
- Touching GSAP/AOS/Swiper/Three.js/canvas, dynamic imports, animations, or below-the-fold heavy sections.
- Adding or reviewing API calls, search/filter interactions, repeated fetches, request cancellation, retries, caching, or state that affects network behavior.
- Preparing production build/deploy or reviewing performance risks before release.

## Inspect Before Editing

1. Framework rendering model: Server Component vs Client Component, SSR/SSG/static/standalone output.
2. Current dependency graph and whether a change adds client bundle weight.
3. LCP candidate and above-the-fold assets.
4. Image usage: `next/image`, dimensions, priority, lazy loading, formats, remote config.
5. Font loading strategy and layout shift risk.
6. Existing dynamic imports and whether heavy work is already gated.
7. API/data flow: request waterfalls, duplicated calls, search debounce, cancellation, cache invalidation.
8. Cleanup of timers, listeners, observers, animation frames, GSAP timelines, Swiper instances, and WebGL resources.

## Enforce

- Keep Server Components as the default in Next.js. Add `"use client"` only for state, effects, browser APIs, event handlers, forms, or animation.
- Lazy-load below-the-fold and heavy widgets. Reserve layout space to avoid CLS.
- Protect LCP: do not animate, delay, hide, or client-render the primary text/media unless justified.
- Optimize images: correct dimensions, meaningful alt, `priority` only for true above-the-fold LCP candidates, lazy loading otherwise.
- Avoid dependency bloat. Justify size, maintenance, license, and security before adding packages.
- Avoid request waterfalls where parallel loading is safe.
- Debounce user-driven queries and cancel stale requests with `AbortController` or framework equivalent.
- Retry only safe/idempotent requests and with bounded backoff.
- Cache intentionally with explicit invalidation; do not create stale UI by accident.
- Clean up all subscriptions/listeners/observers/timers/animation loops on unmount.
- Honor reduced motion and provide lightweight fallbacks for heavy animation/3D.
- Do not optimize by removing accessibility, SEO, validation, or error states.

## Avoid

- Making whole pages Client Components because one child needs interactivity.
- Importing large libraries at the route root when dynamic import would work.
- Autoplaying expensive animations on mobile or reduced-motion users.
- Hardcoded huge images, layout-shifting media, unbounded virtual DOM lists, and unpaginated large tables.
- Duplicate fetch logic inside components.
- Swallowing network failures into fake empty states.

## Security Notes

Performance instrumentation and logging must not leak tokens, PII, payloads, or secrets. Do not expose private env vars through client bundles.

## Accessibility Notes

Performance improvements must preserve keyboard paths, focus behavior, readable loading states, alt text, labels, and reduced-motion handling.

## Testing Expectations

Run mechanical gates when available (`npm run lint`, `npm run build`). For performance-sensitive changes, also report any available measurements or manual checks: bundle/build output, route load behavior, image load status, no horizontal overflow, no console errors, and reduced-motion behavior when relevant. Do not claim Lighthouse/Core Web Vitals numbers unless actually measured.

## Final Review Checklist

- [ ] Server/client boundary minimized
- [ ] LCP not delayed or hidden
- [ ] Images/fonts optimized
- [ ] Heavy code lazy-loaded with fallback/reserved space
- [ ] No unnecessary dependency or bundle growth
- [ ] Requests debounced/cancelled/deduped where relevant
- [ ] Cleanup implemented for effects/animations/listeners
- [ ] Reduced-motion/mobile fallback handled
- [ ] Build/lint or measured checks reported honestly
