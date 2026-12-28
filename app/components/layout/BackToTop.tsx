"use client";

import { useEffect, useState } from "react";
import { ui } from "@/app/content/ui";
import { useLanguage } from "../providers/LanguageProvider";

export function BackToTop() {
  const { language } = useLanguage();
  const label = ui[language].common.backToTop;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 720);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      aria-label={label}
      className={`fixed bottom-6 end-5 z-40 hidden h-11 w-11 items-center justify-center border border-white/20 bg-[#0c0b0a]/90 text-[18px] leading-none text-white/85 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#c8101e] hover:bg-[#c8101e] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] desktop-mode:flex ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      tabIndex={visible ? 0 : -1}
      title={label}
      type="button"
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
