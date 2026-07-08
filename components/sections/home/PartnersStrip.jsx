"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./PartnersStrip.module.css";

// Verified official partners — these are exactly the brands represented by the
// existing monochrome wordmark assets (public/images/brand1..6.png). Those grey
// logos render washed-out on light chips, so we present the names as
// high-contrast wordmarks instead. Brand names stay in Latin script in both
// locales (that is how these vendors are written worldwide). The image files
// are intentionally kept in the repo, just not rendered here.
const PARTNERS = ["Odoo", "Jinko", "Microsoft", "LONGi", "UniFi", "MikroTik"];

export default function PartnersStrip() {
  const { t } = useLanguage();
  // Duplicate the set so the CSS marquee can loop seamlessly.
  const track = [...PARTNERS, ...PARTNERS];

  return (
    <section className={styles.strip} aria-label={t.partners.title}>
      <div className={styles.inner}>
        <span className={styles.label}>{t.partners.label}</span>

        <div className={styles.viewport}>
          <ul className={styles.track}>
            {track.map((name, index) => (
              <li
                key={`${name}-${index}`}
                className={styles.item}
                aria-hidden={index >= PARTNERS.length}
              >
                <span className={styles.chip}>
                  <span className={styles.wordmark}>{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
