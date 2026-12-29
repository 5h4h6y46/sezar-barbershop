"use client";

import { usePathname } from "next/navigation";
import { normalizePathname } from "@/lib/site-paths";

/**
 * The current route in the shape used by the content data (`/about`,
 * `/magazine/buzz-cut`, `/`): `usePathname()` returns the path without the
 * Next.js `basePath` but keeps the trailing slash produced by
 * `trailingSlash: true` on static hosts, which would not match `pages[...]`
 * keys or `pathname === "/booking"` checks.
 */
export function useRoutePathname(): string {
  return normalizePathname(usePathname());
}
