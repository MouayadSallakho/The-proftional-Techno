/**
 * Navigation + footer link configuration.
 *
 * Routes and structure live here; labels are resolved from the locale files by
 * the consuming component (e.g. t.header.links[key]) so nothing is duplicated
 * or hardcoded. No invented routes — every href matches an existing page.
 */

/**
 * Primary site navigation. `key` maps to t.header.links[key].
 * `hasSolutionsMenu` marks the item that expands the SOLUTIONS dropdown.
 */
export const PRIMARY_NAV = [
  { key: "home", href: "/" },
  { key: "solutions", href: "/solutions", hasSolutionsMenu: true },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
  { key: "about", href: "/about-us" },
];

/** Footer quick links. `key` maps to t.footer.links[key]. */
export const FOOTER_LINKS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about-us" },
  { key: "solutions", href: "/solutions" },
  { key: "contact", href: "/contact" },
];

/**
 * Social links — real, verified URLs only. `key` maps to t.footer.social[key].
 * The previous footer's placeholder "/" social link is intentionally dropped
 * (it was a dead external link). Add more only when real URLs are confirmed.
 */
export const SOCIAL_LINKS = [
  {
    key: "instagram",
    href: "https://www.instagram.com/tchno_solutions?igsh=aHFjNG9oNHR1MW04",
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/company/techno-solutions-sy/",
  },
];

/**
 * Primary contact endpoints (safe, no backend). Values mirror the locale
 * contact data; helpers below build tel:/mailto:/wa.me deep links.
 */
export const CONTACT = {
  email: "contact@tchnosolutions.sy",
  phone: "+963949612992",
  phoneDisplay: "+963 949 612 992",
  whatsapp: "963949612992",
  mapsQuery: "Sangaqdar, Damascus, Syria",
};

export const telHref = (phone = CONTACT.phone) => `tel:${phone.replace(/\s+/g, "")}`;

export const mailtoHref = (email = CONTACT.email, subject, body) => {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return params.length ? `mailto:${email}?${params.join("&")}` : `mailto:${email}`;
};

export const whatsappHref = (message) =>
  `https://wa.me/${CONTACT.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const mapsSearchHref = (query = CONTACT.mapsQuery) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
