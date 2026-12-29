"use client";

import { withBasePath } from "@/lib/site-paths";
import { HeaderPortraitLine } from "../../layout/Header/SiteHeader";
import { HeroEyebrowNeon } from "./HeroEyebrowNeon";
import {
  HeroBackgroundLayers,
  HeroPortraitLayers,
} from "./HeroProgressiveImage";
import { HERO_BACKGROUND, HERO_PORTRAIT } from "./hero-image-data";
import { useHeroContent } from "./Hero-shared";
import styles from "./Hero-responsive.module.css";

type DesktopHeroLayoutProps = {
  className?: string;
  id?: string;
};

/**
 * Side-by-side hero composition: portrait on the right, copy on the left.
 * Used by the desktop hero on desktop screens and on landscape tablets.
 *
 * Everything above the fold is server-rendered visible (no JS-gated opacity
 * animations), and the imagery is progressive: inline LQIP -> 800w streamed
 * `mid` tier -> crisp tier cross-faded in once the page is idle.
 */
export function DesktopHeroLayout({
  className = "",
  id,
}: DesktopHeroLayoutProps) {
  const { language, copy, isEnglish, font } = useHeroContent();

  return (
    <section
      aria-label={copy.section}
      className={`relative isolate h-[100svh] min-[1025px]:min-h-[640px] w-full overflow-hidden border-b-2 border-white/25 bg-[#080808] bg-cover bg-center bg-no-repeat ${className}`}
      id={id}
      style={{
        backgroundImage: `url("${HERO_BACKGROUND.lqip}")`,
      }}
    >
      <HeroBackgroundLayers className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      <div className="grid h-full grid-cols-2 bg-[linear-gradient(90deg,rgba(5,5,5,0.96)_0%,rgba(5,5,5,0.72)_37%,rgba(5,5,5,0.08)_70%,rgba(5,5,5,0.38)_100%),radial-gradient(ellipse_at_72%_48%,transparent_0_20%,rgba(8,8,8,0.82)_72%)] [direction:rtl]">
        <div className="pointer-events-none h-full w-max">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            aria-hidden="true"
            className="absolute -mt-[15%] -mr-[10%] h-auto w-[85%] object-cover opacity-80 mix-blend-color"
            src={withBasePath("/assets/hero/hero-color-overlay.webp")}
            alt=""
          />
          <HeaderPortraitLine />

          <div
            className="absolute right-[7%] bottom-0 z-40 aspect-[577/630] h-full min-[1025px]:right-[10%] min-[1025px]:bottom-[-2%] min-[1025px]:h-[105%]"
            data-hero-portrait
            suppressHydrationWarning
            style={{
              backgroundImage: `url("${HERO_PORTRAIT.lqip}")`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "100% 100%",
            }}
          >
            <HeroPortraitLayers
              alt={copy.portraitAlt}
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </div>
        <div className="relative z-10 col-start-2 flex h-full min-h-0 flex-col justify-between gap-[clamp(20px,4vh,44px)] pb-[clamp(26px,4.2vh,42px)] pl-[max(6vw,calc((100vw_-_1480px)_/_2))] pr-[clamp(18px,2.6vw,44px)] pt-[calc(72px_+_clamp(36px,7vh,96px))] [@media(max-width:1024px)_and_(max-height:700px)]:pt-[calc(72px_+_clamp(18px,4.2vh,36px))] [direction:ltr]">
          <div
            className={`w-[min(43vw,620px)] max-w-full ${
              isEnglish
                ? "text-left [direction:ltr]"
                : "text-right [direction:rtl]"
            }`}
          >
            <div className="mb-[clamp(10px,1.6vh,15px)] flex items-center gap-[clamp(10px,0.9vw,14px)]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[clamp(24px,2.6vw,36px)] shrink-0 bg-[linear-gradient(90deg,#c8101e_0%,#ff4b55_100%)]"
              />
              <HeroEyebrowNeon language={language} text={copy.eyebrow} />
            </div>

            <h1
              className={`m-0 text-[#f7f3ed] [text-shadow:0_14px_38px_rgba(0,0,0,0.4)] ${font("headline")} ${
                isEnglish
                  ? "text-[clamp(40px,min(4.6vw,7.6vh),68px)] leading-[1.25] tracking-[-0.03em] [@media(max-width:1024px)_and_(max-height:700px)]:text-[clamp(38px,min(4.6vw,6.6vh),68px)]"
                  : "text-[clamp(42px,min(5.4vw,9vh),84px)] leading-[1.18] tracking-normal"
              }`}
            >
              {copy.headlineFirst}
              <br />
              <span className="text-[#e01625] [text-shadow:0_14px_38px_rgba(200,16,30,0.32)]">
                {copy.headlineSecond}
              </span>
            </h1>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              aria-hidden="true"
              className={`my-[clamp(6px,1vh,10px)] mb-[clamp(14px,2vh,20px)] block h-auto w-[clamp(140px,min(17vw,22vh),230px)] opacity-95 ${
                isEnglish ? "mr-auto" : "ml-auto"
              }`}
              height={90}
              src={withBasePath("/assets/design/red-brush.svg")}
              width={640}
            />

            <p
              className={`m-0 text-[clamp(14px,min(1.5vw,2.3vh),20px)] leading-[1.75] text-[#d6d0c6] ${font("location")}`}
            >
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
            className={`flex shrink-0 items-center gap-[clamp(10px,0.9vw,14px)] self-start ${
              isEnglish ? "[direction:ltr]" : "[direction:rtl]"
            }`}
          >
            <span
              className={`text-[clamp(28px,2.7vw,38px)] leading-none text-[#e01625] [text-shadow:0_8px_24px_rgba(200,16,30,0.35)] ${font("statNumber")}`}
            >
              {isEnglish ? "01" : language === "ar" ? "٠١" : "۰۱"}
            </span>
            <span
              aria-hidden="true"
              className="h-[clamp(30px,3.8vh,40px)] w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.45),transparent)]"
            />
            <span
              className={`flex flex-col gap-0.5 text-[clamp(10px,min(0.82vw,1.5vh),12px)] leading-[1.6] ${font("statLabel")} ${
                isEnglish ? "text-left" : "text-right"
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

export function HeroDesktop() {
  return <DesktopHeroLayout className={styles.desktop} id="home-desktop" />;
}
