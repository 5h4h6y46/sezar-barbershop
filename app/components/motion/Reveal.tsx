"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/animations";

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
} as const;

type RevealTag = keyof typeof MOTION_TAGS;

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Seconds to wait before this element starts revealing. */
  delay?: number;
  /** Distance (px) travelled while fading in. */
  y?: number;
  as?: RevealTag;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
};

/**
 * Scroll-triggered fade/slide reveal for headings, panels and text blocks.
 * Safe to nest with StaggerGroup: both trigger independently once.
 */
export function Reveal({
  children,
  className,
  id,
  delay = 0,
  y = 24,
  as = "div",
  amount = 0.18,
}: RevealProps) {
  const Comp = MOTION_TAGS[as];

  return (
    <Comp
      className={className}
      id={id}
      initial={{ opacity: 0, y }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      viewport={{ once: true, amount }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </Comp>
  );
}
