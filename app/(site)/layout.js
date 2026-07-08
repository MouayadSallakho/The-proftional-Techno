import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

/**
 * Shared chrome for all public inner routes.
 *
 * `(site)` is a Next.js route group: it groups these routes under one layout
 * WITHOUT changing any URL (e.g. app/(site)/about-us -> /about-us). This is the
 * single place the new SiteHeader/SiteFooter are attached for inner pages, so
 * each page no longer renders (and duplicates) its own legacy header/footer.
 *
 * This stays a Server Component — SiteHeader/SiteFooter are client islands that
 * read the language context provided by the root AppProviders, and <main> owns
 * the page's primary landmark. Home (/) is intentionally NOT in this group: it
 * keeps its own inline chrome + dark canvas + page-specific metadata/JSON-LD.
 */
export default function SiteLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
