import ProjectsView from "@/components/sections/projects/ProjectsView";
import { breadcrumbSchema, jsonLdString } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

// Server Component so it can export route-level metadata + structured data.
// The translated, interactive UI lives in the <ProjectsView /> client island.
// SSR metadata is English until the deferred /en /ar routing lands (see SEO report).
//
// No project-specific structured data (CreativeWork/Project/CaseStudy/Review/
// AggregateRating) is emitted: there is no confirmed factual project dataset, so
// adding it would be fabricated. Only a factual BreadcrumbList is used.
export const metadata = {
  title: "Projects — Selected Work",
  description:
    "Techno Solutions delivers work across software, energy, cybersecurity, smart infrastructure, and design. A curated case-study library is being prepared — explore our capabilities or request relevant examples.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/projects",
    title: `Projects — Selected Work | ${SITE_NAME}`,
    description:
      "Work across software, energy, cybersecurity, smart infrastructure, and design. Curated case studies coming soon — explore capabilities or request examples.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${SITE_NAME}`,
    description:
      "Work across five disciplines. Curated case studies coming soon — explore capabilities or request relevant examples.",
  },
};

export default function ProjectsPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <ProjectsView />
    </>
  );
}
