/**
 * Button — shared CTA primitive (token-driven, RTL-safe, a11y-first).
 *
 * Polymorphic: renders the right element for the job so links stay links and
 * actions stay buttons (standards: real buttons for actions, links for nav):
 *   - href="/path"                -> next/link (internal navigation)
 *   - href="https://..." | "//..."-> <a target="_blank" rel="noopener noreferrer">
 *   - href="mailto:|tel:|https://wa.me/..." -> <a> (safe external actions; no fake submit)
 *   - no href                     -> <button type> (onClick actions, forms)
 *
 * No "use client": this is a presentational primitive with no hooks, so it is
 * usable from Server Components (nav links) and Client Components (onClick)
 * alike. Icons are passed as nodes (no icon library coupling here).
 *
 * Props:
 *   variant  "primary" | "secondary" | "ghost" | "link"  (default "primary")
 *   size     "sm" | "md" | "lg"                            (default "md")
 *   href     when set, renders a link/anchor as described above
 *   external force external-anchor behavior for an http href
 *   type     button type when no href                       (default "button")
 *   iconStart / iconEnd  optional leading/trailing node (inline-start/end)
 *   loading  shows busy state, disables interaction
 *   className extra classes
 */

import Link from "next/link";
import styles from "./Button.module.css";

const VARIANT = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
  link: styles.link,
};

const SIZE = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

function isHttpExternal(href) {
  return /^(https?:)?\/\//i.test(href);
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  external = false,
  type = "button",
  iconStart,
  iconEnd,
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    styles.btn,
    VARIANT[variant] || styles.primary,
    SIZE[size] || styles.md,
    loading ? styles.loading : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {iconStart ? (
        <span className={styles.icon} aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
      {iconEnd ? (
        <span className={styles.icon} aria-hidden="true">
          {iconEnd}
        </span>
      ) : null}
    </>
  );

  if (href) {
    const treatAsExternal = external || isHttpExternal(href);
    const isSchemeLink = /^(mailto:|tel:|sms:)/i.test(href);

    // Internal app route -> next/link
    if (!treatAsExternal && !isSchemeLink) {
      return (
        <Link href={href} className={classes} aria-disabled={disabled || undefined} {...rest}>
          {content}
        </Link>
      );
    }

    // External http(s) -> safe new-tab anchor; scheme links -> plain anchor
    const externalProps = treatAsExternal
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};

    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
