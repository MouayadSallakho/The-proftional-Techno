"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import MainAccordion from "@/components/mainAccordion/MainAccordion";
import ContactBand from "@/components/sections/home/ContactBand";
import SolutionGlyph from "./SolutionGlyph";
import SolutionsGrid from "./SolutionsGrid";
import { getSolution, getOtherSolutions } from "@/lib/solutions";
import { whatsappHref } from "@/lib/nav";
import styles from "./SolutionDetailTemplate.module.css";

/**
 * SolutionDetailTemplate — ONE reusable, config-driven template for all five
 * solution detail pages (no five near-identical page implementations).
 *
 * Given a solution id it reads the static config (accent/glyph/accordion) and
 * the bilingual locale copy (hero + solutionsList features + shared solutionsUI
 * labels), then renders a premium dark, accent-coded page:
 *   hero (vector visual, no raster) → reused MainAccordion "what we deliver"
 *   → cross-navigation to the other lines → shared contact CTA.
 *
 * Dark canvas + accent are set on the root via data-theme / data-solution /
 * data-dark-canvas (tokens.css). The parent (site) layout owns <header>/<main>/
 * <footer>, so this renders sections only (no duplicate chrome, no nested main).
 */
function ChevronBack() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SolutionDetailTemplate({ solutionId }) {
  const { t, isArabic } = useLanguage();
  const solution = getSolution(solutionId);

  if (!solution) return null;

  const hero = t[solution.pageKey].hero;
  const name = t.header.solutionItems[solution.id];
  const listItem = t.solutionsList.items.find((item) => item.id === solution.id);
  const features = listItem?.features || [];
  const others = getOtherSolutions(solution.id);
  const ui = t.solutionsUI;

  return (
    <div
      className={styles.page}
      data-theme="dark"
      data-solution={solution.accent}
      data-dark-canvas
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="solution-hero-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb">
              <Link href="/solutions" className={styles.breadcrumb}>
                <ChevronBack />
                <span>{hero.breadcrumb}</span>
              </Link>
            </nav>

            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {ui.detailEyebrow}
            </span>

            <h1 id="solution-hero-title" className={styles.title}>
              {name}
            </h1>

            <p className={styles.subtitle}>{hero.subtitle}</p>

            <div className={styles.actions}>
              <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
                {hero.cta}
              </Button>
              <Button href={whatsappHref()} variant="secondary" size="lg">
                WhatsApp
              </Button>
            </div>

            {features.length > 0 ? (
              <div className={styles.included}>
                <span className={styles.includedLabel}>{ui.detailFeaturesLabel}</span>
                <ul className={styles.chips}>
                  {features.map((feature, index) => (
                    <li key={index} className={styles.chip}>
                      <span className={styles.chipDot} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Code-generated accent visual (replaces the missing banner raster). */}
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.visualFrame}>
              <span className={`${styles.tick} ${styles.tickTL}`} />
              <span className={`${styles.tick} ${styles.tickTR}`} />
              <span className={`${styles.tick} ${styles.tickBL}`} />
              <span className={`${styles.tick} ${styles.tickBR}`} />
              <span className={styles.visualHalo} />
              <span className={styles.visualRing} />
              <span className={styles.visualGlyph}>
                <SolutionGlyph name={solution.glyph} size={112} strokeWidth={1.3} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we deliver (reused, content-rich accordion) ---------- */}
      <MainAccordion variant={solution.accent} source={solution.accordionSource} />

      {/* ---------- Cross-navigation to the other lines ---------- */}
      <section className={styles.others} aria-labelledby="other-solutions-title">
        <div className={styles.othersInner}>
          <div className={styles.othersHead}>
            <div>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                {ui.otherEyebrow}
              </span>
              <h2 id="other-solutions-title" className={styles.othersTitle}>
                {ui.otherTitle}
              </h2>
            </div>
            <Link href="/solutions" className={styles.backLink}>
              {ui.backToSolutions}
              <ArrowIcon />
            </Link>
          </div>

          <SolutionsGrid solutions={others} />
        </div>
      </section>

      {/* ---------- Shared contact CTA (no fake form) ---------- */}
      <ContactBand />
    </div>
  );
}
