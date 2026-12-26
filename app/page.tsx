import type { Metadata } from "next";
import { Category } from "./components/sections/Category/Category";
import { Hero } from "./components/sections/Hero/Hero";
import { HomeBackground } from "./components/sections/HomeBackground/HomeBackground";
import { HomeSections } from "./components/sections/HomeSections/HomeSections";
import { getPage, magazineArticles } from "./content/site";

const homePage = getPage("home");
const hairstylesPage = getPage("hairstyles");

export const metadata: Metadata = {
  title: { absolute: homePage.seoTitle },
  description: homePage.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="site-bg-2 relative min-h-screen overflow-x-clip text-white">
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
