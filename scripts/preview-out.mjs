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
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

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

// GitHub Pages gzip-compresses text responses; mirror that so local Lighthouse
// runs reflect real transfer sizes. Compressed bodies are cached per file+mtime.
const COMPRESSIBLE = new Set([
  ".html",
  ".txt",
  ".js",
  ".mjs",
  ".css",
  ".json",
  ".xml",
  ".svg",
]);
const gzipCache = new Map();
function compressed(file, stats) {
  const hit = gzipCache.get(file);
  if (hit && hit.mtimeMs === stats.mtimeMs && hit.size === stats.size) {
    return hit.body;
  }
  const body = gzipSync(readFileSync(file), { level: 9 });
  gzipCache.set(file, { mtimeMs: stats.mtimeMs, size: stats.size, body });
  return body;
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

  const ext = path.extname(file).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  // GitHub Pages serves every file with `Cache-Control: max-age=600`.
  const headers = {
    "Content-Type": type,
    "Cache-Control": "public, max-age=600",
    "Vary": "Accept-Encoding",
  };
  const stats = statSync(file);
  const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(String(req.headers["accept-encoding"] || ""));
  if (gzip) {
    const body = compressed(file, stats);
    headers["Content-Encoding"] = "gzip";
    headers["Content-Length"] = body.length;
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : body);
    return;
  }
  headers["Content-Length"] = stats.size;
  res.writeHead(200, headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${basePath}/`);
});
