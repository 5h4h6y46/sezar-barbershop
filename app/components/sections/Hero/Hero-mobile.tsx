"use client";

import { withBasePath } from "@/lib/site-paths";
import { HeroEyebrowNeon } from "./HeroEyebrowNeon";
import {
  HeroBackgroundLayers,
  HeroPortraitLayers,
} from "./HeroProgressiveImage";
import { HERO_BACKGROUND, HERO_PORTRAIT } from "./hero-image-data";
import { useHeroContent } from "./Hero-shared";
import styles from "./Hero-responsive.module.css";

/**
 * Mobile hero (under 640px): split-poster composition.
 *
 * The copy covers the left side from top to bottom: eyebrow, a big stacked
 * word-per-line headline, the red brush, the location block in the left-middle
 * and the stats pinned bottom-left above the contact bar. The portrait is
 * anchored to the bottom-right corner and scaled up so it fills the right
 * side, with the copy allowed to graze the edge of the subject.
 *
 * Short, wide screens (landscape phones and short tablets) keep the
 * side-by-side composition: a smaller portrait on the right, the headline
 * flowing on two lines and a column that reserves the transparent 60% of the
 * artwork so the copy stays clear of the subject.
 */
export function HeroMobile() {
  const { language, copy, isEnglish, font, directionClass } = useHeroContent();
  const statNumber = isEnglish ? "01" : language === "ar" ? "٠١" : "۰۱";

  const renderWords = (text: string) =>
    text.split(" ").map((word, index) => (
      <span
        key={index}
        className="block [@media(max-height:599px)_and_(min-width:480px)]:inline [@media(min-width:600px)_and_(min-height:600px)_and_(orientation:landscape)_and_(max-aspect-ratio:4/3)]:inline"
      >
        {word}{" "}
      </span>
    ));

  return (
    <section
      aria-label={copy.section}
      className={`relative isolate flex min-h-[92svh] w-full flex-col overflow-hidden border-b-2 border-white/20 bg-[#080808] bg-cover bg-right bg-no-repeat [--hero-portrait:min(124vw,calc(100svh-270px),620px)] [direction:ltr] [@media(max-height:599px)_and_(min-width:480px)]:[--hero-portrait:min(74vw,78svh,430px)] ${styles.mobile}`}
      data-lang={language}
      id="home-mobile"
      style={{
        backgroundImage: `url("${HERO_BACKGROUND.lqip}")`,
      }}
    >
      <HeroBackgroundLayers className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-right" />
      {/* Red grunge texture behind the copy */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        aria-hidden="true"
        alt=""
        className="pointer-events-none absolute -top-8 left-1/2 -z-10 h-auto w-[140%] max-w-none -translate-x-1/2 object-cover opacity-30 mix-blend-color"
        src={withBasePath("/assets/hero/hero-color-overlay.webp")}
      />
      {/* Shade: dark behind the top copy and left side, open over the right. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.5)_16%,rgba(5,5,5,0.2)_30%,transparent_44%),linear-gradient(90deg,rgba(5,5,5,0.93)_0%,rgba(5,5,5,0.8)_34%,rgba(5,5,5,0.34)_58%,rgba(5,5,5,0.1)_76%,rgba(5,5,5,0.34)_100%)]"
      />

      {/* Portrait: bottom-right, filling the right side behind the copy.
          Just the cut-out photo - no glow or shadow around it. The wrapper
          keeps its 577:630 box and inline LQIP background for the first paint;
          the boot script clears that background once the real portrait has
          loaded so no blurred halo is left behind. */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 z-0 aspect-[577/630] w-[var(--hero-portrait)]"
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

      {/* Left column: copy block top-left, location mid-left, stats bottom-left. */}
      <div
        className={`relative z-10 flex w-full flex-1 flex-col justify-between gap-[clamp(10px,1.6svh,18px)] pt-[calc(72px_+_clamp(16px,2.8svh,30px))] pr-5 pb-[calc(78px_+_env(safe-area-inset-bottom))] pl-5 min-[480px]:pr-8 min-[480px]:pl-7 [@media(max-height:599px)_and_(min-width:480px)]:pt-[calc(72px_+_clamp(8px,2.2svh,30px))] [@media(max-height:599px)_and_(min-width:480px)]:justify-start [@media(max-height:599px)_and_(min-width:480px)]:gap-2 [@media(max-height:599px)_and_(min-width:480px)]:pr-[calc(var(--hero-portrait)*0.6_+_10px)] ${directionClass} ${styles.tpColumn}`}
      >
        {/* Top block: eyebrow, stacked headline, brush. */}
        <div>
          <div
            className={`mb-[clamp(8px,1.4svh,12px)] flex items-center gap-2 [@media(max-height:700px)]:mb-1.5 ${
              isEnglish ? "" : "flex-row-reverse"
            } ${styles.tpEyebrow}`}
          >
            <span
              aria-hidden="true"
              className={`h-[2px] w-[clamp(22px,6vw,36px)] shrink-0 rounded-full bg-[linear-gradient(90deg,#c8101e_0%,#ff4b55_100%)] ${styles.tpEyebrowLine}`}
            />
            <HeroEyebrowNeon
              language={language}
              text={copy.eyebrow}
              variant="mobile"
            />
          </div>

          <h1
            className={`m-0 text-left text-[#f7f3ed] [text-shadow:0_10px_28px_rgba(0,0,0,0.6)] ${font("headline")} ${
              isEnglish
                ? "text-[clamp(29px,9vw,40px)] leading-[1.08] tracking-[-0.02em]"
                : language === "ar"
                  ? "text-[clamp(30px,10.6vw,48px)] leading-[1.14] [@media(min-height:600px)_and_(max-height:660px)]:text-[clamp(30px,9.2vw,44px)]"
                  : "text-[clamp(34px,12.6vw,56px)] leading-[1.14]"
            } [@media(max-height:599px)_and_(min-width:480px)]:text-[clamp(18px,3.3vw,28px)] [@media(max-height:599px)_and_(min-width:480px)]:leading-[1.12] ${styles.tpTitle}`}
          >
            {renderWords(copy.headlineFirst)}
            <span className="text-[#e01625] [text-shadow:0_10px_28px_rgba(200,16,30,0.35)] [@media(max-height:599px)_and_(min-width:480px)]:block [@media(min-width:600px)_and_(min-height:600px)_and_(orientation:landscape)_and_(max-aspect-ratio:4/3)]:block">
              {renderWords(copy.headlineSecond)}
            </span>
          </h1>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            aria-hidden="true"
            className={`mt-[clamp(8px,1.6svh,12px)] mb-0 mr-auto block h-auto w-[clamp(104px,32vw,170px)] opacity-95 [@media(max-height:599px)_and_(min-width:480px)]:mt-2 [@media(max-height:599px)_and_(min-width:480px)]:w-[clamp(90px,16vw,130px)] [@media(max-height:700px)]:mt-1.5 ${styles.tpBrush}`}
            height={90}
            src={withBasePath("/assets/design/red-brush.svg")}
            width={640}
          />
        </div>

        {/* Location: sits in the left column just above the middle, wrapped to
            the free strip left of the portrait and nudged up on tall screens
            so it stays beside the temple instead of the ear. */}
        <p
          className={`mt-0 mb-0 [@media(min-height:680px)]:mb-[clamp(32px,10svh,72px)] text-left leading-[1.5] text-[#e2dcd2] [text-shadow:0_4px_18px_rgba(0,0,0,0.85)] ${
            isEnglish
              ? "text-[clamp(12px,3.1vw,15px)]"
              : "text-[clamp(13px,3.6vw,16px)]"
          } ${
            isEnglish
              ? "max-w-[7.1em] self-start [@media(min-width:480px)_and_(min-height:600px)]:max-w-[8.7em]"
              : language === "ar"
                ? "max-w-[4.5em] self-end [@media(min-width:480px)_and_(min-height:600px)]:max-w-[7.4em]"
                : "max-w-[6.4em] self-end"
          } [@media(max-height:599px)_and_(min-width:480px)]:max-w-none [@media(max-height:599px)_and_(min-width:480px)]:self-stretch [@media(max-height:599px)_and_(min-width:480px)]:text-[12.5px] ${font("location")} ${styles.tpLocation}`}
        >
          {copy.location}
        </p>

        {/* <div className="hero-rise hero-delay-3 mt-[clamp(18px,2.8svh,26px)] flex flex-wrap items-stretch gap-2.5 [@media(max-height:700px)]:mt-3.5">
          <a
            className={`inline-flex min-h-[50px] grow basis-[calc(50%-0.3125rem)] items-center justify-center whitespace-nowrap bg-[#c8101e] px-4 text-[13px] leading-tight text-white shadow-[0_14px_34px_-12px_rgba(200,16,30,0.9)] transition-all duration-300 [@media(max-height:700px)]:min-h-[46px] hover:bg-[#e01625] active:scale-[0.98] active:bg-[#a20d18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] ${font("buttons")}`}
            href="#booking"
          >
            {copy.book}
          </a>
          <a
            className={`inline-flex min-h-[50px] grow basis-[calc(50%-0.3125rem)] items-center justify-center whitespace-nowrap border border-white/30 bg-white/[0.06] px-4 text-[13px] leading-tight text-white/90 backdrop-blur-sm transition-all duration-300 [@media(max-height:700px)]:min-h-[46px] hover:border-white/70 hover:bg-white/10 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] ${font("buttons")}`}
            href="#services"
          >
            {copy.services}
          </a>
        </div> */}

        {/* Stats: anchored at the bottom-left, just above the contact bar. */}
        <div className={`flex items-center gap-1 min-[400px]:gap-1.5 min-[480px]:gap-2 [@media(max-height:599px)_and_(min-width:480px)]:mt-auto ${isEnglish ? "" : "flex-row-reverse"} ${styles.tpStats}`}>
          <span
            className={`text-[clamp(26px,8.2vw,40px)] leading-none text-[#e01625] [text-shadow:0_6px_20px_rgba(200,16,30,0.4)] [@media(max-height:599px)_and_(min-width:480px)]:text-[clamp(24px,3vw,32px)] ${font("statNumber")} ${styles.tpStatNumber}`}
          >
            {statNumber}
          </span>
          <span
            aria-hidden="true"
            className={`h-[clamp(34px,9vw,46px)] w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.5),transparent)] [@media(max-height:599px)_and_(min-width:480px)]:h-[clamp(28px,4vw,36px)] ${styles.tpStatDivider}`}
          />
          <span
            className={`flex flex-col gap-0.5 text-left text-[clamp(9px,2.9vw,12.5px)] leading-[1.5] [@media(max-height:599px)_and_(min-width:480px)]:text-[clamp(9px,1.5vw,12px)] ${font("statLabel")} ${styles.tpStatLabel}`}
          >
            <span className="text-[#f0ebe3]">{copy.experience}</span>
            <span className="text-[#cdb58b]">{copy.since}</span>
          </span>
        </div>
      </div>

      {/* Bottom fade: blends the portrait and hero into the fixed bottom bar. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[calc(104px_+_env(safe-area-inset-bottom))] bg-[linear-gradient(180deg,transparent_0%,rgba(5,5,5,0.5)_45%,rgba(5,5,5,0.96)_100%)] ${styles.tpBottomFade}`}
      />
    </section>
  );
}
