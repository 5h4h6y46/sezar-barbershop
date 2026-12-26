"use client";

import { DesktopHeroLayout } from "./Hero-desktop";
import styles from "./Hero-responsive.module.css";

/**
 * Landscape tablets keep the desktop composition (portrait beside the copy).
 * Portrait tablets and narrow landscape tablets fall back to the mobile
 * stack, handled by the responsive module.
 */
export function HeroTablet() {
  return <DesktopHeroLayout className={styles.tablet} id="home-tablet" />;
}
