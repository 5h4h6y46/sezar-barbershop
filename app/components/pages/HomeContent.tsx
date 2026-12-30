import { Category } from "../sections/Category/Category";
import { Hero } from "../sections/Hero/Hero";
import { HomeBackground } from "../sections/HomeBackground/HomeBackground";
import { HomeSections } from "../sections/HomeSections/HomeSections";
import { getPage, magazineArticles } from "@/app/content/site";

const hairstylesPage = getPage("hairstyles");

/**
 * Home page content, shared by the Farsi root route (`/`) and the localized
 * routes (`/en/`, `/ar/`). The active language comes from the root layout's
 * LanguageProvider and every section reads it from context.
 */
export function HomeContent() {
  return (
    <main className="site-bg-2 relative min-h-screen overflow-x-clip text-white" id="main-content" tabIndex={-1}>
      <Hero />
      <div className="relative">
        <HomeBackground />
        <div className="relative z-10">
          <Category />
          <HomeSections
            articles={magazineArticles()}
            galleryImages={hairstylesPage.images}
          />
        </div>
      </div>
    </main>
  );
}
