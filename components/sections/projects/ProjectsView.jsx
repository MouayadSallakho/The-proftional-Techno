"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/Section";
import ContactBand from "@/components/sections/home/ContactBand";
import SolutionsGrid from "@/components/solutions/SolutionsGrid";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./ProjectsView.module.css";

/**
 * ProjectsView — the redesigned /projects content (client island).
 *
 * HONEST BY DESIGN: there is no confirmed real case-study dataset, so this page
 * invents NO clients, projects, screenshots, logos, testimonials, metrics, or
 * dates. It communicates that a curated case-study library is being prepared,
 * shows the real solution disciplines as capability categories (linking to the
 * real /solutions pages), reuses the site's existing aggregate stats, and routes
 * business leads to /contact to request relevant examples.
 *
 * Premium dark, brand-accent, reduced-motion-safe. The (site) layout owns
 * <header>/<main>/<footer>, so this renders sections only.
 */

// Hero credibility row: Projects · Happy Clients · Countries (reused real stats).
const TRUST_STAT_INDEXES = [0, 2, 4];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Decorative overlapping-frames emblem ("portfolio in preparation"). aria-hidden.
function FramesEmblem() {
  return (
    <svg viewBox="0 0 64 64" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="15" width="31" height="23" rx="3" />
      <rect x="24" y="26" width="31" height="23" rx="3" />
      <path d="M15 22h13M15 27h9" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export default function ProjectsView() {
  const { t, isArabic } = useLanguage();
  const page = t.projectsPage;
  const ui = page.ui;
  const sol = t.solutionsUI;
  const trustStats = TRUST_STAT_INDEXES
    .map((i) => t.aboutUsPage.stats.items[i])
    .filter(Boolean);

  return (
    <div
      className={styles.page}
      data-theme="dark"
      data-dark-canvas
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="projects-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {page.hero.tag}
            </span>
            <span className={styles.badge}>{page.status.badge}</span>
            <h1 id="projects-title" className={styles.title}>
              {page.hero.titleLine1} <span className={styles.titleAccent}>{page.hero.titleLine2}</span>
            </h1>
            <p className={styles.subtitle}>{ui.heroSubtitle}</p>

            <div className={styles.actions}>
              <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
                {ui.requestExamples}
              </Button>
              <Button href="/solutions" variant="secondary" size="lg">
                {ui.solutionsCta}
              </Button>
            </div>

            <dl className={styles.trust}>
              {trustStats.map((stat, index) => (
                <div key={index} className={styles.trustItem}>
                  <dt className={styles.trustValue}>{stat.number}</dt>
                  <dd className={styles.trustLabel}>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.emblemFrame}>
              <span className={`${styles.tick} ${styles.tickTL}`} />
              <span className={`${styles.tick} ${styles.tickTR}`} />
              <span className={`${styles.tick} ${styles.tickBL}`} />
              <span className={`${styles.tick} ${styles.tickBR}`} />
              <span className={styles.emblemHalo} />
              <span className={styles.emblemRing} />
              <span className={styles.emblemMark}>
                <FramesEmblem />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Capability categories (real solution lines, not case studies) ---------- */}
      <section className={styles.band} aria-labelledby="projects-capabilities-title">
        <div className={styles.sectionInner}>
          <SectionHeader
            id="projects-capabilities-title"
            eyebrow={sol.cardsEyebrow}
            title={sol.cardsTitle}
            description={sol.cardsSubtitle}
          />
          <SolutionsGrid solutions={SOLUTIONS} />
        </div>
      </section>

      {/* ---------- Honest "case studies being curated" panel ---------- */}
      <section className={styles.curated} aria-labelledby="curated-title">
        <div className={styles.sectionInner}>
          <Reveal className={styles.curatedCard} y={18}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {ui.curatedLabel}
            </span>
            <h2 id="curated-title" className={styles.curatedTitle}>
              {page.status.title}
            </h2>
            <p className={styles.curatedText}>{page.status.description}</p>
            <div className={styles.curatedActions}>
              <Button href="/contact" variant="primary" size="md" iconEnd={<ArrowIcon />}>
                {ui.requestExamples}
              </Button>
              <Link href="/about-us" className={styles.textLink}>
                {ui.aboutCta}
                <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Shared contact CTA ---------- */}
      <ContactBand />
    </div>
  );
}
