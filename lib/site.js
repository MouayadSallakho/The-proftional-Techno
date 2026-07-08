/**
 * Central site configuration.
 *
 * Phase 3A: extracted so metadata, canonical URLs, and (later) Open Graph /
 * sitemap / robots read from one place instead of hardcoded literals.
 *
 * DOMAIN IS A PLACEHOLDER ON PURPOSE. Per the approved plan (R7), we do not
 * invent a domain. `SITE_URL` resolves in this order:
 *   1. process.env.NEXT_PUBLIC_SITE_URL  (set this in the deploy environment)
 *   2. the TODO placeholder below
 *
 * TODO(domain): replace SITE_URL_PLACEHOLDER with the real production origin,
 * or provide NEXT_PUBLIC_SITE_URL. Env var contract:
 *   name:    NEXT_PUBLIC_SITE_URL
 *   purpose: absolute origin for metadataBase / canonical / OG / sitemap
 *   example: https://www.tchnosolutions.sy
 *   envs:    production (required), preview/staging (optional), dev (optional)
 */

const SITE_URL_PLACEHOLDER = "https://your-domain.com"; // TODO(domain): replace

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL_PLACEHOLDER;

/** True until a real domain is configured — useful for conditional SEO later. */
export const IS_PLACEHOLDER_DOMAIN = SITE_URL === SITE_URL_PLACEHOLDER;

export const SITE_NAME = "Techno Solutions";

export const SITE_DESCRIPTION =
  "Techno Solutions provides innovative digital, smart, cyber, and business technology solutions for modern organizations.";

/** Default locale reflected in SSR metadata. Route-based /en /ar is deferred. */
export const DEFAULT_LOCALE = "en";
