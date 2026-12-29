"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import type { Language } from "../../providers/LanguageProvider";
import NeonText from "./NeonText";
import styles from "./NeonSign.module.css";

export type NeonSignTone = "gold" | "red";

type NeonSignProps = {
  /** Sign copy. Latin text is uppercased like the hero eyebrow. */
  text: string;
  language: Language;
  /** `gold` matches the hero eyebrow; `red` matches the brand red lights. */
  tone?: NeonSignTone;
  /** Extra class on the sign host (margins, alignment, size overrides). */
  className?: string;
};

type NeonFont = { variable: string; fontClass: string; weight: number };

/**
 * Farsi and Arabic use Lalezar: its uniform, heavy strokes trace into clean
 * connected tubes and stay legible at sign size. English uses Edo SZ, the
 * same pairing as the hero eyebrow sign.
 */
const NEON_FONTS: Record<Language, NeonFont> = {
  fa: { variable: "--font-lalezar", fontClass: "font-lalezar", weight: 400 },
  ar: { variable: "--font-lalezar", fontClass: "font-lalezar", weight: 400 },
  en: { variable: "--font-edo-sz", fontClass: "font-edo-sz", weight: 700 },
};

const TONES: Record<NeonSignTone, string> = {
  gold: "#ffd08a",
  red: "#ff3d4a",
};

// Lalezar and Edo SZ cover Persian, Arabic and Latin, but a rare mark or mixed
// punctuation can still fall outside them. Fall back to the site's own text
// face before system fonts so every character keeps the site's look.
const FALLBACK_FONT = '"Vazirmatn", Tahoma, Arial, sans-serif';
const SCALE = 0.84;
const THICKNESS = 0.055;
// traceText pads the traced mesh on every side by 0.12em + 4 × tube radius.
const TRACE_PAD = 0.12 + 4 * (THICKNESS / 2);

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));

/** Rough mesh aspect before the web font can be measured (SSR + first paint). */
const estimateAspect = (text: string, english: boolean) => {
  const trimmed = text.trim();
  if (english) {
    // Edo SZ uppercase: about 0.55em of advance per character, 0.87em glyphs.
    const width = trimmed.length * 0.55;
    return clamp((width + TRACE_PAD * 2) / (0.87 + TRACE_PAD * 2), 1.4, 14);
  }
  // Lalezar: about 0.43em per letter and 0.2em per space, 0.9em glyphs.
  const letters = trimmed.replace(/\s+/g, "").length;
  const spaces = trimmed.length - letters;
  const width = letters * 0.43 + spaces * 0.2;
  return clamp((width + TRACE_PAD * 2) / (0.9 + TRACE_PAD * 2), 1.4, 10);
};

let gauge: CanvasRenderingContext2D | null | undefined;

/**
 * Width / height of the traced mesh at a 100px font size. The host box takes
 * this aspect so the sign fills it with an even margin instead of floating in
 * a wide box with a gap to the accent bar beside it.
 */
const measureAspect = (font: string, text: string, fallback: number) => {
  if (gauge === undefined) {
    gauge =
      typeof document === "undefined"
        ? null
        : document.createElement("canvas").getContext("2d");
  }
  if (!gauge) return fallback;
  try {
    gauge.font = font;
    const metrics = gauge.measureText(text);
    const height =
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    if (!(height > 0) || !(metrics.width > 0)) return fallback;
    return clamp(
      (metrics.width / 100 + TRACE_PAD * 2) /
        (height / 100 + TRACE_PAD * 2),
      1.4,
      16,
    );
  } catch {
    return fallback;
  }
};

let fontEpoch = 0;
const fontListeners = new Set<() => void>();
let fontsBound = false;

const bumpFonts = () => {
  fontEpoch += 1;
  fontListeners.forEach((listener) => listener());
};

/** Re-render once webfonts settle so the aspect is measured on the real face. */
const subscribeFonts = (listener: () => void) => {
  if (typeof document === "undefined" || !document.fonts) return () => {};
  fontListeners.add(listener);
  if (!fontsBound) {
    fontsBound = true;
    document.fonts.addEventListener("loadingdone", bumpFonts);
    document.fonts.ready.then(bumpFonts, () => {});
  }
  return () => {
    fontListeners.delete(listener);
  };
};

const readFontEpoch = () => fontEpoch;

/**
 * An inline neon sign for section eyebrows, page labels and call-out bands.
 * Unlike the hero eyebrow, it sizes itself from the traced copy and mounts
 * the WebGL canvas only while it is near the viewport, so off-screen signs
 * cost no context or tracing work.
 */
export function NeonSign({
  text,
  language,
  tone = "gold",
  className = "",
}: NeonSignProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useSyncExternalStore(subscribeFonts, readFontEpoch, () => 0);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Keep the canvas mounted only while the sign is near the viewport. Far
    // signs release their WebGL context instead of holding one for the whole
    // page, and remount before they scroll back into view.
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "400px 0px", threshold: 0 },
    );
    observer.observe(host);

    return () => observer.disconnect();
  }, []);

  const isEnglish = language === "en";
  const displayText = isEnglish ? text.toUpperCase() : text;
  const font = NEON_FONTS[language];
  // `active` only flips to true in the browser, so reading the resolved CSS
  // variable here is safe during SSR and picks up next/font's family name.
  const primaryFont = active
    ? getComputedStyle(document.documentElement)
        .getPropertyValue(font.variable)
        .trim()
    : "";
  const fontFamily = primaryFont
    ? `${primaryFont}, ${FALLBACK_FONT}`
    : null;
  const estimate = estimateAspect(displayText, isEnglish);
  const aspect = fontFamily
    ? measureAspect(
        `${font.weight} 100px ${fontFamily}`,
        displayText,
        estimate,
      )
    : estimate;
  const style = {
    "--neon-sign-aspect": aspect.toFixed(3),
    "--neon-sign-color": TONES[tone],
  } as CSSProperties;

  return (
    <div
      className={`${styles.host} ${className}`}
      data-tone={tone}
      ref={hostRef}
      style={style}
    >
      {fontFamily ? (
        <NeonText
          className={styles.sign}
          text={displayText}
          colors={TONES[tone]}
          fontFamily={fontFamily}
          fontUrl=""
          fontWeight={font.weight}
          letterSpacing={0}
          lineHeight={1}
          scale={SCALE}
          tubes="single"
          thickness={THICKNESS}
          brightness={1}
          core={1}
          glow={1.05}
          spread={1}
          plasma={0.22}
          grain={0.22}
          flicker={0.18}
          intro
          introDelay={0.1}
          interactive={false}
          clickable
          dpr={0}
        />
      ) : (
        <span
          className={`${styles.fallback} ${font.fontClass}`}
          style={{ fontWeight: font.weight }}
        >
          {displayText}
        </span>
      )}
    </div>
  );
}
