"use client";

import {
  articleJsonLd,
  breadcrumbsJsonLd,
  profileJsonLd,
} from "@/app/content/structured-data";
import type { SitePageData } from "@/app/content/types";
import { useLanguage } from "../providers/LanguageProvider";
import { useRoutePathname } from "../providers/useRoutePathname";
import { JsonLd } from "./JsonLd";

/**
 * Breadcrumb, article and profile structured data for the active route in the
 * active language. Rendered once from the layout so it always matches the
 * visible page — Next.js keeps previously visited routes mounted (hidden), so
 * per-page JSON-LD would otherwise go stale and duplicate on navigation.
 *
 * `pages` arrive already localized for the root layout's language (see
 * `RootDocument`), which keeps the translation dictionaries out of the client
 * bundle.
 */
export function PageJsonLd({
  pages,
}: {
  pages: Record<string, SitePageData>;
}) {
  const { language } = useLanguage();
  const pathname = useRoutePathname();
  const page = pages[pathname];

  if (!page || page.kind === "home") return null;

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd(page, language)} />
      {page.kind === "article" && (
        <JsonLd data={articleJsonLd(page, language)} />
      )}
      {page.key === "about" && (
        <JsonLd data={profileJsonLd(page, language)} />
      )}
    </>
  );
}
