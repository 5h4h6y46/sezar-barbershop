export type ContentBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list-item"; text: string };

export type GalleryImage = {
  src: string;
  alt: string;
};

export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
  internal?: boolean;
  oldPath?: string;
};

export type PageKind =
  | "home"
  | "gallery"
  | "page"
  | "article"
  | "booking"
  | "products"
  | "profile"
  | "magazine";

export type Language = "fa" | "en" | "ar";

/** Translatable text fields of a page for one language. */
export type PageTranslation = {
  h1: string;
  description: string;
  /** Same order/length as SitePageData.blocks; each item replaces block.text. */
  blocks: string[];
  /** Same order/length as SitePageData.images; each item replaces image.alt. */
  images: string[];
};

export type PageTranslationSet = Partial<Record<Language, PageTranslation>>;

export type SitePageData = {
  key: string;
  oldPath: string;
  path: string;
  group: string;
  kind: PageKind;
  dir: "rtl" | "ltr";
  date: string | null;
  seoTitle: string;
  h1: string;
  description: string;
  blocks: ContentBlock[];
  images: GalleryImage[];
  links: SiteLink[];
};

export type RouteInfo = {
  key: string;
  oldPath: string;
  path: string;
  group: string;
  kind: PageKind;
  date?: string;
};

export type RelatedItem = {
  key: string;
  path: string;
  title: string;
  label: string;
  description: string;
  image: string | null;
  group: string;
  kind: PageKind;
};

/**
 * Public origin + base path the site is served from.
 *
 * The deploy workflow passes the GitHub Pages `base_url`
 * (`https://<user>.github.io/<repo>`) so canonicals, the sitemap, robots.txt
 * and structured data all point at the live GitHub Pages URLs. The fallback
 * matches that deployment so a build without the env var can never publish
 * `www.sezarbarber.ir` URLs (the custom domain is not connected yet). Update
 * the fallback when the custom domain goes live.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://5h4h6y46.github.io/sezar-barbershop"
).replace(/\/+$/, "");

export const CONTACT = {
  phone: "+989374676943",
  phoneDisplay: "0937 467 6943",
  phoneHref: "tel:+989374676943",
  whatsapp: "https://wa.me/989374676943",
  instagram: "https://www.instagram.com/is.sezar",
  telegram: "https://t.me/+989017011598",
  shopPhone: "+989017011598",
  shopTel: "tel:+989017011598",
  kishPhone: "+989399133554",
  kishPhoneDisplay: "+98 939 913 3554",
  kishTel: "tel:+989399133554",
  kishWhatsapp: "https://wa.me/989399133554",
  kishInstagram: "https://www.instagram.com/kishhaircut",
  map: "https://www.google.com/maps/search/?api=1&query=29.6444958,52.5036802",
};

export function shortTitle(text: string, max = 64): string {
  const first = (text.split(/[؛|؟?]/)[0] || text).trim();
  if (first.length <= max) return first;
  return `${first.slice(0, max).trim()}…`;
}
