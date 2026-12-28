import type { Metadata } from "next";
import { Category } from "./components/sections/Category/Category";
import { Hero } from "./components/sections/Hero/Hero";
import { HomeBackground } from "./components/sections/HomeBackground/HomeBackground";
import { HomeSections } from "./components/sections/HomeSections/HomeSections";
import { getPage, magazineArticles } from "./content/site";
import { ui } from "./content/ui";

const homePage = getPage("home");
const hairstylesPage = getPage("hairstyles");

const homeCover = homePage.images[0];

export const metadata: Metadata = {
  title: { absolute: homePage.seoTitle },
  description: homePage.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: homePage.seoTitle,
    description: homePage.description,
    url: "/",
    siteName: ui.fa.seo.siteName,
    locale: ui.fa.seo.ogLocale,
    type: "website",
    images: homeCover
      ? [{ url: homeCover.src, alt: homeCover.alt || homePage.h1 }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: homePage.seoTitle,
    description: homePage.description,
    images: homeCover ? [homeCover.src] : undefined,
  },
};

export default function Home() {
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
