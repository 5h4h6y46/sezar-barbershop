import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeContent } from "@/app/components/pages/HomeContent";
import { PageEntry } from "@/app/components/pages/PageEntry";
import { pageMetadataForKey } from "@/app/content/seo";
import { routes } from "@/app/content/site";
import { isLocalizedLanguage, LOCALIZED_LANGUAGES } from "@/lib/locale";

// Every English/Arabic page is emitted at build time; unknown slugs 404.
export const dynamicParams = false;

type LocalizedParams = {
  lang: string;
  slug?: string[];
};

export function generateStaticParams(): LocalizedParams[] {
  const params: LocalizedParams[] = [];

  for (const lang of LOCALIZED_LANGUAGES) {
    for (const route of routes) {
      if (route.path === "/") {
        // `output: "export"` requires every dynamic param key to be present,
        // even for the optional catch-all's empty (home) case.
        params.push({ lang, slug: undefined });
      } else {
        params.push({ lang, slug: route.path.split("/").filter(Boolean) });
      }
    }
  }

  return params;
}

function resolveRoute(params: LocalizedParams) {
  const { lang, slug } = params;
  if (!isLocalizedLanguage(lang)) return null;

  const path = slug && slug.length > 0 ? `/${slug.join("/")}` : "/";
  const route = routes.find((candidate) => candidate.path === path);
  if (!route) return null;

  return { lang, pageKey: route.key };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LocalizedParams>;
}): Promise<Metadata> {
  const resolved = resolveRoute(await params);
  if (!resolved) return {};

  return pageMetadataForKey(resolved.pageKey, resolved.lang);
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<LocalizedParams>;
}) {
  const resolved = resolveRoute(await params);
  if (!resolved) notFound();

  if (resolved.pageKey === "home") {
    return <HomeContent language={resolved.lang} />;
  }

  return <PageEntry language={resolved.lang} pageKey={resolved.pageKey} />;
}
