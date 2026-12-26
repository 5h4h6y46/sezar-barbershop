import type { Metadata } from "next";
import { getPage, magazineArticles, relatedFor } from "@/app/content/site";
import { PageRenderer } from "./PageRenderer";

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
      type: isArticle ? "article" : "website",
      locale: page.key === "hair-transplant-ar" ? "ar_AR" : "fa_IR",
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

  return (
    <PageRenderer
      articles={page.kind === "magazine" ? magazineArticles() : undefined}
      page={page}
      related={relatedFor(pageKey)}
    />
  );
}
