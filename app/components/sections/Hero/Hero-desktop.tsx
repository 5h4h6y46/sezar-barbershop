"use client";

import Image from "next/image";
import { HeaderPortraitLine } from "../../layout/Header/SiteHeader";
import { useLanguage, type Language } from "../../providers/LanguageProvider";

const heroCopy = {
  fa: {
    section: "سزار، آرایشگاه مردانه",
    portraitAlt: "آرایشگر سزار در حال اجرای یک اصلاح حرفه‌ای",
    eyebrow: "استایل، اعتماد، شخصیت",
    headlineFirst: "استایل معمولی",
    headlineSecond: "اینجا نداریم",
    location: "آرایشگاه مردانه · شیراز / کیش",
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
    location: "Men's barbershop · Shiraz / Kish",
    book: "Book an appointment",
    services: "Explore services",
    experience: "Experience & craft",
    since: "Since 1999",
  },
  ar: {
    section: "سيزار، صالون حلاقة رجالي",
    portraitAlt: "حلاق سيزار أثناء تنفيذ قصة شعر احترافية",
    eyebrow: "أناقة، ثقة، شخصية",
    headlineFirst: "هنا لا مكان",
    headlineSecond: "للأسلوب العادي",
    location: "صالون حلاقة رجالي · شيراز / كيش",
    book: "احجز موعدًا",
    services: "اكتشف الخدمات",
    experience: "خبرة وحرفية",
    since: "منذ ١٩٩٩",
  },
} satisfies Record<Language, Record<string, string>>;

type HeroPart =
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
const partFonts: Record<HeroPart, Record<Language, string>> = {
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

export function HeroDesktop() {
  const { language } = useLanguage();
  const copy = heroCopy[language];
  const isEnglish = language === "en";
  const font = (part: HeroPart) => partFonts[part][language];

  return (
    <section
      aria-label={copy.section}
      className="relative isolate hidden h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#080808] bg-[url('/assets/hero-bg-1.png')] bg-cover bg-center bg-no-repeat min-[1025px]:block border-b-2 border-white/25"
      id="home-desktop"
    >

      <div className="grid grid-cols-2 [direction:rtl]
      bg-[linear-gradient(90deg,rgba(5,5,5,0.96)_0%,rgba(5,5,5,0.72)_37%,rgba(5,5,5,0.08)_70%,rgba(5,5,5,0.38)_100%),radial-gradient(ellipse_at_72%_48%,transparent_0_20%,rgba(8,8,8,0.82)_72%)]
       h-full"
      >

        <div className="pointer-events-none h-full w-max">

          <img
            aria-hidden="true"
            className="absolute  h-auto w-[85%] -mt-[15%] -mr-[10%] object-cover mix-blend-color opacity-80"
            src="/assets/design/sezar/lkkl.png"
            alt=""
          />
          <HeaderPortraitLine />

          <img
            className="absolute right-[10%] -bottom-[2%] z-40 w-auto h-[105%] object-contain [filter:drop-shadow(-28px_0_38px_rgba(0,0,0,0.42))]"
            src="/assets/design/sezar/hero-portrait.webp"
            alt={copy.portraitAlt}
          />
        </div>
        <div className="relative z-10 col-start-2 flex h-full min-h-0 flex-col justify-between gap-[clamp(20px,4vh,44px)] pb-[clamp(26px,4.2vh,42px)] pl-[max(6vw,calc((100vw_-_1480px)_/_2))] pr-[clamp(18px,2.6vw,44px)] pt-[calc(72px_+_clamp(36px,7vh,96px))] [direction:ltr]">
          <div
            className={`w-[min(43vw,620px)] max-w-full ${isEnglish ? "text-left [direction:ltr]" : "text-right [direction:rtl]"
              }`}
          >
            <p
              className={`mb-[clamp(10px,1.6vh,15px)] flex items-center gap-[clamp(10px,0.9vw,14px)] text-[clamp(10px,min(0.85vw,1.5vh),13px)] text-[#dfc08c] ${font("eyebrow")} ${isEnglish ? "uppercase tracking-[0.2em]" : "tracking-[0.08em]"
                }`}
            >
              <span
                aria-hidden="true"
                className="h-[2px] w-[clamp(24px,2.6vw,36px)] shrink-0 bg-[linear-gradient(90deg,#c8101e_0%,#ff4b55_100%)]"
              />
              {copy.eyebrow}
            </p>

            <h1
              className={`m-0 text-[#f7f3ed] [text-shadow:0_14px_38px_rgba(0,0,0,0.4)] ${font("headline")} ${isEnglish
                  ? "text-[clamp(40px,min(4.6vw,7.6vh),68px)] leading-[1.25] tracking-[-0.03em]"
                  : "text-[clamp(42px,min(5.4vw,9vh),84px)] leading-[1.18] tracking-normal"
                }`}
            >
              {copy.headlineFirst}
              <br />
              <span className="text-[#e01625] [text-shadow:0_14px_38px_rgba(200,16,30,0.32)]">
                {copy.headlineSecond}
              </span>
            </h1>

            <img
              alt=""
              aria-hidden="true"
              className={`my-[clamp(6px,1vh,10px)] mb-[clamp(14px,2vh,20px)] block h-auto w-[clamp(140px,min(17vw,22vh),230px)] opacity-95 ${isEnglish ? "mr-auto" : "ml-auto"
                }`}
              height={90}
              src="/assets/design/red-brush.svg"
              width={640}
            />

            <p className={`m-0 text-[clamp(14px,min(1.5vw,2.3vh),20px)] leading-[1.75] text-[#d6d0c6] ${font("location")}`}>
              {copy.location}
            </p>

            <div className="mt-[clamp(20px,3.2vh,30px)] flex flex-wrap items-center gap-[clamp(10px,0.9vw,14px)]">
              <a
                className={`inline-flex min-h-[clamp(44px,6vh,52px)] items-center justify-center bg-[#c8101e] px-[clamp(20px,2.2vw,30px)] text-[clamp(12px,0.95vw,14px)] text-white shadow-[0_16px_38px_-14px_rgba(200,16,30,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e01625] hover:shadow-[0_20px_44px_-14px_rgba(224,22,37,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:translate-y-0 ${font("buttons")}`}
                href="#booking"
              >
                {copy.book}
              </a>
              <a
                className={`inline-flex min-h-[clamp(44px,6vh,52px)] items-center justify-center border border-white/30 bg-white/[0.04] px-[clamp(18px,1.9vw,26px)] text-[clamp(12px,0.95vw,14px)] text-white/90 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:translate-y-0 ${font("buttons")}`}
                href="#services"
              >
                {copy.services}
              </a>
            </div>
          </div>

          <div
            className={`flex shrink-0 items-center gap-[clamp(10px,0.9vw,14px)] self-start ${isEnglish ? "[direction:ltr]" : "[direction:rtl]"
              }`}
          >
            <span className={`text-[clamp(28px,2.7vw,38px)] leading-none text-[#e01625] [text-shadow:0_8px_24px_rgba(200,16,30,0.35)] ${font("statNumber")}`}>
              {isEnglish ? "01" : language === "ar" ? "٠١" : "۰۱"}
            </span>
            <span
              aria-hidden="true"
              className="h-[clamp(30px,3.8vh,40px)] w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.45),transparent)]"
            />
            <span
              className={`flex flex-col gap-0.5 text-[clamp(10px,min(0.82vw,1.5vh),12px)] leading-[1.6] ${font("statLabel")} ${isEnglish ? "text-left" : "text-right"
                }`}
            >
              <span className="text-[#f0ebe3]">{copy.experience}</span>
              <span className="text-[#cdb58b]">{copy.since}</span>
            </span>
          </div>


        </div>
      </div>
    </section>
  );
}
