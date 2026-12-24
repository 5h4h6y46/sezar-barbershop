"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage, type Language } from "../../providers/LanguageProvider";

const languages: { code: Language; label: string }[] = [
  { code: "fa", label: "فارسی" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

const navigationLinkClass =
  "border-b border-transparent py-2 font-bold text-white/80 transition-colors hover:border-[#c8101e] hover:text-white";

const headerCopy = {
  fa: {
    home: "خانه",
    services: "خدمات",
    gallery: "گالری",
    locations: "شعبه‌ها",
    booking: "رزرو وقت",
    bookingShort: "رزرو وقت",
    language: "انتخاب زبان",
    navigation: "ناوبری اصلی",
  },
  en: {
    home: "Home",
    services: "Services",
    gallery: "Gallery",
    locations: "Locations",
    booking: "Book an appointment",
    bookingShort: "Book now",
    language: "Choose language",
    navigation: "Main navigation",
  },
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    gallery: "المعرض",
    locations: "الفروع",
    booking: "احجز موعدًا",
    bookingShort: "احجز",
    language: "اختر اللغة",
    navigation: "التنقل الرئيسي",
  },
} satisfies Record<Language, Record<string, string>>;

export function HeaderPortraitLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[75px] left-1/2 z-20 h-px w-[93%] -translate-x-1/2 bg-white/25"
    />
  );
}

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const copy = headerCopy[language];

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !languageMenuRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  const languagePicker = (
    <div
      className="relative"
      ref={languageMenuRef}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
          languageButtonRef.current?.focus();
        }
      }}
    >
      <button
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-controls="language-menu"
        aria-label={copy.language}
        className="inline-flex min-h-[38px] items-center gap-2 border border-white/35 px-3 text-[11px] font-bold text-white transition-colors hover:border-white/70 hover:bg-white/10"
        onClick={() => setMenuOpen((open) => !open)}
        ref={languageButtonRef}
        type="button"
      >
        <span aria-hidden="true">文</span>
        {language.toUpperCase()}
        <span aria-hidden="true" className="text-[9px]">⌄</span>
      </button>
      {menuOpen && (
        <div
          className={`absolute top-full right-0 z-10 mt-2 min-w-[132px] border border-white/15 bg-[#11100f] p-1 shadow-xl ${
            language === "en" ? "[direction:ltr]" : "[direction:rtl]"
          }`}
          id="language-menu"
          role="menu"
        >
          {languages.map((option) => (
            <button
              aria-checked={language === option.code}
              className={`block w-full px-3 py-2 text-[12px] transition-colors hover:bg-white/10 ${
                language === "en" ? "text-left" : "text-right"
              } ${language === option.code ? "text-[#d3b789]" : "text-white/85"}`}
              key={option.code}
              onClick={() => {
                setLanguage(option.code);
                setMenuOpen(false);
              }}
              role="menuitemradio"
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const logo = (
    <Link
      className="flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03]"
      href="/"
      aria-label="سزار"
    >
      <Image
        src="/logo.png"
        alt="سزار"
        width={1536}
        height={1024}
        className="h-[64px] w-auto brightness-110 max-[639px]:h-[52px]"
      />
    </Link>
  );

  const desktopNavigation = (
    <nav
      aria-label={copy.navigation}
      className={`hidden items-center gap-[clamp(20px,3vw,54px)] text-[14px] min-[1025px]:flex ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      <a className={navigationLinkClass} href="#home-desktop">{copy.home}</a>
      <a className={navigationLinkClass} href="#services">{copy.services}</a>
      <a className={navigationLinkClass} href="#gallery">{copy.gallery}</a>
      <a className={navigationLinkClass} href="#locations">{copy.locations}</a>
    </nav>
  );

  const tabletNavigation = (
    <nav
      aria-label={copy.navigation}
      className={`hidden items-center gap-[clamp(15px,2.5vw,28px)] text-[12px] min-[640px]:max-[1024px]:flex ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      <a className={navigationLinkClass} href="#home-desktop">{copy.home}</a>
      <a className={navigationLinkClass} href="#services">{copy.services}</a>
      <a className={navigationLinkClass} href="#locations">{copy.locations}</a>
    </nav>
  );

  const mobileNavigation = (
    <nav
      aria-label={copy.navigation}
      className={`order-3 flex w-full items-center justify-center gap-[clamp(14px,6vw,26px)] pt-2 text-[11px] min-[640px]:hidden ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      <a className={navigationLinkClass} href="#home-desktop">{copy.home}</a>
      <a className={navigationLinkClass} href="#services">{copy.services}</a>
      <a className={navigationLinkClass} href="#locations">{copy.locations}</a>
    </nav>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#080808]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent max-[639px]:border-white/10 max-[639px]:bg-[#080808]/90 max-[639px]:backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex min-h-[72px] w-[calc(100%_-_4rem)] max-w-[1680px] items-center justify-between [direction:ltr] max-[639px]:min-h-[94px] max-[639px]:w-[calc(100%_-_2rem)] max-[639px]:flex-wrap max-[639px]:py-[10px] max-[639px]:pb-2 min-[640px]:max-[1024px]:min-h-[68px] min-[640px]:max-[1024px]:w-[calc(100%_-_3rem)]">
        {logo}
        {desktopNavigation}
        {tabletNavigation}
        <div className="flex items-center gap-2 min-[640px]:gap-3">
          {languagePicker}
          <a
            className="group inline-flex min-h-[42px] min-w-[132px] items-center justify-center gap-2 bg-[#c8101e] px-[15px] text-[12px] font-bold text-white transition-all hover:bg-[#a20d18] hover:shadow-[0_10px_30px_rgba(200,16,30,0.22)] max-[639px]:min-h-[34px] max-[639px]:min-w-[90px] max-[639px]:px-[9px] max-[639px]:text-[10px]"
            href="#booking"
          >
            <span className="max-[639px]:hidden">{copy.booking}</span>
            <span className="min-[640px]:hidden">{copy.bookingShort}</span>
            <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
        {mobileNavigation}
      </div>
    </header>
  );
}
