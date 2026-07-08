/**
 * SEO helpers — JSON-LD structured data builders.
 *
 * All URLs derive from SITE_URL (lib/site.js), which is a TODO placeholder
 * until the real production domain is provided. The data below is factual and
 * static (name, socials, phone, email, region) — no invented claims.
 *
 * NOTE: contact/address use the reliable, already-published company data
 * (footer + contact section). We use Organization (safe) rather than
 * LocalBusiness, since we do not have verified geo-coordinates/opening hours.
 */

import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import { SOCIAL_LINKS, CONTACT } from "@/lib/nav";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/MMainLogo.png`,
    description: SITE_DESCRIPTION,
    sameAs: SOCIAL_LINKS.map((social) => social.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.phone,
        email: CONTACT.email,
        contactType: "customer service",
        areaServed: ["SY", "AE", "IQ"],
        availableLanguage: ["en", "ar"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sangaqdar",
      addressLocality: "Damascus",
      addressCountry: "SY",
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ["en", "ar"],
  };
}

/** Absolute URL from an app path ("/solutions" -> SITE_URL + "/solutions"). */
function absoluteUrl(path) {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * BreadcrumbList from an ordered list of { name, path } crumbs.
 * URLs derive from SITE_URL (placeholder until the real domain is set).
 */
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Service schema for a single solution line — factual (name/description/URL),
 * provided by the Organization, in the regions we actually serve.
 */
export function solutionServiceSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: ["SY", "AE", "IQ"],
    availableLanguage: ["en", "ar"],
  };
}

/**
 * ItemList of the solution lines for the /solutions collection page.
 * `solutions` is [{ name, path }] in display order.
 */
export function solutionsItemListSchema(solutions) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Solutions`,
    itemListElement: solutions.map((solution, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: solution.name,
      url: absoluteUrl(solution.path),
    })),
  };
}

/**
 * Serialize a schema object for safe embedding in a <script type="application/
 * ld+json"> tag. The data is trusted/static, but we still escape "<" so a
 * stray "</script>" in any future value can never break out of the tag.
 */
export function jsonLdString(schema) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
