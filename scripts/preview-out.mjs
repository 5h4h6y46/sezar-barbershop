/**
 * Minimal static server for the exported `out/` folder that mirrors how
 * GitHub Pages serves the site, including the deploy base path.
 *
 * Usage:
 *   npm run build && npm run preview
 *
 * Honors the same env vars used for the build:
 *   NEXT_PUBLIC_BASE_PATH  sub-path the site was built for (e.g. /sezar-barbershop)
 *   PORT                   port to listen on (default 4000)
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .trim()
  .replace(/\/+$/, "");
const basePath = rawBasePath ? `/${rawBasePath.replace(/^\/+/, "")}` : "";
const port = Number(process.env.PORT || 4000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

if (!existsSync(outDir)) {
  console.error("out/ not found. Run `npm run build` first.");
  process.exit(1);
}

function resolveFile(rawUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent((rawUrl || "/").split("?")[0]);
  } catch {
    return null;
  }

  if (
    basePath &&
    pathname !== basePath &&
    !pathname.startsWith(`${basePath}/`)
  ) {
    return null;
  }

  const relative = (basePath ? pathname.slice(basePath.length) : pathname).replace(
    /^\/+/,
    "",
  );
  const target = path.resolve(outDir, relative);
  if (target !== outDir && !target.startsWith(outDir + path.sep)) {
    return null;
  }

  try {
    const stats = statSync(target);
    if (stats.isDirectory()) {
      const index = path.join(target, "index.html");
      return existsSync(index) ? index : null;
    }
    if (stats.isFile()) return target;
  } catch {
    // Not found: try the extensionless route fallbacks below.
  }

  if (!path.extname(target)) {
    for (const candidate of [
      `${target}.html`,
      path.join(target, "index.html"),
    ]) {
      if (existsSync(candidate)) return candidate;
    }
  }

  return null;
}

createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const file = resolveFile(req.url);

  if (!file) {
    const notFound = path.join(outDir, "404.html");
    res.writeHead(404, { "Content-Type": MIME[".html"] });
    if (existsSync(notFound)) createReadStream(notFound).pipe(res);
    else res.end("404 Not Found");
    return;
  }

  const type =
    MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": "no-cache",
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${basePath}/`);
});
