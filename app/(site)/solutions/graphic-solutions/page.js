import SolutionDetailTemplate from "@/components/solutions/SolutionDetailTemplate";
import { getSolution } from "@/lib/solutions";
import { en } from "@/locales/en";
import {
  breadcrumbSchema,
  solutionServiceSchema,
  jsonLdString,
} from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

const SOLUTION_ID = "graphic";
const solution = getSolution(SOLUTION_ID);

// Server Component: exports route-level metadata + structured data; the
// translated, accent-themed UI is the <SolutionDetailTemplate /> client island.
export const metadata = {
  title: solution.seo.title,
  description: solution.seo.description,
  alternates: { canonical: solution.href },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: solution.href,
    title: `${solution.seo.title} | ${SITE_NAME}`,
    description: solution.seo.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${solution.seo.title} | ${SITE_NAME}`,
    description: solution.seo.description,
  },
};

export default function GraphicSolutionsPage() {
  const name = en.header.solutionItems[SOLUTION_ID];
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name, path: solution.href },
  ]);
  const service = solutionServiceSchema({
    name,
    description: solution.seo.description,
    path: solution.href,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(service) }}
      />
      <SolutionDetailTemplate solutionId={SOLUTION_ID} />
    </>
  );
}
