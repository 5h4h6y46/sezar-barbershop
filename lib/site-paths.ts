/**
 * Deployment path helpers for static hosting (GitHub Pages).
 *
 * GitHub *project* Pages are served from a sub-path such as
 * `/sezar-barbershop/`, while custom domains and user sites live at the root.
 * `next/link` adds `basePath` automatically, but plain `<img src="/...">`,
 * CSS `url(...)`, Open Graph fallbacks and metadata files do not — those must
 * go through `withBasePath()`.
 *
 * The value comes from `NEXT_PUBLIC_BASE_PATH` (set by the deploy workflow
 * from the GitHub Pages configuration) and must match `basePath` in
 * `next.config.ts`. It is inlined into the client bundle at build time.
 */

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .trim()
  .replace(/\/+$/, "");

/** Normalized base path without a trailing slash, e.g. `""` or `"/sezar-barbershop"`. */
export const BASE_PATH = rawBasePath
  ? `/${rawBasePath.replace(/^\/+/, "")}`
  : "";

/**
 * Prefixes a root-relative app route or public file path with `BASE_PATH`.
 * External URLs, protocol-relative URLs, hashes and already-prefixed paths
 * are returned unchanged.
 */
export function withBasePath(path: string): string {
  if (!BASE_PATH) return path;
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * Normalizes a pathname to the route keys used in the content data
 * (`/`, `/about`, `/magazine/buzz-cut`): strips the base path and any
 * trailing slash added by `trailingSlash: true`.
 */
export function normalizePathname(pathname: string): string {
  let path = pathname || "/";

  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    path = path.slice(BASE_PATH.length) || "/";
  }

  path = path.replace(/\/+$/, "");
  return path || "/";
}
