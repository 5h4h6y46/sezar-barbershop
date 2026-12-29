import type { Variants } from "motion/react";

/**
 * Centralized Motion variants/timing (see the `nextjs-motion-animations`
 * skill). Only transform and opacity are animated so the 60fps budget stays
 * intact, and `MotionConfig reducedMotion="user"` (see MotionProvider)
 * neutralises movement for visitors who ask for reduced motion.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Trigger scroll reveals once, slightly before the element is fully visible. */
export const viewportOnce = { once: true, amount: 0.18 } as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

/** Parent wrapper: staggers direct children that use `staggerItem`. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

/** Standard scroll-reveal item used inside `staggerContainer`. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

/** Entrance variants for above-the-fold hero content. */
export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/** Shared hover/tap feedback for cards, tiles and buttons. */
export const hoverLift = { y: -6 } as const;
export const hoverLiftSmall = { y: -3 } as const;
export const tapPress = { scale: 0.97 } as const;
