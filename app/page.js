import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BrandSystemIntro from "@/components/intro/BrandSystemIntro";
import HomeHero from "@/components/sections/home/HomeHero";
import PartnersStrip from "@/components/sections/home/PartnersStrip";
import SolutionsOverview from "@/components/sections/home/SolutionsOverview";
import IndustriesGrid from "@/components/sections/home/IndustriesGrid";
import WhyUs from "@/components/sections/home/WhyUs";
import StatsBand from "@/components/sections/home/StatsBand";
import ProjectsTeaser from "@/components/sections/home/ProjectsTeaser";
import FaqSection from "@/components/sections/home/FaqSection";
import ContactBand from "@/components/sections/home/ContactBand";
import { SITE_NAME } from "@/lib/site";
import { organizationSchema, webSiteSchema, jsonLdString } from "@/lib/seo";
import styles from "./page.module.css";

// Home stays a Server Component so it can export metadata + JSON-LD; the
// interactive, translated sections below are client islands (they consume the
// language context). Content is server-rendered for SEO; motion only enhances.
//
// NOTE: openGraph.url uses the canonical path; the absolute origin resolves via
// metadataBase (lib/site.js), which is a TODO placeholder until the real domain
// is confirmed. og:image / twitter:image are auto-supplied by app/opengraph-image.js.
export const metadata = {
  title: {
    absolute: "Techno Solutions — Digital, Energy, Cyber & Smart Systems",
  },
  description:
    "Techno Solutions is a regional technology group delivering software, solar energy, cybersecurity, smart infrastructure, and design — one platform, five disciplines.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: "Techno Solutions — Digital, Energy, Cyber & Smart Systems",
    description:
      "A regional technology group delivering software, solar energy, cybersecurity, smart infrastructure, and design.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techno Solutions — Enterprise Technology Solutions",
    description:
      "Software, solar energy, cybersecurity, smart infrastructure, and design — one platform, five disciplines.",
  },
};

export default function Home() {
  return (
    <div className={styles.home} data-theme="dark" data-dark-canvas>
      {/* Structured data (trusted, static; "<" escaped in jsonLdString). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(organizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(webSiteSchema()) }}
      />

      {/* Cinematic brand reveal (Home only, replays on every open/refresh).
          Rendered inline so it is server-rendered and paints on the first frame
          (no content flash); the Home content below stays server-rendered for
          SEO, and a CSS auto-hide keeps it safe with JS disabled. */}
      <BrandSystemIntro />

      <SiteHeader />

      <main id="main-content">
        <HomeHero />
        <PartnersStrip />
        <SolutionsOverview />
        <IndustriesGrid />
        <WhyUs />
        <StatsBand />
        <ProjectsTeaser />
        <FaqSection />
        <ContactBand />
      </main>

      <SiteFooter />
    </div>
  );
}
