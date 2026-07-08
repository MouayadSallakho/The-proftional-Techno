"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./SolutionsOverview.module.css";

export default function SolutionsOverview() {
  const { t, isArabic } = useLanguage();

  // Build from the config; use header.solutionItems for CONSISTENT names
  // (avoids the "Graph"/"Graphic" inconsistency in solutionsSection), and pull
  // a couple of feature hints from solutionsList.
  const cards = SOLUTIONS.map((solution, index) => {
    const listItem = t.solutionsList.items.find((item) => item.id === solution.id);
    return {
      ...solution,
      number: String(index + 1).padStart(2, "0"),
      title: t.header.solutionItems[solution.id],
      features: (listItem?.features || []).slice(0, 3),
    };
  });

  return (
    <section
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-solutions-title"
    >
      <div className={styles.inner}>
        <SectionHeader
          id="home-solutions-title"
          eyebrow={t.solutionsSection.label}
          title={t.solutionsSection.title}
          description={t.solutionsSection.subtitle}
        />

        <div className={styles.grid}>
          {cards.map((card, index) => (
            <Reveal key={card.id} as="div" delay={index * 0.05} y={20}>
              <Link
                href={card.href}
                className={styles.card}
                data-solution={card.accent}
                aria-label={`${t.solutionsList.ariaLabelPrefix} ${card.title}`}
              >
                <span className={styles.accentBar} aria-hidden="true" />
                <div className={styles.cardTop}>
                  <span className={styles.number}>{card.number}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{card.title}</h3>

                <ul className={styles.features}>
                  {card.features.map((feature, i) => (
                    <li key={`${card.id}-${i}`}>{feature}</li>
                  ))}
                </ul>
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
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className={styles.arrowSvg}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
