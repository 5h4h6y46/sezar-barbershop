import type { Metadata } from "next";
import { pageMetadataForKey } from "@/app/content/seo";
import { getPage, magazineArticles, relatedFor } from "@/app/content/site";
import { PageRenderer } from "./PageRenderer";

/**
 * Farsi metadata for a page (the default language served at the root URLs).
 * Localized pages pass their language to `pageMetadataForKey` directly from
 * `app/[lang]/[[...slug]]/page.tsx`.
 */
export function pageMetadata(key: string): Metadata {
  return pageMetadataForKey(key, "fa");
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
