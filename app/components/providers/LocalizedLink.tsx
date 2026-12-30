"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { localizeHref } from "@/lib/locale";
import { useLanguage } from "./LanguageProvider";

/**
 * `next/link` that keeps the current language prefix on internal routes, so
 * every language version links to its own pages (`/en/about`, `/ar/about`).
 */
export function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { language } = useLanguage();

  return (
    <Link
      href={typeof href === "string" ? localizeHref(href, language) : href}
      {...props}
    />
  );
}
