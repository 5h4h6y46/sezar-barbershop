import { Category } from "../sections/Category/Category";
import { Hero } from "../sections/Hero/Hero";
import { HomeBackground } from "../sections/HomeBackground/HomeBackground";
import { HomeSections } from "../sections/HomeSections/HomeSections";
import { localizeGalleryImages, localizeRelated } from "@/app/content/i18n/localize";
import { getPage, magazineArticles } from "@/app/content/site";
import type { Language } from "@/app/content/types";

const hairstylesPage = getPage("hairstyles");

/**
 * Home page content, shared by the Farsi root route (`/`) and the localized
 * routes (`/en/`, `/ar/`). The active language comes from the root layout's
 * LanguageProvider and every section reads it from context.
 *
 * Localization happens here on the server so translation dictionaries stay out
 * of the client bundle.
 */
export function HomeContent({ language = "fa" }: { language?: Language }) {
  const articles = magazineArticles()
    .slice(0, 3)
    .map((article) => localizeRelated(article, language));
  const galleryImages = localizeGalleryImages(
    hairstylesPage.images,
    "hairstyles",
    language,
  ).slice(0, 8);

  return (
    <main className="site-bg-2 relative min-h-screen overflow-x-clip text-white" id="main-content" tabIndex={-1}>
      <Hero />
      <div className="relative">
        <HomeBackground />
        <div className="relative z-10">
          <Category />
          <HomeSections
            articles={articles}
            galleryImages={galleryImages}
          />
        </div>
      </div>
    </main>
  );
}
