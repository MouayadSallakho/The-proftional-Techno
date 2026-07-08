import AboutView from "@/components/sections/about/AboutView";
import {
  organizationSchema,
  breadcrumbSchema,
  jsonLdString,
} from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

// Server Component so it can export route-level metadata + structured data.
// The translated, interactive UI lives in the <AboutView /> client island.
// SSR metadata is English until the deferred /en /ar routing lands (see SEO report).
export const metadata = {
  title: "About — Regional Enterprise Technology Group",
  description:
    "Techno Solutions is a regional enterprise technology group founded in Damascus in 2012 — delivering software, solar energy, cybersecurity, smart infrastructure, and design across the region.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/about-us",
    title: `About — Regional Enterprise Technology Group | ${SITE_NAME}`,
    description:
      "A regional technology group founded in Damascus in 2012, delivering software, energy, cybersecurity, smart infrastructure, and design.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${SITE_NAME}`,
    description:
      "A regional enterprise technology group — software, energy, cybersecurity, smart infrastructure, and design since 2012.",
  },
};

export default function AboutUsPage() {
  const organization = organizationSchema();
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <AboutView />
    </>
  );
}
