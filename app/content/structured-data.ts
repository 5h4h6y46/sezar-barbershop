import { localizedPath } from "@/lib/locale";
import { ui } from "./ui";
import {
  CONTACT,
  SITE_URL,
  shortTitle,
  type Language,
  type SitePageData,
} from "./types";

const absolute = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

const groupLinks: Record<
  string,
  { labelKey: keyof typeof ui.fa.groups; href: string }
> = {
  hairstyles: { labelKey: "hairstyles", href: "/hairstyles" },
  magazine: { labelKey: "magazine", href: "/magazine" },
  services: { labelKey: "services", href: "/#services" },
  shop: { labelKey: "shop", href: "/shop" },
  branches: { labelKey: "branches", href: "/#locations" },
};

const barbershopId = `${SITE_URL}/#barbershop`;

/** Site-wide LocalBusiness + WebSite structured data in the given language. */
export function siteJsonLd(language: Language = "fa") {
  const { seo, home } = ui[language];
  const homeUrl = absolute(localizedPath("/", language));
  const kishUrl = absolute(localizedPath("/kish", language));
  const websiteId = `${homeUrl}#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HairSalon",
        "@id": barbershopId,
        name: seo.siteName,
        alternateName: "Sezar Men's Barbershop",
        url: `${SITE_URL}/`,
        logo: absolute("/sezar-barbershop-logo.webp"),
        image: absolute("/sezar-barbershop-logo.webp"),
        description: home.pageDescription,
        telephone: CONTACT.phone,
        priceRange: "$$",
        currenciesAccepted: "IRR",
        address: {
          "@type": "PostalAddress",
          addressLocality: seo.cityShiraz,
          addressRegion: seo.regionFars,
          addressCountry: "IR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 29.6444958,
          longitude: 52.5036802,
        },
        hasMap: CONTACT.map,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        sameAs: [
          CONTACT.instagram,
          CONTACT.telegram,
          CONTACT.whatsapp,
          CONTACT.kishInstagram,
        ],
        areaServed: [
          { "@type": "City", name: seo.cityShiraz },
          { "@type": "City", name: seo.cityKish },
        ],
        department: {
          "@type": "HairSalon",
          "@id": `${SITE_URL}/kish#branch`,
          name: seo.kishBranch,
          url: kishUrl,
          telephone: CONTACT.kishPhone,
          address: {
            "@type": "PostalAddress",
            addressLocality: seo.cityKish,
            addressRegion: seo.regionHormozgan,
            addressCountry: "IR",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Saturday",
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "10:00",
              closes: "22:00",
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: seo.siteName,
        inLanguage: seo.inLanguage,
        publisher: { "@id": barbershopId },
      },
    ],
  };
}

/**
 * BreadcrumbList matching the visible breadcrumb trail.
 * `page` is expected to be already localized for `language`.
 */
export function breadcrumbsJsonLd(
  page: SitePageData,
  language: Language = "fa",
) {
  const { nav, groups } = ui[language];
  const localized = (path: string) =>
    absolute(localizedPath(path, language));
  const items: { name: string; item: string }[] = [
    { name: nav.home, item: localized("/") },
  ];
  const group = groupLinks[page.group];
  const groupLabel = group ? groups[group.labelKey] : undefined;
  if (
    group &&
    groupLabel &&
    group.href !== page.path &&
    groupLabel !== shortTitle(page.h1)
  ) {
    items.push({
      name: groupLabel,
      item: localized(group.href.split("#")[0] || "/"),
    });
  }
  items.push({ name: shortTitle(page.h1), item: localized(page.path) });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

/**
 * Article structured data for magazine entries.
 * `page` is expected to be already localized for `language`.
 */
export function articleJsonLd(page: SitePageData, language: Language = "fa") {
  const { seo, groups, common } = ui[language];
  const url = absolute(localizedPath(page.path, language));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    inLanguage: seo.inLanguage,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: page.images.slice(0, 4).map((image) => absolute(image.src)),
    ...(page.group === "magazine" ? { articleSection: groups.magazine } : {}),
    author: { "@type": "Organization", name: common.brand, url: SITE_URL },
    publisher: { "@id": barbershopId },
    ...(page.date
      ? { datePublished: page.date, dateModified: page.date }
      : {}),
  };
}

/**
 * ProfilePage structured data for the barber profile page.
 * `page` is expected to be already localized for `language`.
 */
export function profileJsonLd(page: SitePageData, language: Language = "fa") {
  const { seo } = ui[language];
  const url = absolute(localizedPath(page.path, language));
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      "@id": `${absolute(localizedPath("/about", language))}#person`,
      name: seo.personName,
      alternateName: seo.personAlternateName,
      jobTitle: seo.jobTitle,
      url,
      image: page.images[0] ? absolute(page.images[0].src) : undefined,
      worksFor: { "@id": barbershopId },
    },
  };
}
