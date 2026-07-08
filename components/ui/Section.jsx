/**
 * Section + SectionHeader + Eyebrow — layout shells for page sections.
 *
 * `Section` provides consistent vertical rhythm (--section-y) and an optional
 * surface background. `SectionHeader` renders the standard eyebrow → heading →
 * description hierarchy used across the redesign. `Eyebrow` is the small
 * accent-tinted label with the "signal line" motif.
 *
 * All token-driven, RTL-safe (logical properties, text-align: start), no hooks
 * (usable from Server or Client Components). Heading level is configurable so
 * pages keep a correct one-<h1> outline.
 */

import styles from "./Section.module.css";

export function Eyebrow({ children, className = "" }) {
  return (
    <span className={`${styles.eyebrow} ${className}`.trim()}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: TitleTag = "h2",
  align = "start",
  id,
  className = "",
}) {
  const classes = [
    styles.header,
    align === "center" ? styles.center : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? (
        <TitleTag id={id} className={styles.title}>
          {title}
        </TitleTag>
      ) : null}
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  );
}

export default function Section({
  as: Tag = "section",
  surface = "transparent", // "transparent" | "surface" | "surface-2"
  className = "",
  children,
  ...rest
}) {
  const surfaceClass =
    surface === "surface"
      ? styles.surface
      : surface === "surface-2"
        ? styles.surface2
        : "";

  const classes = [styles.section, surfaceClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
