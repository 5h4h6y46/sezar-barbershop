"use client";

import { useLanguage, type Language } from "../../providers/LanguageProvider";

export const heroCopy = {
  fa: {
    section: "سزار، آرایشگاه مردانه",
    portraitAlt: "آرایشگر سزار در حال اجرای یک اصلاح حرفه‌ای",
    eyebrow: "استایل، اعتماد، شخصیت",
    headlineFirst: "استایل معمولی",
    headlineSecond: "اینجا نداریم",
    location: "آرایشگاه مردانه · شیراز\u00A0/\u00A0کیش",
    book: "رزرو نوبت",
    services: "مشاهده خدمات",
    experience: "تجربه و شناخت",
    since: "از سال ۱۹۹۹",
  },
  en: {
    section: "Sezar, men's barbershop",
    portraitAlt: "A Sezar barber performing a professional haircut",
    eyebrow: "Style, confidence, character",
    headlineFirst: "Ordinary style",
    headlineSecond: "doesn't belong here",
    location: "Men's barbershop · Shiraz\u00A0/\u00A0Kish",
    book: "Book an appointment",
    services: "Explore services",
    experience: "Experience & craft",
    since: "Since 1999",
  },
  ar: {
    section: "سيزار، صالون حلاقة رجالي",
    portraitAlt: "حلاق سيزار أثناء تنفيذ قصة شعر احترافية",
    eyebrow: "أناقة، ثقة، شخصية",
    headlineFirst: "هنا لا مکان",
    headlineSecond: "للأسلوب العادي",
    location: "صالون حلاقة رجالي · شيراز\u00A0/\u00A0كيش",
    book: "احجز موعدًا",
    services: "اكتشف الخدمات",
    experience: "خبرة وحرفية",
    since: "منذ ١٩٩٩",
  },
} satisfies Record<Language, Record<string, string>>;

export type HeroPart =
  | "eyebrow"
  | "headline"
  | "location"
  | "buttons"
  | "statNumber"
  | "statLabel";

/**
 * Choose the font for each part of the hero, separately for each language.
 * Change any line below to pick the font for that part in that language.
 * Add a weight class if you want: font-normal, font-bold, font-extrabold, ...
 *
 * ALL AVAILABLE FONT CLASSES
 *
 * Core fonts:
 *   font-vazirmatn
 *   font-cairo
 *   font-anton
 *   font-titr-stencil
 *   font-titr-zebr
 *
 * Persian / Arabic + Latin (multi-weight families):
 *   font-amiri                    (400, 700, italic, bold italic)
 *   font-aref-ruqaa               (400, 700)
 *   font-lalezar                  (400)
 *   font-lateef                   (200, 300, 400, 500, 600, 700, 800)
 *   font-noto-nastaliq-urdu       (400, 500, 600, 700)
 *   font-rakkas                   (400)
 *
 * Latin display / graffiti:
 *   font-against-myself
 *   font-beograd
 *   font-bopollux
 *   font-neo-bopollux
 *   font-degrassi
 *   font-degrassi-front
 *   font-degrassi-back
 *   font-diavolo
 *   font-don-graffiti
 *   font-eater
 *   font-edo-sz
 *   font-graffiti-desiderium
 *   font-graffonti-3d-drop
 *   font-graffonti-atomic-bomb
 *   font-graffonti-gradient-fill
 *   font-hoax-vandal
 *   font-hvd-peace
 *   font-jacquard-24
 *   font-johnny-cyanide
 *   font-maelstrom
 *   font-most-wazted
 *   font-oi
 *   font-permanent-marker
 *   font-punk-kid
 *   font-sotra
 *   font-street-toxic
 */
// font-edo-sz
// font-permanent-marker
// font-hvd-peace
// font-punk-kid
export const partFonts: Record<HeroPart, Record<Language, string>> = {
  eyebrow: {
    fa: "font-titr-stencil font-bold",
    ar: "font-titr-stencil font-bold",
    en: "font-edo-sz font-bold",
  },
  headline: {
    fa: "font-titr-zebr font-normal",
    ar: "font-titr-zebr font-normal",
    en: "font-titr-zebr font-italic",
  },
  location: {
    fa: "font-titr-stencil font-bold",
    ar: "font-titr-stencil font-bold",
    en: "font-permanent-marker font-bold",
  },
  buttons: {
    fa: "font-amiri font-bold",
    ar: "font-amiri font-bold",
    en: "font-amiri font-bold",
  },
  statNumber: {
    fa: "font-titr-stencil font-extrabold",
    ar: "font-titr-stencil font-extrabold",
    en: "font-hvd-peace font-extrabold",
  },
  statLabel: {
    fa: "font-titr-stencil font-bold",
    ar: "font-titr-stencil font-bold",
    en: "font-hvd-peace font-normal",
  },
};

/** Shared copy, language direction and per-part fonts for all hero variants. */
export function useHeroContent() {
  const { language } = useLanguage();
  const copy = heroCopy[language];
  const isEnglish = language === "en";
  const font = (part: HeroPart) => partFonts[part][language];
  const directionClass = isEnglish ? "[direction:ltr]" : "[direction:rtl]";

  return { language, copy, isEnglish, font, directionClass };
}
