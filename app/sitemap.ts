import type { MetadataRoute } from "next";
import { LANGUAGES, localizedPath } from "@/lib/locale";
import { pages, routes } from "./content/site";
import { SITE_URL } from "./content/types";

// Required for metadata routes when `output: "export"` is enabled.
export const dynamic = "force-static";

const priorityByGroup: Record<string, number> = {
  main: 0.9,
  hairstyles: 0.8,
  magazine: 0.75,
  services: 0.75,
  branches: 0.7,
};

/** Publication/update date of a route, or null when none is recorded. */
function lastModifiedFor(key: string, date: string | null): string | null {
  return date ?? pages[key]?.date ?? null;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Newest real content date across the site; used for the home page instead
  // of the build timestamp. A lastmod that changes on every deploy (even when
  // nothing changed) is ignored by Google, so unknown dates are omitted.
  const latestDate = routes.reduce<string | null>((latest, route) => {
    const date = lastModifiedFor(route.key, route.date ?? null);
    if (!date) return latest;
    return !latest || Date.parse(date) > Date.parse(latest) ? date : latest;
  }, null);

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const isHome = route.path === "/";
    const isArticle = route.kind === "article" && route.group === "magazine";
    const date =
      lastModifiedFor(route.key, route.date ?? null) ??
      (isHome ? latestDate : null);
    const changeFrequency = isHome
      ? "weekly"
      : isArticle
        ? "monthly"
        : route.group === "magazine"
          ? "weekly"
          : "monthly";
    const priority = isHome
      ? 1
      : isArticle
        ? 0.65
        : (priorityByGroup[route.group] ?? 0.6);

    // Every language version is listed with reciprocal hreflang alternates
    // (including x-default -> Farsi), matching the page metadata.
    const languages: Record<string, string> = {};
    for (const language of LANGUAGES) {
      languages[language] = `${SITE_URL}${localizedPath(route.path, language)}`;
    }
    languages["x-default"] = `${SITE_URL}${localizedPath(route.path, "fa")}`;

    for (const language of LANGUAGES) {
      entries.push({
        url: `${SITE_URL}${localizedPath(route.path, language)}`,
        ...(date ? { lastModified: new Date(date) } : {}),
        changeFrequency,
        priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
