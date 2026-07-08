import ContactView from "@/components/sections/contact/ContactView";
import {
  organizationSchema,
  breadcrumbSchema,
  jsonLdString,
} from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

// Server Component so it can export route-level metadata + structured data.
// The interactive, translated contact UI (methods, offices, mailto/WhatsApp
// inquiry composer) lives in the <ContactView /> client island. SSR metadata is
// English until the deferred /en /ar routing lands (see SEO report).
export const metadata = {
  title: "Contact — Get in Touch",
  description:
    "Reach Techno Solutions by email, phone, or WhatsApp — with offices in Syria, the UAE, and Iraq. Let’s discuss your software, energy, cybersecurity, smart, or design project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/contact",
    title: `Contact — Get in Touch | ${SITE_NAME}`,
    description:
      "Email, phone, and WhatsApp — with offices in Syria, the UAE, and Iraq. Let’s discuss your project.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${SITE_NAME}`,
    description:
      "Reach us by email, phone, or WhatsApp — offices in Syria, the UAE, and Iraq.",
  },
};

export default function ContactPage() {
  const organization = organizationSchema();
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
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
      <ContactView />
    </>
  );
}
