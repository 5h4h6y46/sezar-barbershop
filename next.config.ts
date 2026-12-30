import type { NextConfig } from "next";

/**
 * Sub-path the site is served from. GitHub *project* Pages live at
 * `https://<user>.github.io/<repo>/`, so the deploy workflow sets
 * `NEXT_PUBLIC_BASE_PATH=/<repo>` (taken from the Pages configuration).
 * Leave it empty for a root deployment (custom domain or `<user>.github.io`).
 *
 * The same variable is read by `lib/site-paths.ts`, which prefixes the raw
 * asset/CSS URLs that Next.js does not rewrite automatically.
 */
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .trim()
  .replace(/\/+$/, "");
const basePath = rawBasePath ? `/${rawBasePath.replace(/^\/+/, "")}` : "";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files: `next build` exports the whole
  // site into `out/` (routes as `route/index.html`, plus `404.html`).
  output: "export",
  // No Next.js image optimizer is available on GitHub Pages.
  images: { unoptimized: true },
  allowedDevOrigins: ['10.69.47.109'],
  // Emit `route/index.html` and link `/route/` so clean URLs work on static
  // hosts without relying on extensionless-file fallbacks.
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  // `cacheComponents` and `partialPrefetching` are not supported together
  // with `output: "export"`.
  experimental: {
    agentFeedback: true,
    // The site uses multiple root layouts (`app/(fa)` and `app/[lang]`), so
    // there is no single root `not-found.tsx` to compose a 404 from.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
