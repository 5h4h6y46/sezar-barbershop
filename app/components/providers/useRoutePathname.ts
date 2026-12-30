"use client";

import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "@/lib/locale";
import { normalizePathname } from "@/lib/site-paths";

/**
 * The current route in the shape used by the content data (`/about`,
 * `/magazine/buzz-cut`, `/`): `usePathname()` returns the path without the
 * Next.js `basePath` but keeps the trailing slash produced by
 * `trailingSlash: true` on static hosts, and on localized routes includes the
 * language prefix (`/en/about`). Both are normalized away here so page
 * lookups, active navigation and JSON-LD work for every language.
 */
export function useRoutePathname(): string {
  return stripLocalePrefix(normalizePathname(usePathname()));
}
