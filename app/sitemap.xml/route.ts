import { LANGUAGES, localizedPath } from "@/lib/locale";
import { pages, routes } from "../content/site";
import { SITE_URL } from "../content/types";

// Required for Route Handlers when `output: "export"` is enabled.
export const dynamic = "force-static";

const XHTML_NS = "http://www.w3.org/1999/xhtml";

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
 * XML sitemap with localized hreflang alternates.
 *
 * Built by hand instead of with the `app/sitemap.ts` metadata route because
 * Next.js emits `<xhtml:link>` right after `<loc>`, before `<lastmod>`, which
 * violates the sitemap schema sequence (`loc`, `lastmod`, `changefreq`,
 * `priority`, then extension elements). Here every `<url>` keeps that order.
 * `changefreq`/`priority` are omitted because Google ignores both.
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

  const blocks: string[] = [];

  for (const route of routes) {
    const isHome = route.path === "/";
    const date =
      lastModifiedFor(route.key, route.date ?? null) ??
      (isHome ? latestDate : null);

    // Every language version is listed with reciprocal hreflang alternates
    // (including x-default -> Farsi), matching the page metadata.
    const languages: Record<string, string> = {};
    for (const language of LANGUAGES) {
      languages[language] = `${SITE_URL}${localizedPath(route.path, language)}`;
    }
    languages["x-default"] = `${SITE_URL}${localizedPath(route.path, "fa")}`;

    for (const language of LANGUAGES) {
      const lines = [
        "  <url>",
        `    <loc>${escapeXml(languages[language])}</loc>`,
      ];
      if (date) {
        lines.push(`    <lastmod>${new Date(date).toISOString()}</lastmod>`);
      }
      for (const [code, href] of Object.entries(languages)) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(href)}" />`,
        );
      }
      lines.push("  </url>");
      blocks.push(lines.join("\n"));
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="${XHTML_NS}">`,
    ...blocks,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
