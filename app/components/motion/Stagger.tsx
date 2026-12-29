"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const GROUP_TAGS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
} as const;

const ITEM_TAGS = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
  figure: motion.figure,
} as const;

type GroupTag = keyof typeof GROUP_TAGS;
type ItemTag = keyof typeof ITEM_TAGS;

/**
 * Grid/list wrapper that reveals its direct `StaggerItem` children in a
 * quick cascade the first time it scrolls into view.
 */
export function StaggerGroup({
  children,
  className,
  id,
  as = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: GroupTag;
  amount?: number;
}) {
  const Comp = GROUP_TAGS[as];

  return (
    <Comp
      className={className}
      id={id}
      initial="hidden"
      variants={staggerContainer}
      viewport={{ once: true, amount }}
      whileInView="visible"
    >
      {children}
    </Comp>
  );
}

/** Child of `StaggerGroup`. Hover/tap motion can be added on the same node. */
export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ItemTag;
}) {
  const Comp = ITEM_TAGS[as];

  return (
    <Comp className={className} variants={staggerItem}>
      {children}
    </Comp>
  );
}
