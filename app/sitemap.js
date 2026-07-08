import { SITE_URL } from "@/lib/site";
import { SOLUTIONS } from "@/lib/solutions";

/**
 * XML sitemap (Next.js file convention -> /sitemap.xml).
 *
 * URLs are built from SITE_URL, which is a TODO placeholder until the real
 * production domain is confirmed. The route/structure is correct now; only the
 * origin needs swapping (set NEXT_PUBLIC_SITE_URL or update lib/site.js).
 */
export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  ];

  const solutionRoutes = SOLUTIONS.map((solution) => ({
    path: solution.href,
    priority: 0.8,
    changeFrequency: "monthly",
  }));

  return [...staticRoutes, ...solutionRoutes].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
