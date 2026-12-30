import { LANGUAGES, localizedPath } from "@/lib/locale";
import { pages, routes } from "../content/site";
import { SITE_URL } from "../content/types";

// Required for Route Handlers when `output: "export"` is enabled.
export const dynamic = "force-static";

/** Publication/update date of a route, or null when none is recorded. */
function lastModifiedFor(key: string, date: string | null): string | null {
  return date ?? pages[key]?.date ?? null;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Plain XML sitemap listing every URL in every language.
 *
 * Intentionally minimal (only `<loc>` and optional `<lastmod>`) so every
 * sitemap parser accepts it. Language alternates are declared in each page's
 * HTML `<link rel="alternate" hreflang>` tags, which Google treats as
 * equivalent to sitemap alternates (using both has no extra benefit).
 * `changefreq` and `priority` are omitted because Google ignores them.
 */
export function GET() {
  // Newest real content date across the site; used for the home page instead
  // of the build timestamp. A lastmod that changes on every deploy (even when
  // nothing changed) is ignored by Google, so unknown dates are omitted.
  const latestDate = routes.reduce<string | null>((latest, route) => {
    const date = lastModifiedFor(route.key, route.date ?? null);
    if (!date) return latest;
    return !latest || Date.parse(date) > Date.parse(latest) ? date : latest;
  }, null);

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const route of routes) {
    const isHome = route.path === "/";
    const date =
      lastModifiedFor(route.key, route.date ?? null) ??
      (isHome ? latestDate : null);
    const lastmod = date ? new Date(date).toISOString().slice(0, 10) : null;

    for (const language of LANGUAGES) {
      const url = `${SITE_URL}${localizedPath(route.path, language)}`;
      lines.push("  <url>");
      lines.push(`    <loc>${escapeXml(url)}</loc>`);
      if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
      lines.push("  </url>");
    }
  }

  lines.push("</urlset>", "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
