import type {
  GalleryImage,
  Language,
  PageTranslationSet,
  RelatedItem,
  SitePageData,
} from "../types";
import { shortTitle } from "../types";
import { getPageTranslations } from "./index";

/**
 * Returns the page data in the selected language. Persian uses the original
 * crawled content unless a dedicated Persian override exists (e.g. the
 * originally-Arabic article that now has a Persian translation).
 */
export function localizePage(
  page: SitePageData,
  translations: PageTranslationSet | undefined,
  language: Language,
): SitePageData {
  const tr = translations?.[language];
  if (!tr) return page;

  return {
    ...page,
    h1: tr.h1 || page.h1,
    description: tr.description || page.description,
    blocks: page.blocks.map((block, index) => ({
      ...block,
      text: tr.blocks[index] ?? block.text,
    })),
    images: page.images.map((image, index) => ({
      ...image,
      alt: tr.images[index] ?? image.alt,
    })),
  };
}

/** Localizes the card fields (title/description/label) of a related item. */
export function localizeRelated<T extends RelatedItem>(
  item: T,
  language: Language,
): T {
  const tr = getPageTranslations(item.key)?.[language];
  if (!tr) return item;

  const title = tr.h1 || item.title;
  return {
    ...item,
    title,
    label: shortTitle(title),
    description: tr.description || item.description,
  };
}

/** Localizes gallery image alt texts using a page's translation entries. */
export function localizeGalleryImages(
  images: GalleryImage[],
  pageKey: string,
  language: Language,
): GalleryImage[] {
  const alts = getPageTranslations(pageKey)?.[language]?.images;
  if (!alts) return images;

  return images.map((image, index) => ({
    ...image,
    alt: alts[index] ?? image.alt,
  }));
}
