"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./ProjectsTeaser.module.css";

/**
 * Projects — revived from hidden bilingual content, curated to one card per
 * solution line. Uses accent gradient visuals instead of the missing
 * last_*_Home.WEBP images. Links to the existing /projects route.
 */
export default function ProjectsTeaser() {
  const { t, isArabic } = useLanguage();
  const items = (t.projects.items || []).map((item, index) => ({
    ...item,
    accent: SOLUTIONS[index % SOLUTIONS.length].accent,
  }));

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-projects-title"
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <SectionHeader
            id="home-projects-title"
            eyebrow={t.projects.label}
            title={t.projects.title}
          />
          <Link href="/projects" className={styles.viewAll}>
            {t.projects.viewAll}
            <span className={styles.viewAllArrow} aria-hidden="true">
              <ArrowIcon />
            </span>
          </Link>
        </div>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.id} as="div" delay={index * 0.05} y={20}>
              <Link
                href="/projects"
                className={styles.card}
                data-solution={item.accent}
                aria-label={item.title}
              >
                <span className={styles.thumb} aria-hidden="true">
                  <span className={styles.thumbGlyph}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <span className={styles.date}>{item.date}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true" className={styles.arrowSvg}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
