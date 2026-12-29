"use client";

import { useEffect, useRef, useState } from "react";
import NeonText from "../../ui/NeonText/NeonText";
import type { Language } from "../../providers/LanguageProvider";
import styles from "./Hero-responsive.module.css";

type HeroEyebrowNeonProps = {
  language: Language;
  text: string;
  /** `mobile` fits the compact eyebrow row of the phone/tablet hero. */
  variant?: "desktop" | "mobile";
};

/**
 * The hero eyebrow is a live neon sign. Canvas text cannot read CSS custom
 * properties, so the font family used by next/font is resolved from the
 * variable on <html> before mounting the WebGL sign.
 *
 * Farsi and Arabic use Lalezar: its uniform, heavy strokes trace into clean
 * connected tubes and stay legible at eyebrow size. (Rakkas is a lighter,
 * more calligraphic alternative; Amiri is the classic Naskh option.)
 */
const NEON_FONTS: Record<
  Language,
  { variable: string; fontClass: string; weight: number }
> = {
  fa: { variable: "--font-lalezar", fontClass: "font-lalezar", weight: 400 },
  ar: { variable: "--font-lalezar", fontClass: "font-lalezar", weight: 400 },
  en: { variable: "--font-edo-sz", fontClass: "font-edo-sz", weight: 700 },
};

const NEON_COLOR = "#ffd08a";
// Same idea as NeonSign: the display face comes first, then the site's text
// face for any glyph the display face does not carry.
const FALLBACK_FONT = '"Vazirmatn", Tahoma, Arial, sans-serif';

export function HeroEyebrowNeon({
  language,
  text,
  variant = "desktop",
}: HeroEyebrowNeonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const isMobile = variant === "mobile";

  // The desktop hero is `display: none` on phones/tablets; wait until this
  // element is actually visible before creating a WebGL context and tracing.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(host);

    return () => observer.disconnect();
  }, []);

  const isEnglish = language === "en";
  const neonText = isEnglish ? text.toUpperCase() : text;
  const font = NEON_FONTS[language];
  // `inView` only flips to true in the browser, so reading the resolved CSS
  // variable here is safe during SSR and picks up next/font's family name.
  const primaryFont = inView
    ? getComputedStyle(document.documentElement)
        .getPropertyValue(font.variable)
        .trim()
    : "";
  const activeFont = primaryFont ? `${primaryFont}, ${FALLBACK_FONT}` : null;

  return (
    <div
      // The sign is centred inside its canvas with a 9% side margin (scale
      // 0.82); pull the box over that empty margin so the glowing text sits
      // right next to the red accent bar, like the original eyebrow copy.
      className={
        isMobile
          ? `relative ${styles.heroNeonMobile}`
          : "relative h-[clamp(36px,5vh,50px)] w-[var(--eyebrow-neon-w)] max-w-full shrink-0 [--eyebrow-neon-w:clamp(210px,28vw,370px)] ms-[calc(var(--eyebrow-neon-w)*-0.09)]"
      }
      data-lang={language}
      ref={hostRef}
    >
      {activeFont ? (
        <NeonText
          className={styles.heroNeon}
          text={neonText}
          colors={NEON_COLOR}
          fontFamily={activeFont}
          fontUrl=""
          fontWeight={font.weight}
          letterSpacing={0}
          lineHeight={1}
          scale={0.82}
          tubes="single"
          thickness={0.055}
          brightness={1}
          core={1}
          glow={1.05}
          spread={1}
          plasma={0.25}
          grain={0.22}
          flicker={0.18}
          intro
          introDelay={0.15}
          interactive={false}
          clickable
          dpr={0}
        />
      ) : (
        <span
          className={`absolute inset-0 flex items-center justify-center whitespace-nowrap text-[clamp(15px,min(1.55vw,2.35vh),24px)] leading-none text-[#dfc08c] [text-shadow:0_0_14px_rgba(223,192,140,0.45)] ${font.fontClass} ${
            isEnglish ? "uppercase tracking-[0.14em]" : "tracking-[0.04em]"
          }`}
          style={{ fontWeight: font.weight }}
        >
          {neonText}
        </span>
      )}
    </div>
  );
}
