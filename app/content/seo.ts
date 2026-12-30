import type { Metadata } from "next";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  localizedPath,
} from "@/lib/locale";
import { getPageTranslations } from "./i18n";
import { localizePage } from "./i18n/localize";
import { getPage } from "./site";
import { ui } from "./ui";
import type { Language } from "./types";

/**
 * `hreflang` alternates for a route: every language URL plus `x-default`
 * pointing at the Farsi (root) version.
 */
export function alternateLanguagesFor(
  routePath: string,
): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const language of LANGUAGES) {
    languages[language] = localizedPath(routePath, language);
  }

  languages["x-default"] = localizedPath(routePath, DEFAULT_LANGUAGE);
  return languages;
}

/**
 * Page data in the requested language plus the document title/description
 * used for both the server-rendered metadata and the client head updates.
 */
export function localizedSeo(key: string, language: Language) {
  const raw = getPage(key);
  const page = localizePage(raw, getPageTranslations(key), language);
  const t = ui[language];
  const isHome = raw.path === "/";

  let title: string;
  let description: string;

  if (isHome) {
    // The home copy lives in `ui` for every language (the pages.json home
    // entry is Farsi-only), and `HomeSections` already uses these fields.
    title = t.home.pageTitle;
    description = t.home.pageDescription;
  } else {
    // `seoTitle` only exists in Farsi. The Arabic-targeted article has a
    // Farsi override for its H1/description, so it uses the derived title on
    // the Farsi version too (matching `PageRenderer`).
    const useRawSeoTitle =
      language === "fa" && raw.key !== "hair-transplant-ar";
    title = useRawSeoTitle
      ? raw.seoTitle
      : `${page.h1} | ${t.common.brand}`;
    description = page.description;
  }

  return { raw, page, title, description };
}

/**
 * Language-specific metadata for a page: localized title/description/OG,
 * a self-referencing canonical, and reciprocal `hreflang` alternates.
 */
export function pageMetadataForKey(
  key: string,
  language: Language,
): Metadata {
  const { raw, page, title, description } = localizedSeo(key, language);
  const t = ui[language];
  const cover = page.images[0];
  const routePath = localizedPath(raw.path, language);
  const isArticle = raw.kind === "article";

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: routePath,
      languages: alternateLanguagesFor(raw.path),
    },
    openGraph: {
      title,
      description,
      url: routePath,
      siteName: t.seo.siteName,
      type: isArticle ? "article" : "website",
      locale: t.seo.ogLocale,
      images: cover
        ? [{ url: cover.src, alt: cover.alt || page.h1 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: cover ? [cover.src] : undefined,
    },
  };
}
