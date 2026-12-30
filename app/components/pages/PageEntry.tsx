import type { Metadata } from "next";
import { getPageTranslations } from "@/app/content/i18n";
import { localizePage, localizeRelated } from "@/app/content/i18n/localize";
import { pageMetadataForKey } from "@/app/content/seo";
import { getPage, magazineArticles, relatedFor } from "@/app/content/site";
import type { Language } from "@/app/content/types";
import { PageRenderer } from "./PageRenderer";

/**
 * Farsi metadata for a page (the default language served at the root URLs).
 * Localized pages pass their language to `pageMetadataForKey` directly from
 * `app/[lang]/[[...slug]]/page.tsx`.
 */
export function pageMetadata(key: string): Metadata {
  return pageMetadataForKey(key, "fa");
}

/**
 * Localizes the page content, related links and magazine list on the server
 * so the (larger) translation dictionaries never ship to the browser.
 */
export function PageEntry({
  pageKey,
  language = "fa",
}: {
  pageKey: string;
  language?: Language;
}) {
  const raw = getPage(pageKey);
  const page = localizePage(raw, getPageTranslations(pageKey), language);
  const isArticle = page.kind === "article";
  const isMagazine = page.group === "magazine";
  const articles =
    page.kind === "magazine" || (isArticle && isMagazine)
      ? magazineArticles().map((item) => localizeRelated(item, language))
      : undefined;

  return (
    <PageRenderer
      articles={articles}
      page={page}
      related={relatedFor(pageKey).map((item) =>
        localizeRelated(item, language),
      )}
    />
  );
}
