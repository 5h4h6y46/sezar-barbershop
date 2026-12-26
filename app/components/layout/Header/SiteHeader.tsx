"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/app/content/ui";
import { useLanguage, type Language } from "../../providers/LanguageProvider";

const languages: { code: Language; label: string }[] = [
  { code: "fa", label: "فارسی" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

const navigationLinkClass =
  "whitespace-nowrap border-b-2 border-transparent py-2 font-bold text-white/75 transition-colors hover:border-[#c8101e] hover:text-white";

const activeLinkClass = "border-[#c8101e] text-white";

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
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const t = ui[language];

  const navItems = [
    { label: t.nav.home, href: "/", match: pathname === "/" },
    { label: t.nav.services, href: "/#services" },
    {
      label: t.nav.gallery,
      href: "/hairstyles",
      match:
        pathname === "/hairstyles" || pathname.startsWith("/hairstyles/"),
    },
    { label: t.groups.magazine, href: "/magazine", match: pathname.startsWith("/magazine") },
    { label: t.nav.locations, href: "/#locations" },
  ];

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
          return;
        }
        if (
          menuOpen &&
          ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
        ) {
          const items = Array.from(
            languageMenuRef.current?.querySelectorAll<HTMLElement>(
              '[role="menuitemradio"]',
            ) ?? [],
          );
          if (!items.length) return;
          event.preventDefault();
          const currentIndex = items.indexOf(
            document.activeElement as HTMLElement,
          );
          let nextIndex = 0;
          if (event.key === "ArrowDown") {
            nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
          } else if (event.key === "ArrowUp") {
            nextIndex =
              currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
          } else if (event.key === "End") {
            nextIndex = items.length - 1;
          }
          items[nextIndex]?.focus();
        }
      }}
    >
      <button
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-controls="language-menu"
        aria-label={t.nav.language}
        className="inline-flex min-h-[38px] items-center gap-2 border border-white/35 px-3 text-[11px] font-bold text-white transition-colors hover:border-white/70 hover:bg-white/10"
        onClick={() => setMenuOpen((open) => !open)}
        ref={languageButtonRef}
        type="button"
        dir="ltr"
      >
        <span aria-hidden="true">文</span>
        {language.toUpperCase()}
        <span aria-hidden="true" className="text-[9px]">
          ⌄
        </span>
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
              className={`block w-full px-3 py-2 text-[12px] transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none ${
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
      aria-label={t.common.brand}
    >
      <Image
        src="/logo.png"
        alt={t.common.brand}
        width={1536}
        height={1024}
        priority
        className="h-[64px] w-auto brightness-110 max-[639px]:h-[52px]"
      />
    </Link>
  );

  const desktopNavigation = (
    <nav
      aria-label={t.nav.navigation}
      className={`hidden items-center gap-[clamp(18px,2.6vw,46px)] text-[14px] min-[1025px]:flex ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      {navItems.map((item) => (
        <Link
          aria-current={item.match ? "page" : undefined}
          className={`${navigationLinkClass} ${item.match ? activeLinkClass : ""}`}
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  const tabletNavigation = (
    <nav
      aria-label={t.nav.navigation}
      className={`hidden items-center gap-[clamp(12px,2.2vw,24px)] text-[12px] min-[640px]:max-[1024px]:flex ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      {navItems
        .filter((_, index) => index === 0 || index === 2 || index === 3)
        .map((item) => (
          <Link
            aria-current={item.match ? "page" : undefined}
            className={`${navigationLinkClass} ${item.match ? activeLinkClass : ""}`}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
    </nav>
  );

  const mobileNavigation = (
    <nav
      aria-label={t.nav.navigation}
      className={`order-3 flex w-full items-center justify-center gap-[clamp(12px,4.5vw,24px)] pt-2 text-[11px] min-[640px]:hidden ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      {navItems.map((item) => (
        <Link
          aria-current={item.match ? "page" : undefined}
          className={`${navigationLinkClass} !py-1 ${item.match ? activeLinkClass : ""}`}
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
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
      <div className="mx-auto flex min-h-[72px] w-[calc(100%_-_4rem)] max-w-[1520px] items-center justify-between [direction:ltr] max-[639px]:min-h-[94px] max-[639px]:w-[calc(100%_-_2rem)] max-[639px]:flex-wrap max-[639px]:py-[10px] max-[639px]:pb-2 min-[640px]:max-[1024px]:min-h-[68px] min-[640px]:max-[1024px]:w-[calc(100%_-_3rem)]">
        {logo}
        {desktopNavigation}
        {tabletNavigation}
        <div className="flex items-center gap-2 min-[640px]:gap-3">
          {languagePicker}
          <Link
            className="group inline-flex min-h-[42px] min-w-[132px] items-center justify-center gap-2 bg-[#c8101e] px-[15px] text-[12px] font-bold text-white transition-all hover:bg-[#a20d18] hover:shadow-[0_10px_30px_rgba(200,16,30,0.22)] max-[639px]:min-h-[34px] max-[639px]:min-w-[90px] max-[639px]:px-[9px] max-[639px]:text-[10px]"
            href="/booking"
          >
            <span className="max-[639px]:hidden">{t.nav.book}</span>
            <span className="min-[640px]:hidden">{t.nav.bookShort}</span>
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
        {mobileNavigation}
      </div>
    </header>
  );
}
