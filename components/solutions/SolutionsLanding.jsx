"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/Section";
import ContactBand from "@/components/sections/home/ContactBand";
import SolutionsGrid from "./SolutionsGrid";
import SolutionGlyph from "./SolutionGlyph";
import { SOLUTIONS } from "@/lib/solutions";
import { whatsappHref } from "@/lib/nav";
import styles from "./SolutionsLanding.module.css";

/**
 * SolutionsLanding — the /solutions overview. Premium dark, config-driven:
 * a positioning hero ("one platform, five disciplines") with a code-generated
 * disciplines rail, the five solution cards (SolutionsGrid), a "why one
 * platform" value section, and the shared contact CTA. All copy is bilingual
 * (t.solutionsUI / solutionsList / header.solutionItems); no raster banners.
 *
 * Renders sections only — the (site) layout owns <header>/<main>/<footer>.
 */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SolutionsLanding() {
  const { t, isArabic } = useLanguage();
  const ui = t.solutionsUI;

  return (
    <div
      className={styles.page}
      data-theme="dark"
      data-dark-canvas
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="solutions-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {t.solutionsSection.label}
            </span>
            <h1 id="solutions-title" className={styles.title}>
              {ui.eyebrow}
            </h1>
            <p className={styles.lead}>{ui.title}</p>
            <p className={styles.subtitle}>{ui.subtitle}</p>
            <div className={styles.actions}>
              <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
                {ui.primaryCta}
              </Button>
              <Button href={whatsappHref()} variant="secondary" size="lg">
                WhatsApp
              </Button>
            </div>
          </div>

          {/* Code-generated preview of the five lines (decorative). */}
          <ul className={styles.rail} aria-hidden="true">
            {SOLUTIONS.map((solution) => (
              <li key={solution.id} className={styles.railItem} data-solution={solution.accent}>
                <span className={styles.railGlyph}>
                  <SolutionGlyph name={solution.glyph} size={24} />
                </span>
                <span className={styles.railName}>{t.header.solutionItems[solution.id]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The five disciplines ---------- */}
      <section className={styles.section} aria-labelledby="solutions-cards-title">
        <div className={styles.sectionInner}>
          <SectionHeader
            id="solutions-cards-title"
            eyebrow={ui.cardsEyebrow}
            title={ui.cardsTitle}
            description={ui.cardsSubtitle}
          />
          <SolutionsGrid solutions={SOLUTIONS} />
        </div>
      </section>

      {/* ---------- Why one platform ---------- */}
      <section className={styles.value} aria-labelledby="solutions-value-title">
        <div className={styles.sectionInner}>
          <SectionHeader
            id="solutions-value-title"
            eyebrow={ui.valueEyebrow}
            title={ui.valueTitle}
          />
          <div className={styles.valueGrid}>
            {ui.valuePoints.map((point, index) => (
              <Reveal key={index} as="article" className={styles.valueCard} delay={index * 0.05} y={18}>
                <span className={styles.valueNum}>{String(index + 1).padStart(2, "0")}</span>
                <h3 className={styles.valueCardTitle}>{point.title}</h3>
                <p className={styles.valueText}>{point.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Shared contact CTA ---------- */}
      <ContactBand />
    </div>
  );
}
