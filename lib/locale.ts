import type { Language } from "@/app/content/types";

/** All languages the site is published in, in hreflang order. */
export const LANGUAGES: readonly Language[] = ["fa", "en", "ar"];

/** Farsi lives at the root URLs (`/about/`); the others use a prefix. */
export const DEFAULT_LANGUAGE: Language = "fa";

/** Languages served under a path prefix (`/en/...`, `/ar/...`). */
export const LOCALIZED_LANGUAGES = ["en", "ar"] as const;

export function isLocalizedLanguage(
  value: string,
): value is (typeof LOCALIZED_LANGUAGES)[number] {
  return value === "en" || value === "ar";
}

/**
 * Canonical trailing-slash path of an app route in the given language.
 *
 * `localizedPath("/about", "fa")` -> `/about/`
 * `localizedPath("/about", "en")` -> `/en/about/`
 * `localizedPath("/", "ar")`      -> `/ar/`
 *
 * Paths returned here are app-relative (no Next.js `basePath`); `next/link`
 * and `metadataBase` add the deployment base path themselves.
 */
export function localizedPath(routePath: string, language: Language): string {
  const clean = stripLocalePrefix(routePath).replace(/^\/+|\/+$/g, "");
  const prefix = language === DEFAULT_LANGUAGE ? "" : `/${language}`;
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
}

/**
 * Rewrites an internal href (`/hairstyles`, `/#services`, `/booking#top`) to
 * the same page in `language`, keeping any query string and hash intact.
 * External URLs, `tel:`/`mailto:` and bare hashes are returned unchanged.
 */
export function localizeHref(href: string, language: Language): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const match = /^([^?#]*)(.*)$/.exec(href);
  const rawPath = match?.[1] || "/";
  const suffix = match?.[2] ?? "";
  const routePath = stripLocalePrefix(rawPath.replace(/\/+$/, "") || "/");
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  const prefix = language === DEFAULT_LANGUAGE ? "" : `/${language}`;
  // Match `trailingSlash: true`, including before a `#hash`/`?query` suffix:
  // `/booking#top` -> `/en/booking/#top`, `/#services` -> `/en/#services`.
  const path = clean ? `${prefix}/${clean}/` : `${prefix}/`;

  return `${path}${suffix}`;
}

/**
 * Removes a leading language prefix (`/en`, `/ar`) from a pathname.
 * `/en/about` -> `/about`, `/en` -> `/`, `/about` -> `/about`.
 */
export function stripLocalePrefix(pathname: string): string {
  const match = /^\/(en|ar)(?=\/|$)/.exec(pathname);
  if (!match) return pathname || "/";
  const rest = pathname.slice(match[0].length).replace(/\/+$/, "");
  return rest || "/";
}
