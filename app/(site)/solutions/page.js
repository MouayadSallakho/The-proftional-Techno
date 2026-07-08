import SolutionsLanding from "@/components/solutions/SolutionsLanding";
import { SOLUTIONS } from "@/lib/solutions";
import { en } from "@/locales/en";
import {
  breadcrumbSchema,
  solutionsItemListSchema,
  jsonLdString,
} from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

// Server Component so it can export route-level metadata + structured data.
// The translated, interactive UI lives in the <SolutionsLanding /> client
// island (it consumes the language context). SSR metadata is English until the
// deferred /en /ar routing lands — see the SEO report.
export const metadata = {
  title: {
    absolute: "Solutions — One Platform, Five Disciplines | Techno Solutions",
  },
  description:
    "Software, solar energy, cybersecurity, smart infrastructure, and design — five specialized lines delivered by one accountable team. Explore Techno Solutions.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/solutions",
    title: "Solutions — One Platform, Five Disciplines",
    description:
      "Software, solar energy, cybersecurity, smart infrastructure, and design — five specialized lines, one delivery standard.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techno Solutions — One Platform, Five Disciplines",
    description:
      "Software, solar energy, cybersecurity, smart infrastructure, and design — five specialized lines, one delivery standard.",
  },
};

export default function SolutionsPage() {
  const itemList = solutionsItemListSchema(
    SOLUTIONS.map((solution) => ({
      name: en.header.solutionItems[solution.id],
      path: solution.href,
    }))
  );
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(itemList) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <SolutionsLanding />
    </>
  );
}
