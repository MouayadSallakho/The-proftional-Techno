/**
 * Container — max-width wrapper with fluid inline padding (token-driven).
 *
 * Scoped class name (not Bootstrap's global `.container`) to avoid collisions
 * while Bootstrap stays installed. RTL-safe via logical padding. No hooks, so
 * it is usable from Server and Client Components.
 *
 * Props: as (element, default "div"), size ("default" | "narrow" | "wide"),
 *        className, children.
 */

import styles from "./Container.module.css";

const SIZE = {
  default: "",
  narrow: styles.narrow,
  wide: styles.wide,
};

export default function Container({
  as: Tag = "div",
  size = "default",
  className = "",
  children,
  ...rest
}) {
  const classes = [styles.container, SIZE[size] || "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
