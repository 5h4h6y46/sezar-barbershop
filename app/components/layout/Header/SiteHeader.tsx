"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/app/content/ui";
import { EASE_OUT } from "@/lib/animations";
import { localizedPath } from "@/lib/locale";
import { withBasePath } from "@/lib/site-paths";
import { useLanguage, type Language } from "../../providers/LanguageProvider";
import { LocalizedLink } from "../../providers/LocalizedLink";
import { useRoutePathname } from "../../providers/useRoutePathname";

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
  const { language } = useLanguage();
  // Locale-stripped route path, so each language option links to the same
  // page in that language (`/en/about/`, `/ar/about/`, `/about/`).
  const pathname = useRoutePathname();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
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

  const closeMenus = () => {
    setLanguageMenuOpen(false);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closeOnHistoryNavigation = () => {
      setLanguageMenuOpen(false);
      setMobileMenuOpen(false);
    };

    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => window.removeEventListener("popstate", closeOnHistoryNavigation);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setLanguageMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setMobileMenuOpen(false);
      mobileMenuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    // Same condition as the site-wide desktop-mode variant (see globals.css).
    const desktopQuery = window.matchMedia(
      "(min-width: 1025px), (min-width: 640px) and (max-width: 1024px) and (min-height: 600px) and (min-aspect-ratio: 4/3)",
    );
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  const languagePicker = (
    <div
      className="relative"
      ref={languageMenuRef}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setLanguageMenuOpen(false);
          languageButtonRef.current?.focus();
          return;
        }
        if (
          languageMenuOpen &&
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
        aria-expanded={languageMenuOpen}
        aria-haspopup="menu"
        aria-controls="language-menu"
        aria-label={t.nav.language}
        className="inline-flex min-h-[42px] items-center gap-2 border border-white/35 px-3 text-[11px] font-bold text-white transition-colors hover:border-white/70 hover:bg-white/10 desktop-mode:min-h-[38px]"
        onClick={() => {
          setMobileMenuOpen(false);
          setLanguageMenuOpen((open) => !open);
        }}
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
      <AnimatePresence>
        {languageMenuOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`absolute top-full right-0 z-10 mt-2 min-w-[132px] origin-top border border-white/15 bg-[#11100f] p-1 shadow-xl ${
              language === "en" ? "[direction:ltr]" : "[direction:rtl]"
            }`}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            id="language-menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            role="menu"
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            {languages.map((option) => (
              <Link
                aria-checked={language === option.code}
                className={`block w-full px-3 py-2 text-[12px] transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none ${
                  language === "en" ? "text-left" : "text-right"
                } ${language === option.code ? "text-[#d3b789]" : "text-white/85"}`}
                href={localizedPath(pathname, option.code)}
                hrefLang={option.code}
                key={option.code}
                lang={option.code}
                onClick={() => setLanguageMenuOpen(false)}
                role="menuitemradio"
              >
                {option.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const logo = (
    <LocalizedLink
      className="flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03]"
      href="/"
      aria-label={t.common.brand}
      onClick={closeMenus}
    >
      <Image
        src={withBasePath("/sezar-barbershop-logo.webp")}
        alt={t.common.brand}
        width={160}
        height={135}
        priority
        className="h-[52px] w-auto brightness-110 desktop-mode:h-[64px]"
      />
    </LocalizedLink>
  );

  const desktopNavigation = (
    <nav
      aria-label={t.nav.navigation}
      className={`hidden items-center gap-[clamp(18px,2.6vw,46px)] text-[14px] desktop-mode:flex desktop-tab:gap-[clamp(12px,1.9vw,24px)] desktop-tab:text-[13px] ${
        language === "en" ? "[direction:ltr]" : "[direction:rtl]"
      }`}
    >
      {navItems.map((item) => (
        <LocalizedLink
          aria-current={item.match ? "page" : undefined}
          className={`${navigationLinkClass} ${item.match ? activeLinkClass : ""}`}
          href={item.href}
          key={item.href}
          onClick={closeMenus}
        >
          {item.label}
        </LocalizedLink>
      ))}
    </nav>
  );

  const mobileMenuButton = (
    <button
      aria-controls="mobile-navigation-menu"
      aria-expanded={mobileMenuOpen}
      aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
      className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center border border-white/35 text-white transition-colors hover:border-white/70 hover:bg-white/10 desktop-mode:hidden"
      onClick={() => {
        setLanguageMenuOpen(false);
        setMobileMenuOpen((open) => !open);
      }}
      ref={mobileMenuButtonRef}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        {mobileMenuOpen ? (
          <path d="M6 6l12 12M18 6 6 18" />
        ) : (
          <path d="M4 7h16M4 12h16M4 17h16" />
        )}
      </svg>
    </button>
  );

  const mobileNavigation = (
    <AnimatePresence initial={false}>
      {mobileMenuOpen && (
        <motion.nav
          animate={{ height: "auto", opacity: 1 }}
          aria-label={t.nav.navigation}
          className={`overflow-hidden border-t border-white/10 px-4 pb-2 desktop-mode:hidden ${
            language === "en" ? "[direction:ltr]" : "[direction:rtl]"
          }`}
          exit={{ height: 0, opacity: 0 }}
          id="mobile-navigation-menu"
          initial={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          {navItems.map((item) => (
            <LocalizedLink
              aria-current={item.match ? "page" : undefined}
              className={`flex min-h-[52px] items-center justify-between gap-4 border-b border-white/10 px-2 text-[15px] font-bold transition-colors last:border-b-0 focus-visible:bg-white/[0.06] focus-visible:text-white ${
                item.match
                  ? "text-white"
                  : "text-white/75 hover:bg-white/[0.04] hover:text-white"
              }`}
              href={item.href}
              key={item.href}
              onClick={closeMenus}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-[18px] w-[3px] shrink-0 ${
                    item.match ? "bg-[#c8101e]" : "bg-white/15"
                  }`}
                />
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className={`text-[13px] ${
                  item.match ? "text-[#c8101e]" : "text-white/30"
                }`}
              >
                ↗
              </span>
            </LocalizedLink>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b text-white transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || mobileMenuOpen
          ? "border-white/10 bg-[#080808]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-white/10 bg-[#080808]/90 backdrop-blur-xl desktop-mode:border-transparent desktop-mode:bg-transparent desktop-mode:backdrop-blur-none"
      }`}
      ref={headerRef}
    >
      <div className="mx-auto flex min-h-[72px] w-[calc(100%_-_2rem)] max-w-[1520px] items-center justify-between [direction:ltr] desktop-mode:w-[calc(100%_-_4rem)] desktop-tab:w-[calc(100%_-_3rem)]">
        {logo}
        {desktopNavigation}
        <div className="flex items-center gap-2 desktop-mode:gap-3">
          {languagePicker}
          <LocalizedLink
            className="group hidden min-h-[42px] min-w-[132px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#c8101e] px-[15px] text-[12px] font-bold text-white transition-all hover:bg-[#a20d18] hover:shadow-[0_10px_30px_rgba(200,16,30,0.22)] desktop-mode:inline-flex"
            href="/booking"
            onClick={closeMenus}
          >
            {t.nav.book}
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </LocalizedLink>
          {mobileMenuButton}
        </div>
      </div>
      {mobileNavigation}
    </header>
  );
}
