import type { Metadata } from "next";
import { Anton, Cairo, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/site-paths";
import { fontVariables } from "./fonts";
import { SiteFooter } from "./components/layout/Footer/SiteFooter";
import { SiteHeader } from "./components/layout/Header/SiteHeader";
import { BackToTop } from "./components/layout/BackToTop";
import { MobileContactBar } from "./components/layout/MobileContactBar";
import { SkipLink } from "./components/layout/SkipLink";
import { MotionProvider } from "./components/motion/MotionProvider";
import { LanguageProvider } from "./components/providers/LanguageProvider";
import { PageJsonLd } from "./components/seo/PageJsonLd";
import { SiteJsonLd } from "./components/seo/SiteJsonLd";
import { pages } from "./content/site";
import { ui } from "./content/ui";
import { SITE_URL, type SitePageData } from "./content/types";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

// Hero typography uses display faces; Cairo and Anton are not needed for the
// first paint of the default (Farsi) site, so keep them out of the render
// critical path. They still load on demand from CSS when used.
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
  preload: false,
});

const titrStencil = localFont({
  src: "./fonts/TitrStencil.woff2",
  weight: "400",
  variable: "--font-titr-stencil",
  display: "swap",
  adjustFontFallback: false,
});

const titrZebr = localFont({
  src: "./fonts/TitrZebr.woff2",
  weight: "700",
  variable: "--font-titr-zebr",
  display: "swap",
  adjustFontFallback: false,
});

// Optional Google Search Console verification token. Set the repository
// variable `GOOGLE_SITE_VERIFICATION` (Settings -> Secrets and variables ->
// Actions -> Variables) to the "content" value Search Console gives for the
// HTML-tag verification method; the deploy workflow passes it to the build.
const googleSiteVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

// Server-rendered defaults are in Farsi (the default language); non-Farsi
// metadata is applied on the client by `useDocumentMetadata`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "سزار | آرایشگاه مردانه",
    template: "%s | سزار",
  },
  description: ui.fa.home.pageDescription,
  applicationName: ui.fa.common.brand,
  openGraph: {
    type: "website",
    locale: ui.fa.seo.ogLocale,
    siteName: ui.fa.seo.siteName,
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
};

// Tileable page backgrounds are public files referenced from `globals.css`.
// CSS `url(...)` is not rewritten by Next.js, so the base-path-aware URLs are
// injected as custom properties on <html> and consumed by `.site-bg-*`.
const backgroundImageVars = {
  "--site-bg-2-image": `url("${withBasePath("/sezar-barbershop-background-2.webp")}")`,
  "--site-bg-3-image": `url("${withBasePath("/sezar-barbershop-background-3.webp")}")`,
  "--site-bg-4-image": `url("${withBasePath("/sezar-barbershop-background-4.webp")}")`,
} as CSSProperties;

// Only the fields needed for localized structured data are sent to the client
// (text is resolved from the i18n registry, so body blocks/links are omitted).
const jsonLdPages: Record<string, SitePageData> = Object.fromEntries(
  Object.values(pages).map((page) => [
    page.path,
    {
      ...page,
      blocks: [],
      links: [],
      images: page.images.slice(0, 4),
    },
  ]),
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${vazirmatn.variable} ${cairo.variable} ${anton.variable} ${titrStencil.variable} ${titrZebr.variable} ${fontVariables}`}
      dir="rtl"
      lang="fa"
      style={backgroundImageVars}
      // Browser extensions (e.g. Speechify injects `data-speechify-instance`)
      // can add attributes to <html> before React hydrates. The server can't
      // know about them, so ignore attribute mismatches on this element only.
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider>
          <MotionProvider>
            <SkipLink />
            <SiteHeader />
            {children}
            <SiteFooter />
            <MobileContactBar />
            <BackToTop />
            <SiteJsonLd />
            <PageJsonLd pages={jsonLdPages} />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}