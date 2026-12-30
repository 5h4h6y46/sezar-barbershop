import type { Metadata } from "next";
import { backgroundImageVars, documentFontVariables } from "./components/layout/documentFonts";
import { MotionProvider } from "./components/motion/MotionProvider";
import NotFoundContent from "./components/pages/NotFoundContent";
import { LanguageProvider } from "./components/providers/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | سزار",
  description: "صفحه‌ای که دنبالش بودید پیدا نشد.",
};

/**
 * Static 404 document. The site has multiple root layouts (`app/(fa)` and
 * `app/[lang]`), so the global-not-found convention supplies the standalone
 * `404.html` that GitHub Pages serves for unknown paths. It bypasses the root
 * layouts and therefore renders its own `<html>`/`<body>` and imports the
 * shared fonts and global CSS. Next.js injects `noindex` on 404 responses.
 */
export default function GlobalNotFound() {
  return (
    <html
      className={documentFontVariables}
      dir="rtl"
      lang="fa"
      style={backgroundImageVars}
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider initialLanguage="fa">
          <MotionProvider>
            <NotFoundContent />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
