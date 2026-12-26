import raw from "./pages.json";
import {
  shortTitle,
  type RelatedItem,
  type RouteInfo,
  type SitePageData,
} from "./types";

const data = raw as unknown as {
  routes: RouteInfo[];
  pages: Record<string, SitePageData>;
};

export const routes: RouteInfo[] = data.routes;
export const pages: Record<string, SitePageData> = data.pages;

const routeByKey = new Map(routes.map((route) => [route.key, route]));
const routeByPath = new Map(routes.map((route) => [route.path, route]));

export function getPage(key: string): SitePageData {
  const page = pages[key];
  if (!page) throw new Error(`Unknown page key: ${key}`);
  return page;
}

export function getRoute(key: string): RouteInfo {
  const route = routeByKey.get(key);
  if (!route) throw new Error(`Unknown route key: ${key}`);
  return route;
}

export function toRelatedItem(key: string): RelatedItem {
  const page = getPage(key);
  return {
    key,
    path: page.path,
    title: page.h1,
    label: shortTitle(page.h1),
    description: page.description,
    image: page.images[0]?.src ?? null,
    group: page.group,
    kind: page.kind,
  };
}

/** Magazine articles in sitemap order (index pages excluded). */
export function magazineArticles(): RelatedItem[] {
  return routes
    .filter((route) => route.group === "magazine" && route.kind !== "magazine")
    .map((route) => toRelatedItem(route.key));
}

/**
 * Build the "related" list for a page from the legacy internal links,
 * then fill with editorial / same-group pages so every page has useful exits.
 */
export function relatedFor(key: string, limit = 4): RelatedItem[] {
  const page = getPage(key);
  const exclude = new Set([key, "home", "magazine", "booking"]);
  const keys: string[] = [];

  const push = (candidate?: string) => {
    if (
      candidate &&
      !exclude.has(candidate) &&
      !keys.includes(candidate) &&
      pages[candidate]
    ) {
      keys.push(candidate);
    }
  };

  for (const link of page.links) {
    if (link.internal) {
      push(routeByPath.get(link.href)?.key);
    }
  }

  if (keys.length < limit) {
    if (page.group === "magazine") {
      for (const route of routes) {
        if (route.group === "magazine" && route.kind !== "magazine") {
          push(route.key);
        }
      }
    }
    for (const route of routes) {
      if (route.group === page.group && route.kind !== "magazine") {
        push(route.key);
      }
    }
  }

  if (keys.length < limit) {
    for (const route of routes) {
      if (route.kind !== "magazine" && route.kind !== "booking") {
        push(route.key);
      }
    }
  }

  return keys.slice(0, limit).map((itemKey) => toRelatedItem(itemKey));
}
