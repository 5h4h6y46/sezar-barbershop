"use client";

import Link from "next/link";
import { motion } from "motion/react";

/** Next.js Link enhanced with Motion props (variants, whileHover, ...). */
export const MotionLink = motion.create(Link);
