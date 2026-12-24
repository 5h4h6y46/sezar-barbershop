import type { Metadata } from "next";
import { Anton, Cairo, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import { fontVariables } from "./fonts";
import { SiteHeader } from "./components/layout/Header/SiteHeader";
import { LanguageProvider } from "./components/providers/LanguageProvider";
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
  title: "سزار | آرایشگاه مردانه",
  description: "آرایشگاه مردانه سزار؛ استایل حرفه‌ای در شیراز و کیش.",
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
          <SiteHeader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}