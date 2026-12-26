"use client";

import {
  useLanguage,
  type Language,
} from "@/app/components/providers/LanguageProvider";
import { useDocumentMetadata } from "@/app/components/providers/useDocumentMetadata";

const NOTE_I18N: Record<string, Record<"fa" | "ar", string>> = {
  "Variable 100–900 · Persian/Arabic + Latin · body default": {
    fa: "متغیر ۱۰۰–۹۰۰ · فارسی/عربی + لاتین · فونت پیش‌فرض متن",
    ar: "متغير 100–900 · فارسي/عربي + لاتيني · الخط الافتراضي للنص",
  },
  "Variable 200–1000 · Arabic/Persian + Latin": {
    fa: "متغیر ۲۰۰–۱۰۰۰ · عربی/فارسی + لاتین",
    ar: "متغير 200–1000 · عربي/فارسي + لاتيني",
  },
  "400 · Latin display": { fa: "۴۰۰ · نمایشی لاتین", ar: "400 · عرضي لاتيني" },
  "400 · Persian/Arabic display · no Latin (falls back to Anton)": {
    fa: "۴۰۰ · نمایشی فارسی/عربی · بدون لاتین (جایگزین: Anton)",
    ar: "400 · عرضي فارسي/عربي · بدون لاتيني (البديل: Anton)",
  },
  "700 · Persian/Arabic + Latin display": {
    fa: "۷۰۰ · نمایشی فارسی/عربی + لاتین",
    ar: "700 · عرضي فارسي/عربي + لاتيني",
  },
  "Arabic/Persian + Latin · 400, 700, italic, bold italic": {
    fa: "عربی/فارسی + لاتین · ۴۰۰، ۷۰۰، ایتالیک، ایتالیک ضخیم",
    ar: "عربي/فارسي + لاتيني · 400، 700، مائل، مائل عريض",
  },
  "Arabic/Persian + Latin · 400, 700": {
    fa: "عربی/فارسی + لاتین · ۴۰۰، ۷۰۰",
    ar: "عربي/فارسي + لاتيني · 400، 700",
  },
  "400 · Persian/Arabic + Latin display": {
    fa: "۴۰۰ · نمایشی فارسی/عربی + لاتین",
    ar: "400 · عرضي فارسي/عربي + لاتيني",
  },
  "Arabic/Persian + Latin · 200–800": {
    fa: "عربی/فارسی + لاتین · ۲۰۰–۸۰۰",
    ar: "عربي/فارسي + لاتيني · 200–800",
  },
  "Arabic/Persian (Nastaliq) + Latin · 400–700": {
    fa: "عربی/فارسی (نستعلیق) + لاتین · ۴۰۰–۷۰۰",
    ar: "عربي/فارسي (نستعليق) + لاتيني · 400–700",
  },
  "400 · Arabic + Latin display": {
    fa: "۴۰۰ · نمایشی عربی + لاتین",
    ar: "400 · عرضي عربي + لاتيني",
  },
};

const WEIGHT_I18N: Record<string, Record<"fa" | "ar", string>> = {
  Regular: { fa: "عادی", ar: "عادي" },
  Bold: { fa: "ضخیم", ar: "عريض" },
  Italic: { fa: "ایتالیک", ar: "مائل" },
  "Bold Italic": { fa: "ایتالیک ضخیم", ar: "مائل عريض" },
  "200 ExtraLight": { fa: "۲۰۰ فوق‌سبک", ar: "200 فائق النحافة" },
  "300 Light": { fa: "۳۰۰ سبک", ar: "300 خفيف" },
  "400 Regular": { fa: "۴۰۰ عادی", ar: "400 عادي" },
  "500 Medium": { fa: "۵۰۰ متوسط", ar: "500 متوسط" },
  "600 SemiBold": { fa: "۶۰۰ نیمه‌ضخیم", ar: "600 شبه عريض" },
  "700 Bold": { fa: "۷۰۰ ضخیم", ar: "700 عريض" },
  "800 ExtraBold": { fa: "۸۰۰ فوق‌ضخیم", ar: "800 فائق العرض" },
};

const copy: Record<
  Language,
  { kicker: string; title: string; intro: string; core: string; multi: string; latin: string }
> = {
  fa: {
    kicker: "سزار · تایپوگرافی",
    title: "تست فونت‌ها",
    intro:
      "همه فونت‌های ثبت‌شده در پروژه، همراه با نمونه‌هایی به فارسی، عربی و انگلیسی. هر فونت را با افزودن کلاس آن به هر عنصری اعمال کنید. متن فارسی/عربی در فونت‌های فقط لاتین با فونت جایگزین وزیرمتن نمایش داده می‌شود.",
    core: "فونت‌های اصلی",
    multi: "فارسی / عربی + لاتین",
    latin: "نمایشی لاتین / گرافیتی",
  },
  en: {
    kicker: "Sezar · Typography",
    title: "Font Test",
    intro:
      "Every font registered in the project, with samples in Persian, Arabic, and English. Apply a font anywhere by using its class. Persian/Arabic text in Latin-only fonts shows the Vazirmatn fallback.",
    core: "Core fonts",
    multi: "Persian / Arabic + Latin",
    latin: "Latin display / graffiti",
  },
  ar: {
    kicker: "سيزار · الخطوط",
    title: "اختبار الخطوط",
    intro:
      "جميع الخطوط المسجلة في المشروع، مع نماذج باللغات الفارسية والعربية والإنجليزية. طبّق أي خط في أي مكان باستخدام صنفه. النص الفارسي/العربي في الخطوط اللاتينية فقط يظهر بخط Vazirmatn الاحتياطي.",
    core: "الخطوط الأساسية",
    multi: "الفارسية / العربية + اللاتينية",
    latin: "اللاتينية العرضية / الغرافيتي",
  },
};

type FontEntry = {
  className: string;
  name: string;
  note: string;
  weights?: { label: string; className: string }[];
};

const coreFonts: FontEntry[] = [
  {
    className: "font-vazirmatn",
    name: "Vazirmatn",
    note: "Variable 100–900 · Persian/Arabic + Latin · body default",
  },
  {
    className: "font-cairo",
    name: "Cairo",
    note: "Variable 200–1000 · Arabic/Persian + Latin",
  },
  {
    className: "font-anton",
    name: "Anton",
    note: "400 · Latin display",
  },
  {
    className: "font-titr-stencil",
    name: "Titr Stencil",
    note: "400 · Persian/Arabic display · no Latin (falls back to Anton)",
  },
  {
    className: "font-titr-zebr",
    name: "Titr Zebr",
    note: "700 · Persian/Arabic + Latin display",
  },
];

const multilingualFonts: FontEntry[] = [
  {
    className: "font-amiri",
    name: "Amiri",
    note: "Arabic/Persian + Latin · 400, 700, italic, bold italic",
    weights: [
      { label: "Regular", className: "font-normal" },
      { label: "Bold", className: "font-bold" },
      { label: "Italic", className: "font-normal italic" },
      { label: "Bold Italic", className: "font-bold italic" },
    ],
  },
  {
    className: "font-aref-ruqaa",
    name: "Aref Ruqaa",
    note: "Arabic/Persian + Latin · 400, 700",
    weights: [
      { label: "Regular", className: "font-normal" },
      { label: "Bold", className: "font-bold" },
    ],
  },
  {
    className: "font-lalezar",
    name: "Lalezar",
    note: "400 · Persian/Arabic + Latin display",
  },
  {
    className: "font-lateef",
    name: "Lateef",
    note: "Arabic/Persian + Latin · 200–800",
    weights: [
      { label: "200 ExtraLight", className: "font-extralight" },
      { label: "300 Light", className: "font-light" },
      { label: "400 Regular", className: "font-normal" },
      { label: "500 Medium", className: "font-medium" },
      { label: "600 SemiBold", className: "font-semibold" },
      { label: "700 Bold", className: "font-bold" },
      { label: "800 ExtraBold", className: "font-extrabold" },
    ],
  },
  {
    className: "font-noto-nastaliq-urdu",
    name: "Noto Nastaliq Urdu",
    note: "Arabic/Persian (Nastaliq) + Latin · 400–700",
    weights: [
      { label: "400 Regular", className: "font-normal" },
      { label: "500 Medium", className: "font-medium" },
      { label: "600 SemiBold", className: "font-semibold" },
      { label: "700 Bold", className: "font-bold" },
    ],
  },
  {
    className: "font-rakkas",
    name: "Rakkas",
    note: "400 · Arabic + Latin display",
  },
];

const latinFonts: FontEntry[] = [
  { className: "font-against-myself", name: "Against Myself", note: "400 · Latin display" },
  { className: "font-beograd", name: "Beograd", note: "400 · Latin display" },
  { className: "font-bopollux", name: "Bopollux", note: "400 · Latin display" },
  { className: "font-neo-bopollux", name: "Neo Bopollux", note: "400 · Latin display" },
  { className: "font-degrassi", name: "Degrassi", note: "400 · Latin display" },
  { className: "font-degrassi-front", name: "Degrassi Front", note: "400 · Latin display" },
  { className: "font-degrassi-back", name: "Degrassi Back", note: "400 · Latin display" },
  { className: "font-diavolo", name: "DIAVOLO", note: "400 · Latin display" },
  { className: "font-don-graffiti", name: "Don Graffiti", note: "400 · Latin display" },
  { className: "font-eater", name: "Eater", note: "400 · Latin display" },
  { className: "font-edo-sz", name: "Edo SZ", note: "400 · Latin display" },
  { className: "font-graffiti-desiderium", name: "Graffiti_desiderium", note: "400 · Latin display" },
  { className: "font-graffonti-3d-drop", name: "Graffonti 3D Drop", note: "400 · Latin display" },
  { className: "font-graffonti-atomic-bomb", name: "Graffonti Atomic Bomb", note: "400 · Latin display" },
  { className: "font-graffonti-gradient-fill", name: "Graffonti Gradient Fill", note: "400 · Latin display" },
  { className: "font-hoax-vandal", name: "Hoax Vandal", note: "400 · Latin display" },
  { className: "font-hvd-peace", name: "HVD Peace", note: "400 · Latin display" },
  { className: "font-jacquard-24", name: "Jacquard 24", note: "400 · Latin display" },
  { className: "font-johnny-cyanide", name: "Johnnycyanide", note: "400 · Latin display" },
  { className: "font-maelstrom", name: "MAELSTROM", note: "400 · Latin display" },
  { className: "font-most-wazted", name: "Most Wazted", note: "400 · Latin display" },
  { className: "font-oi", name: "Oi", note: "400 · Latin display" },
  { className: "font-permanent-marker", name: "Permanent Marker", note: "400 · Latin display" },
  { className: "font-punk-kid", name: "Punk Kid", note: "400 · Latin display" },
  { className: "font-sotra", name: "Sotra", note: "400 · Latin display" },
  { className: "font-street-toxic", name: "Street Toxic", note: "400 · Latin display" },
];

function FontCard({
  font,
  language,
}: {
  font: FontEntry;
  language: Language;
}) {
  const note =
    language === "fa" || language === "ar"
      ? NOTE_I18N[font.note]?.[language] ?? font.note
      : font.note;

  return (
    <article className="grid gap-5 border-b border-white/10 py-8 md:grid-cols-[260px_1fr] md:gap-8">
      <div className="min-w-0">
        <code
          dir="ltr"
          className="block break-all font-mono text-[13px] text-[#dfc08c]"
        >
          .{font.className}
        </code>
        <h2 className="mt-1 text-[18px] font-bold text-white">{font.name}</h2>
        <p dir="ltr" className="mt-1.5 text-left text-[12px] leading-relaxed text-white/55">
          {note}
        </p>
      </div>

      <div className="min-w-0 space-y-3">
        <p
          dir="rtl"
          lang="fa"
          className={`${font.className} text-[clamp(24px,3vw,38px)] leading-[1.75] text-[#f7f3ed]`}
        >
          استایل، اعتماد، شخصیت — استایل معمولی اینجا نداریم ۰۱۲۳۴۵۶۷۸۹
        </p>
        <p
          dir="rtl"
          lang="ar"
          className={`${font.className} text-[clamp(24px,3vw,38px)] leading-[1.75] text-[#d6d0c6]`}
        >
          أناقة، ثقة، شخصية — هنا لا مكان للأسلوب العادي ٠١٢٣٤٥٦٧٨٩
        </p>
        <p
          dir="ltr"
          lang="en"
          className={`${font.className} text-[clamp(22px,2.7vw,34px)] leading-[1.3] text-[#e01625]`}
        >
          Style, confidence, character — Ordinary style doesn&apos;t belong here 0123456789
        </p>

        {font.weights && (
          <div
            dir="ltr"
            className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-3 text-[19px] text-white/80"
          >
            {font.weights.map((weight) => {
              const label =
                language === "fa" || language === "ar"
                  ? WEIGHT_I18N[weight.label]?.[language] ?? weight.label
                  : weight.label;
              return (
                <span key={weight.label} className={`${font.className} ${weight.className}`}>
                  {label}: Style 1999
                </span>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

function FontSection({
  title,
  fonts,
  language,
}: {
  title: string;
  fonts: FontEntry[];
  language: Language;
}) {
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="mb-2 flex items-baseline gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-[#dfc08c]">
        {title}
        <span className="font-normal tracking-normal text-white/40">({fonts.length})</span>
      </h2>
      {fonts.map((font) => (
        <FontCard key={font.className} font={font} language={language} />
      ))}
    </section>
  );
}

export function FontTestContent() {
  const { language } = useLanguage();
  const t = copy[language];
  const isEnglish = language === "en";

  useDocumentMetadata({
    title: `${t.title} | ${isEnglish ? "Sezar" : language === "ar" ? "سيزار" : "سزار"}`,
  });

  return (
    <main className="min-h-screen bg-[#080808] px-5 pb-24 pt-28 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header
          className="border-b border-white/15 pb-8"
          dir={isEnglish ? "ltr" : "rtl"}
        >
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#dfc08c]">
            {t.kicker}
          </p>
          <h1 className="mt-3 text-[clamp(30px,4vw,54px)] font-black leading-tight">
            {t.title}
          </h1>
          <p
            className={`mt-3 max-w-[760px] text-[14px] leading-relaxed text-white/60 ${
              isEnglish ? "text-left" : "text-right"
            }`}
          >
            {t.intro}
          </p>
        </header>

        <FontSection title={t.core} fonts={coreFonts} language={language} />
        <FontSection title={t.multi} fonts={multilingualFonts} language={language} />
        <FontSection title={t.latin} fonts={latinFonts} language={language} />
      </div>
    </main>
  );
}
