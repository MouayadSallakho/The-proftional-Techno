/**
 * Solution metadata — single source of truth for the five solution lines.
 *
 * Holds only STATIC, non-translatable metadata:
 *   - slug/route/accent channel
 *   - `pageKey`        locale key for that page's hero copy (t[pageKey].hero)
 *   - `accordionSource`locale key consumed by the generic MainAccordion (t[...])
 *   - `glyph`          which vector glyph SolutionGlyph draws (no raster assets)
 *   - `seo`            English SSR metadata (title/description). Metadata is
 *                      English-only until locale routing lands — see the SEO
 *                      report. This is factual copy derived from solutionsList,
 *                      NOT invented claims, and lives here so each route stays a
 *                      Server Component that can export unique metadata.
 *
 * User-facing translated labels stay in the locale files (t.header.solutionItems[id],
 * t.solutionsList, t[pageKey].hero, t.solutionsUI, ...), so this config never
 * duplicates translated text. `accent` maps to the [data-solution="..."] channel
 * defined in styles/tokens.css.
 */

export const SOLUTIONS = [
  {
    id: "strato",
    href: "/solutions/strato-solutions",
    accent: "strato",
    pageKey: "stratoPage",
    accordionSource: "mainAccordion",
    glyph: "code",
    seo: {
      title: "Strato Solutions — Software & ERP Development",
      description:
        "Custom web and application development, UI/UX product design, and comprehensive ERP systems that power business growth. A discipline of Techno Solutions.",
    },
  },
  {
    id: "power",
    href: "/solutions/power-solutions",
    accent: "power",
    pageKey: "powerPage",
    accordionSource: "mainPowerAccordion",
    glyph: "power",
    seo: {
      title: "Power Solutions — Solar & Alternative Energy",
      description:
        "Solar energy, alternative energy, and integrated electrical solutions engineered for reliability and efficiency. A discipline of Techno Solutions.",
    },
  },
  {
    id: "cyber",
    href: "/solutions/cyber-solutions",
    accent: "cyber",
    pageKey: "cyberPage",
    accordionSource: "mainCyberAccordion",
    glyph: "shield",
    seo: {
      title: "Cyber Solutions — Security, Data Centers & Networks",
      description:
        "Cybersecurity, data-center infrastructure, and network management that keep your operations secure and available. A discipline of Techno Solutions.",
    },
  },
  {
    id: "smart",
    href: "/solutions/smart-solutions",
    accent: "smart",
    pageKey: "smartPage",
    accordionSource: "mainSmartAccordion",
    glyph: "smart",
    seo: {
      title: "Smart Solutions — Smart Buildings & Control",
      description:
        "Smart building control, interactive smart fountains, and intelligent monitoring and control systems for connected environments. A discipline of Techno Solutions.",
    },
  },
  {
    id: "graphic",
    href: "/solutions/graphic-solutions",
    accent: "graphic",
    pageKey: "graphicPage",
    accordionSource: "mainGraphicAccordion",
    glyph: "design",
    seo: {
      title: "Graphic Solutions — Brand & Marketing Design",
      description:
        "Brand identity, marketing, and advertising design that make your business look as capable as it is. A discipline of Techno Solutions.",
    },
  },
];

/** Look up a single solution by id. */
export function getSolution(id) {
  return SOLUTIONS.find((solution) => solution.id === id) || null;
}

/** Every solution except `id` (for cross-navigation between detail pages). */
export function getOtherSolutions(id) {
  return SOLUTIONS.filter((solution) => solution.id !== id);
}
