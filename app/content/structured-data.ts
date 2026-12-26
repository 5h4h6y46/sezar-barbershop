import {
  CONTACT,
  SITE_URL,
  shortTitle,
  type SitePageData,
} from "./types";

const absolute = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

const groupLabels: Record<string, { label: string; href: string }> = {
  hairstyles: { label: "مدل مو", href: "/hairstyles" },
  magazine: { label: "مجله سزار", href: "/magazine" },
  services: { label: "خدمات", href: "/#services" },
  shop: { label: "فروشگاه", href: "/shop" },
  branches: { label: "شعبه‌ها", href: "/#locations" },
};

const barbershopId = `${SITE_URL}/#barbershop`;
const websiteId = `${SITE_URL}/#website`;

/** Site-wide LocalBusiness + WebSite structured data. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HairSalon",
        "@id": barbershopId,
        name: "آرایشگاه مردانه سزار",
        alternateName: "Sezar Men's Barbershop",
        url: SITE_URL,
        logo: absolute("/logo.png"),
        image: absolute("/logo.png"),
        description:
          "آرایشگاه مردانه سزار در شیراز با بیش از ۲۰ سال تجربه؛ مدل مو، رنگ مو، بافت مو، گریم داماد و خدمات تخصصی آرایشگاه مردانه.",
        telephone: CONTACT.phone,
        priceRange: "$$",
        currenciesAccepted: "IRR",
        address: {
          "@type": "PostalAddress",
          addressLocality: "شیراز",
          addressRegion: "فارس",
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
          { "@type": "City", name: "شیراز" },
          { "@type": "City", name: "کیش" },
        ],
        department: {
          "@type": "HairSalon",
          "@id": `${SITE_URL}/kish#branch`,
          name: "آرایشگاه مردانه سزار — شعبه کیش",
          url: absolute("/kish"),
          telephone: CONTACT.kishPhone,
          address: {
            "@type": "PostalAddress",
            addressLocality: "کیش",
            addressRegion: "هرمزگان",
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
        url: SITE_URL,
        name: "آرایشگاه مردانه سزار",
        inLanguage: "fa-IR",
        publisher: { "@id": barbershopId },
      },
    ],
  };
}

/** BreadcrumbList matching the visible breadcrumb trail. */
export function breadcrumbsJsonLd(page: SitePageData) {
  const items: { name: string; item: string }[] = [
    { name: "صفحه اصلی", item: absolute("/") },
  ];
  const group = groupLabels[page.group];
  if (group && group.href !== page.path && group.label !== shortTitle(page.h1)) {
    items.push({
      name: group.label,
      item: absolute(group.href.split("#")[0] || "/"),
    });
  }
  items.push({ name: shortTitle(page.h1), item: absolute(page.path) });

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

/** Article structured data for magazine entries. */
export function articleJsonLd(page: SitePageData) {
  const url = absolute(page.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    inLanguage: "fa-IR",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: page.images.slice(0, 4).map((image) => absolute(image.src)),
    ...(page.group === "magazine" ? { articleSection: "مجله سزار" } : {}),
    author: { "@type": "Organization", name: "سزار", url: SITE_URL },
    publisher: { "@id": barbershopId },
    ...(page.date
      ? { datePublished: page.date, dateModified: page.date }
      : {}),
  };
}

/** ProfilePage structured data for the barber profile page. */
export function profileJsonLd(page: SitePageData) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absolute(page.path),
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/about#person`,
      name: "ایمان حاجت‌دوست",
      alternateName: "ایمان سزار",
      jobTitle: "آرایشگر حرفه‌ای",
      url: absolute(page.path),
      image: page.images[0] ? absolute(page.images[0].src) : undefined,
      worksFor: { "@id": barbershopId },
    },
  };
}
