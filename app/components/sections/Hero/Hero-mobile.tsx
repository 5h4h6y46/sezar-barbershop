"use client";

import { useEffect, useState } from "react";
import { useHeroContent } from "./Hero-shared";
import styles from "./Hero-responsive.module.css";

/**
 * Mobile hero (also used by portrait / narrow tablets): the copy sits above
 * the portrait, the portrait is anchored to the bottom edge of the screen,
 * and the stats in the bottom-left corner reveal as the page is scrolled.
 */
export function HeroMobile() {
  const { language, copy, isEnglish, font, directionClass } = useHeroContent();
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const updateStats = () => setStatsVisible(window.scrollY > 24);
    updateStats();
    window.addEventListener("scroll", updateStats, { passive: true });
    return () => window.removeEventListener("scroll", updateStats);
  }, []);

  return (
    <section
      aria-label={copy.section}
      className={`relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden border-b-2 border-white/20 bg-[#080808] bg-[url('/assets/hero-bg-1.png')] bg-cover bg-center bg-no-repeat [direction:ltr] ${styles.mobile}`}
      id="home-mobile"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        aria-hidden="true"
        alt=""
        className="pointer-events-none absolute -top-8 left-1/2 -z-10 h-auto w-[130%] max-w-none -translate-x-1/2 object-cover opacity-35 mix-blend-color"
        src="/assets/design/sezar/lkkl.png"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,6,6,0.88)_0%,rgba(6,6,6,0.5)_28%,rgba(6,6,6,0.38)_55%,rgba(6,6,6,0.85)_100%)]"
      />

      <div
        className={`relative z-10 shrink-0 px-5 pt-[calc(94px_+_clamp(10px,3svh,32px))] min-[640px]:px-10 min-[640px]:pt-[calc(68px_+_clamp(16px,4svh,48px))] ${
          isEnglish
            ? "self-start text-left"
            : "self-end text-right min-[640px]:self-start"
        } ${directionClass}`}
      >
        <div className="w-full max-w-[600px]">
          <p
            className={`mb-3 flex items-center gap-2.5 text-[11px] text-[#dfc08c] min-[640px]:mb-4 min-[640px]:text-[13px] ${
              isEnglish
                ? "uppercase tracking-[0.2em]"
                : "tracking-[0.08em]"
            } ${font("eyebrow")}`}
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-7 shrink-0 bg-[linear-gradient(90deg,#c8101e_0%,#ff4b55_100%)]"
            />
            {copy.eyebrow}
          </p>

          <h1
            className={`m-0 text-[#f7f3ed] [text-shadow:0_12px_34px_rgba(0,0,0,0.5)] ${
              isEnglish
                ? "text-[clamp(34px,10vw,58px)] leading-[1.16] tracking-[-0.03em]"
                : "text-[clamp(36px,11vw,64px)] leading-[1.2]"
            } ${font("headline")}`}
          >
            {copy.headlineFirst}
            <br />
            <span className="text-[#e01625] [text-shadow:0_12px_34px_rgba(200,16,30,0.32)]">
              {copy.headlineSecond}
            </span>
          </h1>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            aria-hidden="true"
            className={`my-2.5 block h-auto w-[140px] opacity-95 min-[640px]:w-[180px] ${
              isEnglish ? "mr-auto" : "ml-auto min-[640px]:ml-0 min-[640px]:mr-auto"
            }`}
            height={90}
            src="/assets/design/red-brush.svg"
            width={640}
          />

          <p
            className={`m-0 text-[14px] leading-[1.75] text-[#d6d0c6] min-[640px]:text-[16px] ${font("location")}`}
          >
            {copy.location}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 min-[640px]:mt-6 min-[640px]:gap-3">
            <a
              className={`inline-flex min-h-[46px] items-center justify-center bg-[#c8101e] px-5 text-[13px] text-white shadow-[0_16px_38px_-14px_rgba(200,16,30,0.85)] transition-colors hover:bg-[#e01625] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] min-[640px]:min-h-[48px] min-[640px]:px-6 ${font("buttons")}`}
              href="#booking"
            >
              {copy.book}
            </a>
            <a
              className={`inline-flex min-h-[46px] items-center justify-center border border-white/30 bg-white/[0.04] px-4 text-[13px] text-white/90 backdrop-blur-[2px] transition-colors hover:border-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] min-[640px]:min-h-[48px] min-[640px]:px-5 ${font("buttons")}`}
              href="#services"
            >
              {copy.services}
            </a>
          </div>
        </div>
      </div>

      {/* Portrait sits under the copy and its bottom edge is flush with the
          bottom of the screen. */}
      <div className="pointer-events-none relative z-0 min-h-[clamp(240px,42svh,520px)] w-full flex-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="absolute inset-0 h-full w-full object-contain object-bottom [filter:drop-shadow(0_-12px_30px_rgba(0,0,0,0.35))]"
          decoding="async"
          fetchPriority="high"
          src="/assets/design/sezar/hero-portrait.webp"
          alt={copy.portraitAlt}
        />
      </div>

      {/* Stats: bottom-left, revealed on scroll. */}
      <div
        className={`absolute bottom-[calc(78px_+_env(safe-area-inset-bottom))] left-5 z-20 flex items-center gap-2.5 transition-all duration-500 ease-out min-[640px]:bottom-8 min-[640px]:left-8 min-[640px]:gap-3 ${
          statsVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        } ${isEnglish ? "[direction:ltr]" : "[direction:rtl]"}`}
      >
        <span
          className={`text-[28px] leading-none text-[#e01625] [text-shadow:0_8px_24px_rgba(200,16,30,0.35)] min-[640px]:text-[34px] ${font("statNumber")}`}
        >
          {isEnglish ? "01" : language === "ar" ? "٠١" : "۰۱"}
        </span>
        <span
          aria-hidden="true"
          className="h-[30px] w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.45),transparent)] min-[640px]:h-[38px]"
        />
        <span
          className={`flex flex-col gap-0.5 text-[10px] leading-[1.6] min-[640px]:text-[12px] ${font("statLabel")} ${
            isEnglish ? "text-left" : "text-right"
          }`}
        >
          <span className="text-[#f0ebe3]">{copy.experience}</span>
          <span className="text-[#cdb58b]">{copy.since}</span>
        </span>
      </div>
    </section>
  );
}
