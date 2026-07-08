import { Tajawal, Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/tokens.css";
import "./globals.css";
import BootstrapClient from "./BootstrapClient";
import AppProviders from "@/providers/AppProviders";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

// NOTE: metadataBase/OG url use SITE_URL, which is a TODO placeholder until a
// real domain (or NEXT_PUBLIC_SITE_URL) is provided — see lib/site.js (R7).
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Techno Solutions",
    "technology solutions",
    "digital solutions",
    "smart solutions",
    "cyber solutions",
    "business solutions",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_NAME,
    description:
      "Innovative digital, smart, cyber, and business technology solutions.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Innovative digital, smart, cyber, and business technology solutions.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${tajawal.variable}`}>
        <AppProviders>
          <BootstrapClient />
          <ClientLayoutWrapper
            englishFont="font-english"
            arabicFont="font-arabic"
          >
            {children}
          </ClientLayoutWrapper>
        </AppProviders>
      </body>
    </html>
  );
}