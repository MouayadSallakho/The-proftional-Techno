/**
 * Card — surface primitive for cards/panels (token-driven, RTL-safe).
 *
 * Variants:
 *   "default"     static surface panel
 *   "interactive" adds hover lift + accent edge (use for linked/clickable cards)
 *   "outline"     transparent with hairline border
 *
 * `accent` (bool) tints the top edge with the active accent channel — pairs
 * with a [data-solution] wrapper. No hooks: usable from Server/Client alike.
 */

import styles from "./Card.module.css";

const VARIANT = {
  default: styles.default,
  interactive: styles.interactive,
  outline: styles.outline,
};

export default function Card({
  as: Tag = "div",
  variant = "default",
  accent = false,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    styles.card,
    VARIANT[variant] || styles.default,
    accent ? styles.accentEdge : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
