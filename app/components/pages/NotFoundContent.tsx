"use client";

import { useLanguage, type Language } from "@/app/components/providers/LanguageProvider";
import { LocalizedLink as Link } from "@/app/components/providers/LocalizedLink";
import { useDocumentMetadata } from "@/app/components/providers/useDocumentMetadata";
import { ui } from "@/app/content/ui";
import { HomeBackground } from "../sections/HomeBackground/HomeBackground";

const copy: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    text: string;
    home: string;
    booking: string;
    magazine: string;
  }
> = {
  fa: {
    eyebrow: "خطای ۴۰۴",
    title: "این صفحه عوض شده یا دیگه وجود نداره",
    text: "نگران نباش، استایلت سر جاشه. از لینک‌های زیر راهت رو ادامه بده یا مستقیم نوبتت رو رزرو کن.",
    home: "بازگشت به خانه",
    booking: "رزرو نوبت",
    magazine: "ورود به مجله",
  },
  en: {
    eyebrow: "Error 404",
    title: "This page moved or no longer exists",
    text: "Don't worry, your style is safe. Use one of the links below or book your appointment directly.",
    home: "Back to home",
    booking: "Book an appointment",
    magazine: "Browse the magazine",
  },
  ar: {
    eyebrow: "خطأ 404",
    title: "هذه الصفحة تغيّرت أو لم تعد موجودة",
    text: "لا تقلق، أناقتك في أمان. تابع من الروابط أدناه أو احجز موعدك مباشرة.",
    home: "العودة إلى الرئيسية",
    booking: "احجز موعدًا",
    magazine: "تصفح المجلة",
  },
};

export default function NotFound() {
  const { language } = useLanguage();
  const t = copy[language];

  useDocumentMetadata({
    title: `404 | ${ui[language].common.brand}`,
    siteName: ui[language].seo.siteName,
    locale: ui[language].seo.ogLocale,
  });

  return (
    <main
      className="site-bg-4 relative flex min-h-screen items-center overflow-x-clip bg-[#080808] pb-16 text-white outline-none desktop-mode:pb-0"
      dir={language === "en" ? "ltr" : "rtl"}
      id="main-content"
      lang={language}
      tabIndex={-1}
    >
      <HomeBackground />
      <section className="relative z-10 mx-auto w-[calc(100%_-_2rem)] max-w-[1240px] py-[150px] sm:w-[calc(100%_-_3rem)]">
        <div className="relative overflow-hidden border border-white/10 bg-[#0c0b0a]/85 p-7 sm:p-12 lg:p-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -top-16 h-64 w-64 rounded-full bg-[#c8101e]/15 blur-3xl"
          />
          <p className="mb-4 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] text-[#dfc08c]">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#c8101e]" />
            {t.eyebrow}
          </p>
          <p
            aria-hidden="true"
            className="m-0 font-titr-zebr text-[clamp(68px,12vw,150px)] leading-none text-[#c8101e]/25"
          >
            404
          </p>
          <h1 className="m-0 mt-2 max-w-3xl font-titr-zebr text-[clamp(28px,4vw,52px)] leading-[1.5] text-[#f7f3ed]">
            {t.title}
          </h1>
          <p className="mb-8 mt-4 max-w-xl text-[14px] leading-[2] text-white/65">
            {t.text}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-[46px] items-center justify-center bg-[#c8101e] px-5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#e01625]"
              href="/"
            >
              {t.home}
            </Link>
            <Link
              className="inline-flex min-h-[46px] items-center justify-center border border-white/20 bg-white/[0.03] px-5 text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/60 hover:text-white"
              href="/booking"
            >
              {t.booking}
            </Link>
            <Link
              className="inline-flex min-h-[46px] items-center justify-center border border-white/20 bg-white/[0.03] px-5 text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/60 hover:text-white"
              href="/magazine"
            >
              {t.magazine}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
