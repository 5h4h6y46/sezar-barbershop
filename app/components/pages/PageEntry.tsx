import type { Metadata } from "next";
import { getPageTranslations } from "@/app/content/i18n";
import { localizePage } from "@/app/content/i18n/localize";
import { getPage, magazineArticles, relatedFor } from "@/app/content/site";
import { ui } from "@/app/content/ui";
import { PageRenderer } from "./PageRenderer";

// The static HTML (including body content) is always rendered in Farsi, the
// LanguageProvider's server snapshot. Metadata must describe that same Farsi
// page for every route - including the originally-Arabic article, which has a
// Farsi override - otherwise Googlebot sees an Arabic title/description above
// Persian content. Other languages still update the head on the client
// (`useDocumentMetadata`), and JSON-LD is rendered language-aware from the
// layout (`SiteJsonLd` / `PageJsonLd`).
export function pageMetadata(key: string): Metadata {
  const page = localizePage(getPage(key), getPageTranslations(key), "fa");
  const isArticle = page.kind === "article";
  const cover = page.images[0];
  // The Arabic-targeted URL keeps its Arabic `seoTitle` for visitors who pick
  // Arabic, but the static Farsi version needs a Farsi title derived from the
  // localized H1 - matching what PageRenderer sets on the client.
  const title =
    key === "hair-transplant-ar"
      ? `${page.h1} | ${ui.fa.common.brand}`
      : page.seoTitle;

  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title,
      description: page.description,
      url: page.path,
      siteName: ui.fa.seo.siteName,
      type: isArticle ? "article" : "website",
      locale: ui.fa.seo.ogLocale,
      images: cover
        ? [{ url: cover.src, alt: cover.alt || page.h1 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: cover ? [cover.src] : undefined,
    },
  };
}

export function PageEntry({ pageKey }: { pageKey: string }) {
  const page = getPage(pageKey);
  const isArticle = page.kind === "article";
  const isMagazine = page.group === "magazine";

  return (
    <PageRenderer
      articles={
        page.kind === "magazine" || (isArticle && isMagazine)
          ? magazineArticles()
          : undefined
      }
      page={page}
      related={relatedFor(pageKey)}
    />
  );
}
