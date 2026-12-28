import type { Metadata } from "next";
import { Anton, Cairo, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import { fontVariables } from "./fonts";
import { SiteFooter } from "./components/layout/Footer/SiteFooter";
import { SiteHeader } from "./components/layout/Header/SiteHeader";
import { BackToTop } from "./components/layout/BackToTop";
import { MobileContactBar } from "./components/layout/MobileContactBar";
import { SkipLink } from "./components/layout/SkipLink";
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

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const titrStencil = localFont({
  src: "./fonts/TitrStencil.ttf",
  weight: "400",
  variable: "--font-titr-stencil",
  display: "swap",
  adjustFontFallback: false,
});

const titrZebr = localFont({
  src: "./fonts/TitrZebr.ttf",
  weight: "700",
  variable: "--font-titr-zebr",
  display: "swap",
  adjustFontFallback: false,
});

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
};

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
    >
      <body>
        <LanguageProvider>
          <SkipLink />
          <SiteHeader />
          {children}
          <SiteFooter />
          <MobileContactBar />
          <BackToTop />
          <SiteJsonLd />
          <PageJsonLd pages={jsonLdPages} />
        </LanguageProvider>
      </body>
    </html>
  );
}