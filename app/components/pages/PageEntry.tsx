import type { Metadata } from "next";
import { getPage, magazineArticles, relatedFor } from "@/app/content/site";
import { ui } from "@/app/content/ui";
import { PageRenderer } from "./PageRenderer";

// Server-rendered metadata is in Farsi (the default language) for every page
// except the originally-Arabic article. Non-Farsi metadata is applied on the
// client per selected language (`useDocumentMetadata`), and JSON-LD is rendered
// language-aware from the layout (`SiteJsonLd` / `PageJsonLd`).
export function pageMetadata(key: string): Metadata {
  const page = getPage(key);
  const isArticle = page.kind === "article";
  const cover = page.images[0];

  return {
    title: { absolute: page.seoTitle },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.seoTitle,
      description: page.description,
      url: page.path,
      siteName: ui.fa.seo.siteName,
      type: isArticle ? "article" : "website",
      locale: ui[page.key === "hair-transplant-ar" ? "ar" : "fa"].seo.ogLocale,
      images: cover
        ? [{ url: cover.src, alt: cover.alt || page.h1 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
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
