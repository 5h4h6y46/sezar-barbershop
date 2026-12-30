import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "./Footer/SiteFooter";
import { SiteHeader } from "./Header/SiteHeader";
import { BackToTop } from "./BackToTop";
import { MobileContactBar } from "./MobileContactBar";
import { SkipLink } from "./SkipLink";
import { backgroundImageVars, documentFontVariables } from "./documentFonts";
import { MotionProvider } from "../motion/MotionProvider";
import { LanguageProvider } from "../providers/LanguageProvider";
import { PageJsonLd } from "../seo/PageJsonLd";
import { SiteJsonLd } from "../seo/SiteJsonLd";
import { getPageTranslations } from "@/app/content/i18n";
import { localizePage } from "@/app/content/i18n/localize";
import { pages } from "@/app/content/site";
import { ui } from "@/app/content/ui";
import { SITE_URL, type Language, type SitePageData } from "@/app/content/types";
import "@/app/globals.css";

// Optional Google Search Console verification token. Set the repository
// variable `GOOGLE_SITE_VERIFICATION` (Settings -> Secrets and variables ->
// Actions -> Variables) to the "content" value Search Console gives for the
// HTML-tag verification method; the deploy workflow passes it to the build.
const googleSiteVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

/** Root metadata for a language tree; pages override title/description/OG. */
export function rootMetadata(language: Language): Metadata {
  const t = ui[language];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default:
        language === "fa"
          ? "سزار | آرایشگاه مردانه"
          : `${t.common.brand} | ${t.seo.siteName}`,
      template: `%s | ${t.common.brand}`,
    },
    description: t.home.pageDescription,
    applicationName: t.common.brand,
    openGraph: {
      type: "website",
      locale: t.seo.ogLocale,
      siteName: t.seo.siteName,
    },
    ...(googleSiteVerification
      ? { verification: { google: googleSiteVerification } }
      : {}),
  };
}

// Only the fields needed for structured data are sent to the client, already
// localized for the layout's language (body blocks/links are omitted) so the
// translation dictionaries stay out of the client bundle.
function localizedJsonLdPages(language: Language): Record<string, SitePageData> {
  return Object.fromEntries(
    Object.values(pages).map((raw) => {
      const page = localizePage(
        raw,
        getPageTranslations(raw.key),
        language,
      );
      return [
        page.path,
        {
          ...page,
          blocks: [],
          links: [],
          images: page.images.slice(0, 4),
        },
      ];
    }),
  );
}

/**
 * Document shell shared by every language root layout. The language is fixed
 * per URL tree (`/` -> fa, `/en/...` -> en, `/ar/...` -> ar), so `<html lang>`,
 * `<html dir>` and all server HTML match the language of the route.
 */
export function RootDocument({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  return (
    <html
      className={documentFontVariables}
      dir={language === "en" ? "ltr" : "rtl"}
      lang={language}
      style={backgroundImageVars}
      // Browser extensions (e.g. Speechify injects `data-speechify-instance`)
      // can add attributes to <html> before React hydrates. The server can't
      // know about them, so ignore attribute mismatches on this element only.
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider initialLanguage={language}>
          <MotionProvider>
            <SkipLink />
            <SiteHeader />
            {children}
            <SiteFooter />
            <MobileContactBar />
            <BackToTop />
            <SiteJsonLd />
            <PageJsonLd pages={localizedJsonLdPages(language)} />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
