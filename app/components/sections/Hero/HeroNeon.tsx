"use client";

import { useEffect, useRef, useState } from "react";
import NeonText from "../../ui/NeonText/NeonText";
import type { Language } from "../../providers/LanguageProvider";
import styles from "./Hero-responsive.module.css";

export type HeroNeonVariant = "eyebrow" | "location" | "stat";

type HeroNeonProps = {
  variant: HeroNeonVariant;
  language: Language;
  text: string;
};

type FontChoice = {
  variable: string;
  fontClass: string;
  weight: number;
};

/**
 * Fonts are resolved from the CSS variables next/font puts on <html>, because
 * canvas text cannot read `var(...)`.
 *
 * Farsi and Arabic use Lalezar: its uniform, heavy strokes trace into clean,
 * connected tubes and stay legible at sign size. (Rakkas is a lighter, more
 * calligraphic alternative; Amiri is the classic Naskh option.)
 */
const LALEZAR: FontChoice = {
  variable: "--font-lalezar",
  fontClass: "font-lalezar",
  weight: 400,
};
const EDO_SZ: FontChoice = {
  variable: "--font-edo-sz",
  fontClass: "font-edo-sz",
  weight: 700,
};
const PERMANENT_MARKER: FontChoice = {
  variable: "--font-permanent-marker",
  fontClass: "font-permanent-marker",
  weight: 400,
};

const FONTS: Record<HeroNeonVariant, Record<Language, FontChoice>> = {
  eyebrow: { fa: LALEZAR, ar: LALEZAR, en: EDO_SZ },
  location: { fa: LALEZAR, ar: LALEZAR, en: PERMANENT_MARKER },
  stat: { fa: LALEZAR, ar: LALEZAR, en: EDO_SZ },
};

type VariantStyle = {
  /** Extra class on the NeonText root (shapes the WebGL-failure fallback). */
  neonClass: string;
  /** Fixed-size host box; the canvas fills it and centres the sign inside. */
  hostClass: string;
  color: string;
  scale: number;
  thickness: number;
  glow: number;
  introDelay: number;
  /** Plain-text fallback styling shown before the sign mounts. */
  fallbackBase: string;
  fallbackEn: string;
  fallbackIntl: string;
  uppercaseEn?: boolean;
};

const VARIANTS: Record<HeroNeonVariant, VariantStyle> = {
  eyebrow: {
    neonClass: "",
    // The sign is centred inside its canvas with a 9% side margin (scale
    // 0.82); pull the box over that empty margin so the glowing text sits
    // right next to the red accent bar, like the original eyebrow copy.
    hostClass:
      "relative h-[clamp(36px,5vh,50px)] w-[var(--neon-eyebrow-w)] max-w-full shrink-0 [--neon-eyebrow-w:clamp(210px,28vw,370px)] ms-[calc(var(--neon-eyebrow-w)*-0.09)]",
    color: "#f98181",
    scale: 0.82,
    thickness: 0.055,
    glow: 1.05,
    introDelay: 0.15,
    fallbackBase:
      "text-[clamp(15px,min(1.55vw,2.35vh),24px)] text-[#dfc08c] [text-shadow:0_0_14px_rgba(223,192,140,0.45)]",
    fallbackEn: "uppercase tracking-[0.14em]",
    fallbackIntl: "tracking-[0.04em]",
    uppercaseEn: true,
  },
  location: {
    neonClass: styles.heroNeonLocation,
    // Same 9% (scale 0.84) overhang so the sign starts flush with the column.
    hostClass:
      "relative h-[var(--neon-location-h)] w-[var(--neon-location-w)] max-w-full shrink-0 [--neon-location-h:clamp(28px,4vh,40px)] [--neon-location-w:clamp(270px,22vw,360px)] ms-[calc(var(--neon-location-w)*-0.08)]",
    color: "#ffe3b8",
    scale: 0.84,
    thickness: 0.05,
    glow: 1,
    introDelay: 0.35,
    fallbackBase:
      "text-[clamp(13px,min(1.25vw,2vh),18px)] text-[#ffe7c2] [text-shadow:0_0_12px_rgba(255,214,150,0.45)]",
    fallbackEn: "tracking-[0.06em]",
    fallbackIntl: "tracking-[0.04em]",
  },
  stat: {
    neonClass: styles.heroNeonStat,
    // Digits are centred; pull the far side in so the gap to the divider
    // matches the original stat row.
    // Vertical negative margin keeps the layout footprint close to the old
    // text line while the canvas (and its glow) stays full size.
    hostClass:
      "relative my-[calc(var(--neon-stat-h)*-0.1)] h-[var(--neon-stat-h)] w-[var(--neon-stat-w)] shrink-0 [--neon-stat-h:clamp(52px,min(5.8vw,7.5vh),74px)] [--neon-stat-w:clamp(66px,min(6.2vw,8vh),88px)] me-[calc(var(--neon-stat-w)*-0.12)]",
    color: "#ff2d3a",
    scale: 0.84,
    thickness: 0.058,
    glow: 1.1,
    introDelay: 0.5,
    fallbackBase:
      "text-[clamp(26px,3.2vw,38px)] text-[#ff2d3a] [text-shadow:0_0_16px_rgba(255,45,58,0.55)]",
    fallbackEn: "tracking-[0.02em]",
    fallbackIntl: "tracking-normal",
  },
};

const FALLBACK_FONT = "Tahoma, Arial, sans-serif";

/**
 * A live neon sign used for the hero's secondary accents (eyebrow, location
 * line, stat number). It only creates a WebGL context once the host scrolls
 * into view, so hidden variants (mobile layout, off-screen hero) cost nothing.
 */
export function HeroNeon({ variant, language, text }: HeroNeonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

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

  const style = VARIANTS[variant];
  const font = FONTS[variant][language];
  const isEnglish = language === "en";
  const displayText =
    isEnglish && style.uppercaseEn ? text.toUpperCase() : text;
  // `inView` only flips to true in the browser, so reading the resolved CSS
  // variable here is safe during SSR and picks up next/font's family name.
  const activeFont = inView
    ? getComputedStyle(document.documentElement)
        .getPropertyValue(font.variable)
        .trim() || FALLBACK_FONT
    : null;

  return (
    <div className={style.hostClass} ref={hostRef}>
      {activeFont ? (
        <NeonText
          className={`${styles.heroNeon} ${style.neonClass}`}
          text={displayText}
          colors={style.color}
          fontFamily={activeFont}
          fontUrl=""
          fontWeight={font.weight}
          letterSpacing={0}
          lineHeight={1}
          scale={style.scale}
          tubes="single"
          thickness={style.thickness}
          brightness={1}
          core={1}
          glow={style.glow}
          spread={1}
          plasma={0}
          grain={0.22}
          flicker={0.18}
          intro
          introDelay={style.introDelay}
          interactive={false}
          clickable
          dpr={0}
        />
      ) : (
        <span
          className={`absolute inset-0 flex items-center justify-center whitespace-nowrap leading-none ${style.fallbackBase} ${
            isEnglish ? style.fallbackEn : style.fallbackIntl
          } ${font.fontClass}`}
          style={{ fontWeight: font.weight }}
        >
          {displayText}
        </span>
      )}
    </div>
  );
}
