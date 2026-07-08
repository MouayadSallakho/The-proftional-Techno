"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import SolutionGlyph from "@/components/solutions/SolutionGlyph";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./BrandSystemIntro.module.css";

/**
 * BrandSystemIntro — "Enterprise Signal Boot Sequence" (Home only).
 *
 * Composition (top -> bottom): five-node orbit/signal system → Techno Solutions
 * logo framed by brackets → "One platform. Five disciplines." → subline → a
 * clean upward wipe reveals the hero.
 *
 * No-flash strategy: the overlay is rendered VISIBLE BY DEFAULT and is therefore
 * server-rendered, so it paints on the very first frame — the Home content never
 * flashes before it. It is rendered INLINE (not portaled): the Home container is
 * not a stacking context, so z-index:10000 still covers all chrome incl. the
 * WhatsApp float. The real Home content (server-rendered <h1>, JSON-LD) stays in
 * the DOM underneath for SEO. With JS disabled, a CSS auto-hide (`introOutro`)
 * removes the overlay so no-JS visitors are never trapped; once JS hydrates it
 * sets data-hydrated and takes over dismissal (skip / escape / auto-timeout).
 *
 * Replay policy: plays on EVERY Home open/refresh (ONCE_PER_SESSION = false).
 * Flip the constant to gate it to once per browser session.
 *
 * Only transform / opacity / stroke-dashoffset animate (compositor-friendly, no
 * layout work, no LCP-blocking JS, no new dependencies). Reduced motion skips the
 * overlay entirely. Mobile uses a shorter timeline (data-mode="compact").
 */

// Default: replay on every Home open/refresh. Set true for once-per-session.
const ONCE_PER_SESSION = false;
const SESSION_KEY = "techno-intro-seen";

// Total sequence length before the auto-dismiss wipe (ms). Kept in sync with the
// CSS timeline (compact ≈ full * --k ≈ 0.65). Desktop ≈ 4.6s, mobile ≈ 3.0s —
// slightly longer so the full cinematic sequence can be appreciated.
const DURATION = { full: 4600, compact: 3000 };
const EXIT_MS = 560; // wipe duration; matches --intro-exit in the stylesheet.

// Five discipline nodes on a pentagon around the center (400×400 stage), first
// point at the top, accent + glyph reused from the solutions config.
const CENTER = 200;
const RADIUS = 150;
const NODES = SOLUTIONS.map((solution, i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return {
    id: solution.id,
    accent: solution.accent,
    glyph: solution.glyph,
    x: Number((CENTER + RADIUS * Math.cos(angle)).toFixed(1)),
    y: Number((CENTER + RADIUS * Math.sin(angle)).toFixed(1)),
  };
});

// SSR-safe layout effect: useEffect on the server (layout effects no-op + warn
// there), useLayoutEffect on the client so setup runs before the client paints.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function BrandSystemIntro() {
  const { t, dir } = useLanguage();

  // Visible by default -> server-rendered -> paints on the first frame.
  // playing -> exiting -> hidden (unmounted).
  const [state, setState] = useState("playing");
  const [mode, setMode] = useState("full");
  const [hydrated, setHydrated] = useState(false);

  const skipRef = useRef(null);
  const prevFocusRef = useRef(null);
  const prevOverflowRef = useRef("");
  const timersRef = useRef([]);
  const setupRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finish = useCallback(() => {
    if (ONCE_PER_SESSION) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage unavailable — ignore */
      }
    }
    document.body.style.overflow = prevOverflowRef.current;
    setState("hidden");
    const previouslyFocused = prevFocusRef.current;
    if (previouslyFocused && typeof previouslyFocused.focus === "function") {
      previouslyFocused.focus();
    }
  }, []);

  const beginExit = useCallback(() => {
    clearTimers();
    setState("exiting");
    timersRef.current.push(window.setTimeout(finish, EXIT_MS));
  }, [clearTimers, finish]);

  // Client setup (once), before the client's first paint.
  useIsoLayoutEffect(() => {
    if (setupRef.current) return;
    setupRef.current = true;

    // JS is present -> disable the CSS no-JS auto-hide; JS owns dismissal now.
    setHydrated(true);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadySeen = false;
    if (ONCE_PER_SESSION) {
      try {
        alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        alreadySeen = false;
      }
    }

    // Reduced motion (or gated-and-seen): reveal the hero immediately, no lock.
    if (prefersReduced || alreadySeen) {
      setState("hidden");
      return;
    }

    setMode(window.matchMedia("(max-width: 768px)").matches ? "compact" : "full");
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    prevFocusRef.current = document.activeElement;
    // state stays "playing"
  }, []);

  // While playing (and JS is in control): focus Skip, arm auto-dismiss, keyboard.
  useEffect(() => {
    if (state !== "playing" || !hydrated) return undefined;

    timersRef.current.push(
      window.setTimeout(() => skipRef.current?.focus(), 60),
      window.setTimeout(beginExit, DURATION[mode])
    );

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        beginExit();
      } else if (event.key === "Tab") {
        // Skip is the only focusable control — keep focus on it (still escapable).
        event.preventDefault();
        skipRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // NOTE: do not clearTimers() here — this effect re-runs when state flips to
    // "exiting", and that would cancel the finish timer beginExit just scheduled.
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [state, mode, hydrated, beginExit]);

  // Clear any pending timers if the component unmounts mid-sequence.
  useEffect(() => () => clearTimers(), [clearTimers]);

  if (state === "hidden") return null;

  // Rendered inline (not portaled) so it is server-rendered and paints with no
  // flash. z-index:10000 covers all chrome because .home is not a stacking context.
  return (
    <div
      className={styles.root}
      data-state={state}
      data-mode={mode}
      data-hydrated={hydrated ? "true" : undefined}
      data-theme="dark"
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={t.intro.ariaLabel}
    >
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.gridLayer} aria-hidden="true" />
      <div className={styles.scan} aria-hidden="true" />

      <div className={styles.composition}>
        {/* 1) Orbit / signal system */}
        <div className={styles.stage}>
          <svg
            className={styles.network}
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className={styles.ring}
              cx="200"
              cy="200"
              r="150"
              pathLength="1"
            />
            {NODES.map((node, i) => (
              <path
                key={`signal-${node.id}`}
                className={styles.signal}
                d={`M200 200 L${node.x} ${node.y}`}
                pathLength="1"
                data-solution={node.accent}
                style={{ "--i": i }}
              />
            ))}
            {/* Convergence hub */}
            <circle className={styles.hubGlow} cx="200" cy="200" r="11" opacity="0.18" />
            <circle className={styles.hubCore} cx="200" cy="200" r="5" />
          </svg>

          <div className={styles.nodes} aria-hidden="true">
            {NODES.map((node, i) => (
              <span
                key={node.id}
                className={styles.node}
                data-solution={node.accent}
                style={{
                  left: `${(node.x / 400) * 100}%`,
                  top: `${(node.y / 400) * 100}%`,
                  "--i": i,
                }}
              >
                <SolutionGlyph name={node.glyph} size={22} strokeWidth={1.8} />
              </span>
            ))}
          </div>
        </div>

        {/* 2) Brand identity — logo framed by corner brackets */}
        <div className={styles.brand}>
          <span className={`${styles.bracket} ${styles.bracketTL}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketTR}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketBL}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketBR}`} aria-hidden="true" />
          <Image
            src="/images/MMainLogo.png"
            alt=""
            width={181}
            height={40}
            priority
            className={styles.logo}
          />
        </div>

        {/* 3) Message */}
        <div className={styles.caption}>
          <p className={styles.tagline}>{t.intro.tagline}</p>
          <p className={styles.subline}>{t.intro.subline}</p>
        </div>
      </div>

      <button
        ref={skipRef}
        type="button"
        className={styles.skip}
        onClick={beginExit}
      >
        {t.intro.skip}
      </button>
    </div>
  );
}
