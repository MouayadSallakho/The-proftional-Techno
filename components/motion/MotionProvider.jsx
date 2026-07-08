"use client";

/**
 * MotionProvider — Motion.dev (motion/react) foundation.
 *
 * Wraps the app in <LazyMotion> so animation features load lazily and the
 * client bundle stays small (only `domAnimation` features are pulled in).
 * `strict` forbids the heavier `motion.*` components — new code MUST use the
 * lightweight `m.*` API (see components/motion/Reveal.jsx). This keeps the
 * hero/LCP path free of unnecessary JS.
 *
 * It renders children unchanged (context only) — no DOM, no visual change —
 * so it is safe to mount app-wide in Phase 3A even before anything animates.
 */

import { LazyMotion, domAnimation, MotionConfig } from "motion/react";

export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {/* reducedMotion="user" makes every animation honor the OS/browser
          "reduce motion" setting by default, in addition to per-component
          useReducedMotion gating. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
