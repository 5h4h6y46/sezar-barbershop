import type { MetadataRoute } from "next";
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

function lastModifiedFor(key: string, date: string | null, fallback: string) {
  if (date) return new Date(date);
  const page = pages[key];
  const linkDate = page?.date ?? null;
  if (linkDate) return new Date(linkDate);
  return new Date(fallback);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fallback = new Date().toISOString();

  return routes.map((route) => {
    const isHome = route.path === "/";
    const isArticle = route.kind === "article" && route.group === "magazine";
    // `trailingSlash: true` - the trailing-slash form is the canonical URL.
    const url = `${SITE_URL}${isHome ? "/" : `${route.path}/`}`;

    return {
      url,
      lastModified: lastModifiedFor(route.key, route.date ?? null, fallback),
      changeFrequency: isHome
        ? "weekly"
        : isArticle
          ? "monthly"
          : route.group === "magazine"
            ? "weekly"
            : "monthly",
      priority: isHome
        ? 1
        : isArticle
          ? 0.65
          : (priorityByGroup[route.group] ?? 0.6),
    };
  });
}
