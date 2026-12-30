"use client";

import { motion } from "motion/react";
import { LocalizedLink } from "../providers/LocalizedLink";

/** Localized Next.js Link enhanced with Motion props (variants, whileHover, ...). */
export const MotionLink = motion.create(LocalizedLink);
