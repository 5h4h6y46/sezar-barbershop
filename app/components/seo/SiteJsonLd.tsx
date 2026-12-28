"use client";

import { siteJsonLd } from "@/app/content/structured-data";
import { useLanguage } from "../providers/LanguageProvider";
import { JsonLd } from "./JsonLd";

/** Site-wide LocalBusiness + WebSite structured data in the active language. */
export function SiteJsonLd() {
  const { language } = useLanguage();
  return <JsonLd data={siteJsonLd(language)} />;
}
