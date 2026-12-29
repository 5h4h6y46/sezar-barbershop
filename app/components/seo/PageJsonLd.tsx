"use client";

import { useMemo } from "react";
import { getPageTranslations } from "@/app/content/i18n";
import { localizePage } from "@/app/content/i18n/localize";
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
 */
export function PageJsonLd({
  pages,
}: {
  pages: Record<string, SitePageData>;
}) {
  const { language } = useLanguage();
  const pathname = useRoutePathname();
  const rawPage = pages[pathname];

  const page = useMemo(() => {
    if (!rawPage || rawPage.kind === "home") return null;
    return localizePage(rawPage, getPageTranslations(rawPage.key), language);
  }, [rawPage, language]);

  if (!page) return null;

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
