import Link from "next/link";
import SolutionGlyph from "./SolutionGlyph";
import styles from "./SolutionCard.module.css";

/**
 * SolutionCard — one accent-themed link card for a solution line.
 *
 * Shared by the /solutions landing grid and the detail-page cross-navigation,
 * so the five lines look identical everywhere (one platform, one system). All
 * text is passed in from the locale by the caller; `solution` is the static
 * config entry (href/accent/glyph). Presentational (no hooks).
 */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SolutionCard({
  solution,
  number,
  title,
  features = [],
  exploreLabel,
  ariaLabelPrefix,
}) {
  return (
    <Link
      href={solution.href}
      className={styles.card}
      data-solution={solution.accent}
      aria-label={`${ariaLabelPrefix} ${title}`}
    >
      <span className={styles.accentBar} aria-hidden="true" />
      <span className={styles.glow} aria-hidden="true" />

      <div className={styles.top}>
        <span className={styles.glyph} aria-hidden="true">
          <SolutionGlyph name={solution.glyph} size={28} />
        </span>
        <span className={styles.number}>{number}</span>
      </div>

      <h3 className={styles.title}>{title}</h3>

      {features.length > 0 ? (
        <ul className={styles.features}>
          {features.map((feature, index) => (
            <li key={`${solution.id}-${index}`}>{feature}</li>
          ))}
        </ul>
      ) : null}

      <span className={styles.explore}>
        {exploreLabel}
        <span className={styles.arrow} aria-hidden="true">
          <ArrowIcon />
        </span>
      </span>
    </Link>
  );
}
