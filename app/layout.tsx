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
import { JsonLd } from "./components/seo/JsonLd";
import { siteJsonLd } from "./content/structured-data";
import { SITE_URL } from "./content/types";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "سزار | آرایشگاه مردانه",
    template: "%s | سزار",
  },
  description:
    "آرایشگاه مردانه سزار در شیراز با بیش از ۲۰ سال تجربه. خدمات مدل مو، رنگ مو، بافت مو و استفاده از محصولات ارگانیک. رزرو وقت و تماس با ما.",
  applicationName: "سزار",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "آرایشگاه مردانه سزار",
  },
};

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
        </LanguageProvider>
        <JsonLd data={siteJsonLd()} />
      </body>
    </html>
  );
}