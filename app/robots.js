import { SITE_URL } from "@/lib/site";

/**
 * robots.txt (Next.js file convention -> /robots.txt).
 *
 * Allows all crawling and points to the sitemap. The sitemap URL uses
 * SITE_URL, a TODO placeholder until the real domain is confirmed.
 */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
