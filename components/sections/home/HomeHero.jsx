"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import styles from "./HomeHero.module.css";

// Heavy GSAP scene: client-only, loaded after first paint so it never blocks LCP.
const OrbitScene = dynamic(() => import("@/components/hero-section/OrbitScene"), {
  ssr: false,
  loading: () => <div className={styles.scenePoster} aria-hidden="true" />,
});

const BRAND_ACCENT = "#4d82f5";

// Credibility signals for decision-makers — pulled from existing localized
// stats (indices: Projects, Happy Clients, Countries). Static text = instant
// paint, no count-up in the hero.
const TRUST_STAT_INDEXES = [0, 2, 4];

export default function HomeHero() {
  const { t, isArabic } = useLanguage();
  const hero = t.hero;
  const trustStats = TRUST_STAT_INDEXES.map((i) => t.stats.items[i]).filter(Boolean);

  // Desktop + idle gating for the orbit scene (matches the existing pattern).
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px)");
    if (!mq.matches) return;

    const enable = () => setShowScene(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(enable, { timeout: 1600 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(enable, 700);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section
      className={styles.hero}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="home-hero-title"
    >
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={`${styles.eyebrow} ${styles.rise}`} style={{ animationDelay: "40ms" }}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {hero.topText}
          </span>

          {/* LCP element — rendered at full opacity immediately, no entrance
              animation, so first paint is fast. The trailing "!" becomes a
              subtle "signal" accent (see SignalHeading). */}
          <h1 id="home-hero-title" className={styles.title}>
            <SignalHeading text={hero.heading} markClassName={styles.signalMark} />
          </h1>

          <p className={`${styles.subtitle} ${styles.rise}`} style={{ animationDelay: "120ms" }}>
            {t.solutionsSection.subtitle}
          </p>

          <div className={`${styles.actions} ${styles.rise}`} style={{ animationDelay: "200ms" }}>
            <Button href="/contact" variant="primary" size="lg" iconEnd={<ArrowIcon />}>
              {hero.contactCta}
            </Button>
            <Button href="/solutions" variant="secondary" size="lg">
              {t.header.links.solutions}
            </Button>
          </div>

          {trustStats.length > 0 && (
            <dl className={`${styles.trust} ${styles.rise}`} style={{ animationDelay: "280ms" }}>
              {trustStats.map((stat, index) => (
                <div key={index} className={styles.trustItem}>
                  <dt className={styles.trustValue}>
                    {stat.number.toLocaleString()}
                    <span className={styles.trustSuffix}>{stat.suffix}</span>
                  </dt>
                  <dd className={styles.trustLabel}>{stat.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className={styles.visual}>
          <div className={styles.sceneFrame}>
            {/* Mobile: compact, code-generated orbit that carries the same
                signal-system language as the desktop scene + intro (no raster,
                no plane glyph). Desktop shows the full GSAP OrbitScene. */}
            <div className={styles.mobileScene} aria-hidden="true">
              <MobileHeroOrbit />
            </div>
            <div className={styles.desktopScene} aria-hidden="true">
              {showScene ? (
                <OrbitScene activeColor={BRAND_ACCENT} />
              ) : (
                <div className={styles.scenePoster} aria-hidden="true" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" className="rtlFlip">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * MobileHeroOrbit — a compact, self-contained SVG orbit shown only below the
 * desktop breakpoint (the GSAP OrbitScene is desktop-only for weight reasons).
 * Pure SVG/CSS: three tilted rings, a glowing convergence hub, and five
 * discipline nodes wired to the hub — the same "five signals meet" idea as the
 * cinematic intro and desktop scene. Symmetric, so it is RTL-safe as-is; all
 * motion is CSS and collapses to a static frame under prefers-reduced-motion
 * (globals.css). Decorative only -> aria-hidden on the wrapper.
 */
const MOBILE_NODES = [
  { x: 160, y: 52, icon: "m-code" },
  { x: 263, y: 127, icon: "m-shield" },
  { x: 224, y: 247, icon: "m-globe" },
  { x: 97, y: 247, icon: "m-spark" },
  { x: 57, y: 127, icon: "m-network" },
];

function MobileHeroOrbit() {
  return (
    <svg
      className={styles.mobileOrbit}
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <symbol id="m-code" viewBox="0 0 24 24">
          <polyline points="9,6 4.5,12 9,18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="15,6 19.5,12 15,18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.2 4.6 10.8 19.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="m-shield" viewBox="0 0 24 24">
          <path d="M12 3.5 18.7 7v5.1c0 4.1-2.6 7.1-6.7 8.4-4.1-1.3-6.7-4.3-6.7-8.4V7L12 3.5Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M9.4 12.2 11.2 14l3.7-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="m-globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.9 12h16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 3.8c2.5 2.3 3.9 5.3 3.9 8.2 0 2.9-1.4 5.9-3.9 8.2-2.5-2.3-3.9-5.3-3.9-8.2 0-2.9 1.4-5.9 3.9-8.2Z" stroke="currentColor" strokeWidth="1.6" />
        </symbol>
        <symbol id="m-spark" viewBox="0 0 24 24">
          <path d="M12 4.2 13.6 9l4.8 1.6-4.8 1.6-1.6 4.8-1.6-4.8L5.6 10.6 10.4 9 12 4.2Z" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
        </symbol>
        <symbol id="m-network" viewBox="0 0 24 24">
          <circle cx="6.2" cy="12" r="1.7" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <circle cx="17.8" cy="7" r="1.7" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <circle cx="17.8" cy="17" r="1.7" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M7.8 11.2 16 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.8 12.8 16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.8 8.6v6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
      </defs>

      {/* concentric rings (slow drift) */}
      <g className={styles.mobileRings}>
        <ellipse className={styles.mobileRing} cx="160" cy="160" rx="132" ry="92" transform="rotate(-18 160 160)" />
        <ellipse className={styles.mobileRing} cx="160" cy="160" rx="108" ry="72" transform="rotate(22 160 160)" />
        <circle className={`${styles.mobileRing} ${styles.mobileRingFaint}`} cx="160" cy="160" r="150" />
      </g>

      {/* signals from hub to each node */}
      <g className={styles.mobileSignals}>
        {MOBILE_NODES.map((n) => (
          <line key={`sig-${n.icon}`} x1="160" y1="160" x2={n.x} y2={n.y} />
        ))}
      </g>

      {/* convergence hub */}
      <circle className={styles.mobileHubGlow} cx="160" cy="160" r="44" />
      <circle className={styles.mobileHubCore} cx="160" cy="160" r="7" />

      {/* discipline nodes */}
      <g className={styles.mobileNodes}>
        {MOBILE_NODES.map((n, i) => (
          <g key={n.icon} transform={`translate(${n.x} ${n.y})`} style={{ "--i": i }}>
            <circle className={styles.mobileNode} r="18" />
            <use href={`#${n.icon}`} x="-9" y="-9" width="18" height="18" className={styles.mobileNodeGlyph} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * SignalHeading — renders the headline and, if it ends with "!", wraps that
 * final "!" in a span so it can pulse as a subtle "signal" accent. The "!" stays
 * real text (screen readers read the full heading unchanged); only its rendering
 * is decorated. Works for EN ("... solve !") and AR ("...التقنية!"); if the text
 * has no trailing "!", it renders plainly. The pulse is opacity/transform only
 * (no layout shift) and is neutralized under reduced motion by the global rule.
 */
function SignalHeading({ text, markClassName }) {
  const match = /(!+)\s*$/.exec(text);
  if (!match) return text;
  const head = text.slice(0, match.index); // keeps any space before "!" normal
  const mark = match[1];
  return (
    <>
      {head}
      <span className={markClassName}>{mark}</span>
    </>
  );
}
