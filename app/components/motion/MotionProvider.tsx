"use client";

import { MotionConfig } from "motion/react";

/**
 * Applies the visitor's `prefers-reduced-motion` setting to every Motion
 * animation in the tree (transform/layout animations are skipped, opacity
 * changes still work).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
