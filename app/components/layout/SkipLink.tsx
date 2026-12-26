"use client";

import { ui } from "@/app/content/ui";
import { useLanguage } from "../providers/LanguageProvider";

/**
 * Keyboard-first escape hatch placed before the fixed header so focus users
 * can jump straight past navigation into page content.
 */
export function SkipLink() {
  const { language } = useLanguage();

  return (
    <a
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-[300] focus:inline-flex focus:min-h-[42px] focus:items-center focus:bg-[#c8101e] focus:px-4 focus:text-[13px] focus:font-bold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#dfc08c]"
      href="#main-content"
    >
      {ui[language].nav.skipToContent}
    </a>
  );
}
