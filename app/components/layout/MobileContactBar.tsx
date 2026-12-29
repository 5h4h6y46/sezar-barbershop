"use client";

import { motion } from "motion/react";
import { ui } from "@/app/content/ui";
import { CONTACT } from "@/app/content/types";
import { EASE_OUT, tapPress } from "@/lib/animations";
import { MotionLink } from "../motion/MotionLink";
import { useLanguage } from "../providers/LanguageProvider";
import { useRoutePathname } from "../providers/useRoutePathname";

/**
 * Persistent thumb-reachable call/book bar of the mobile version (phones,
 * short landscape screens and portrait tablets). Hidden on the booking page
 * where the same actions are already the main content.
 */
export function MobileContactBar() {
  const { language } = useLanguage();
  const pathname = useRoutePathname();
  const t = ui[language];

  if (pathname === "/booking") return null;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-[#0b0a09]/95 px-3 pt-2 pb-[calc(0.5rem_+_env(safe-area-inset-bottom))] backdrop-blur-xl desktop-mode:hidden"
      initial={{ opacity: 0, y: 24 }}
      role="region"
      aria-label={t.page.quickActions}
      transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.2 }}
    >
      <motion.a
        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-white/20 bg-white/[0.04] text-[12.5px] font-bold text-white"
        href={CONTACT.phoneHref}
        transition={{ duration: 0.15, ease: EASE_OUT }}
        whileTap={tapPress}
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 0 1-.91.293 14.25 14.25 0 0 1-6.094-6.094.75.75 0 0 1 .293-.91l1.293-.97c.363-.272.527-.734.417-1.173L8.32 3.102a1.125 1.125 0 0 0-1.091-.852H5.857A3.607 3.607 0 0 0 2.25 5.857V6.75Z"
          />
        </svg>
        {t.common.call}
      </motion.a>
      <MotionLink
        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#c8101e] text-[12.5px] font-bold text-white"
        href="/booking"
        transition={{ duration: 0.15, ease: EASE_OUT }}
        whileTap={tapPress}
      >
        {t.nav.bookShort}
        <span aria-hidden="true">↗</span>
      </MotionLink>
    </motion.div>
  );
}
