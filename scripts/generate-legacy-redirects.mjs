/**
 * Writes static HTML redirect pages for the legacy `.html` URLs into the
 * exported `out/` directory.
 *
 * GitHub Pages only serves static files, so Next.js `redirects()` cannot be
 * used with `output: "export"`. Instead every page whose `oldPath` in
 * `app/content/pages.json` is a legacy `.html` path gets a tiny HTML file with
 * a meta refresh, a canonical link and a JS fallback.
 *
 * Runs automatically via the npm `postbuild` script after `next build`.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .trim()
  .replace(/\/+$/, "");
const basePath = rawBasePath ? `/${rawBasePath.replace(/^\/+/, "")}` : "";
// Fallback mirrors `SITE_URL` in app/content/types.ts (GitHub Pages URL).
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://5h4h6y46.github.io/sezar-barbershop"
).replace(/\/+$/, "");
// `NEXT_PUBLIC_SITE_URL` normally already ends with the base path (e.g. the
// GitHub Pages `base_url` output), but tolerate an origin-only value too.
const canonicalBase =
  basePath && !siteUrl.endsWith(basePath) ? `${siteUrl}${basePath}` : siteUrl;

/** Matches `trailingSlash: true`: routes are canonical with a trailing slash. */
function canonicalRoute(route) {
  return route === "/" || /\.[^/]+$/.test(route) ? route : `${route}/`;
}

const data = JSON.parse(
  await readFile(path.join(root, "app/content/pages.json"), "utf8"),
);

const redirects = Object.values(data.pages)
  .filter(
    (page) =>
      page.oldPath !== page.path &&
      typeof page.oldPath === "string" &&
      page.oldPath.endsWith(".html") &&
      page.oldPath.startsWith("/"),
  )
  .map((page) => ({ from: page.oldPath, to: canonicalRoute(page.path) }));

// `/index.html` is the real exported home page, never overwrite it.
const files = redirects.filter(({ from }) => from !== "/index.html");

for (const { from, to } of files) {
  const target = `${basePath}${to}`;
  const canonical = `${canonicalBase}${to}`;
  const html = `<!DOCTYPE html>
<html lang="fa">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="canonical" href="${canonical}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
</head>
<body>
<p>Redirecting to <a href="${target}">${target}</a>…</p>
</body>
</html>
`;

  const destination = path.resolve(outDir, ...from.split("/").filter(Boolean));
  if (destination !== outDir && !destination.startsWith(outDir + path.sep)) {
    throw new Error(`Refusing to write outside out/: ${from}`);
  }

  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, "utf8");
}

console.log(
  `[legacy-redirects] wrote ${files.length} redirect page(s) to out/ (basePath: ${basePath || "/"})`,
);
