"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/Section";
import ContactBand from "@/components/sections/home/ContactBand";
import SolutionsGrid from "@/components/solutions/SolutionsGrid";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./AboutView.module.css";

/**
 * AboutView — the redesigned /about-us content (client island).
 *
 * Premium dark, brand-accent, reduced-motion-safe. Revives all existing
 * bilingual About content (hero, founding story, vision/mission, pillars,
 * stats) and adds a "what we cover" disciplines section (reusing SolutionsGrid)
 * plus the shared contact CTA. The previously-broken `about-legacy.png` raster
 * is dropped in favour of code-generated vector visuals.
 *
 * The parent (site) layout owns <header>/<main>/<footer>, so this renders
 * sections only (no duplicate chrome, no nested main). Dark canvas + brand
 * accent via data-theme / data-dark-canvas (tokens.css).
 */

// Hero credibility row: Projects · Happy Clients · Countries.
const HERO_STAT_INDEXES = [0, 2, 4];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Decorative layered-stack emblem ("integrated ecosystems"). aria-hidden.
function StackEmblem() {
  return (
    <svg viewBox="0 0 64 64" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 6 58 19 32 32 6 19z" />
      <path d="M6 32 32 45 58 32" />
      <path d="M6 45 32 58 58 45" />
    </svg>
  );
}

export default function AboutView() {
  const { t, isArabic } = useLanguage();
  const page = t.aboutUsPage;
  const sol = t.solutionsUI;
  const heroStats = HERO_STAT_INDEXES.map((i) => page.stats.items[i]).filter(Boolean);

  return (
    <div
      className={styles.page}
      data-theme="dark"
      data-dark-canvas
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {page.hero.label}
            </span>
            <h1 id="about-title" className={styles.title}>
              {page.hero.title}
            </h1>
            <p className={styles.subtitle}>{page.hero.subtitle}</p>

            <div className={styles.actions}>
              <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
                {t.hero.contactCta}
              </Button>
              <Button href="/solutions" variant="secondary" size="lg">
                {page.ui.solutionsCta}
              </Button>
            </div>

            <dl className={styles.trust}>
              {heroStats.map((stat, index) => (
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
                <StackEmblem />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Founding story ---------- */}
      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.storyInner}>
          <Reveal>
            <h2 id="story-title" className={styles.storyEyebrow}>
              {page.legacy.label}
            </h2>
            <blockquote className={styles.quote}>{page.legacy.quote}</blockquote>
            <Link href="/projects" className={styles.inlineLink}>
              {page.ui.projectsCta}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Vision & Mission ---------- */}
      <section className={styles.band} aria-labelledby="vm-title">
        <div className={styles.sectionInner}>
          <h2 id="vm-title" className={styles.sectionHeading}>
            <span className={styles.headingLine} aria-hidden="true" />
            {page.visionMission.label}
          </h2>
          <div className={styles.vmGrid}>
            {page.visionMission.items.map((item) => (
              <Reveal key={item.number} as="article" className={styles.vmCard} y={18}>
                <span className={styles.vmNumber}>{item.number}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Core pillars ---------- */}
      <section className={styles.band} aria-labelledby="pillars-title">
        <div className={styles.sectionInner}>
          <h2 id="pillars-title" className={styles.sectionHeading}>
            <span className={styles.headingLine} aria-hidden="true" />
            {page.pillars.label}
          </h2>
          <div className={styles.pillarsGrid}>
            {page.pillars.items.map((item, index) => (
              <Reveal key={item.number} as="article" className={styles.pillarCard} delay={index * 0.05} y={18}>
                <span className={styles.pillarNumber}>{item.number}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className={styles.stats} aria-labelledby="stats-title">
        <div className={styles.sectionInner}>
          <h2 id="stats-title" className={styles.statsHeading}>
            {page.stats.label}
          </h2>
          <dl className={styles.statsGrid}>
            {page.stats.items.map((item) => (
              <div key={item.label} className={styles.statItem}>
                <dt className={styles.statValue}>{item.number}</dt>
                <dd className={styles.statLabel}>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- What we cover (disciplines) ---------- */}
      <section className={styles.band} aria-labelledby="about-disciplines-title">
        <div className={styles.sectionInner}>
          <SectionHeader
            id="about-disciplines-title"
            eyebrow={sol.cardsEyebrow}
            title={sol.cardsTitle}
            description={sol.cardsSubtitle}
          />
          <SolutionsGrid solutions={SOLUTIONS} />
        </div>
      </section>

      {/* ---------- Shared contact CTA ---------- */}
      <ContactBand />
    </div>
  );
}
