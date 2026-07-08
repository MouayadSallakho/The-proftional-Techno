"use client";

/**
 * Reveal — reduced-motion-safe scroll/entrance reveal primitive.
 *
 * Wrap any section/element to fade + translate it in when it scrolls into view.
 * Uses Motion.dev's `m` component (works under the LazyMotion `strict` provider)
 * and animates only `opacity`/`transform` (compositor-friendly, no layout work).
 *
 * Accessibility & performance:
 * - Honors prefers-reduced-motion: when reduced, content renders immediately in
 *   its final state (no transform, no fade) so nothing is hidden or delayed.
 * - Content is real DOM regardless of animation, so it never blocks LCP.
 * - `once` (default true) means it animates a single time; no forever-running work.
 *
 * Props:
 *   as          element/component to render (default "div")
 *   delay       seconds before the reveal starts (default 0)
 *   y           initial vertical offset in px (default 16)
 *   distanceX   initial horizontal offset in px (default 0) — RTL-aware sign
 *   duration    seconds (default from --dur-reveal ≈ 0.52)
 *   once        animate only the first time in view (default true)
 *   amount      how much must be visible to trigger, 0..1 (default 0.2)
 */

import { m, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1]; // matches --ease-standard

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 16,
  distanceX = 0,
  duration = 0.52,
  once = true,
  amount = 0.2,
  ...rest
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = m[as] || m.div;

  if (prefersReduced) {
    // Static, final-state render — no motion, nothing hidden.
    const StaticTag = as;
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x: distanceX }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
