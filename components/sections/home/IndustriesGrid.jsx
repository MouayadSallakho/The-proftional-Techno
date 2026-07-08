"use client";

import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/ui/Section";
import styles from "./IndustriesGrid.module.css";

/**
 * Industries — revived from previously-hidden bilingual content (16 items).
 * Presented as a curated, scannable chip grid with vector markers instead of
 * the missing Industries*.WEBP images (avoids broken paths).
 */
export default function IndustriesGrid() {
  const { t, isArabic } = useLanguage();
  const items = t.industries.items || [];

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-industries-title"
    >
      <div className={styles.inner}>
        <SectionHeader
          id="home-industries-title"
          eyebrow={t.industries.label}
          title={t.industries.title}
          description={t.industries.subtitle}
        />

        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.id} className={styles.chip}>
              <span className={styles.marker} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                  <path d="M12 3l9 5v8l-9 5-9-5V8l9-5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M12 3v18M3 8l9 5 9-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5" />
                </svg>
              </span>
              <span className={styles.chipTitle}>{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
