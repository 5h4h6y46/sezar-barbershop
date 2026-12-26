import type { NextConfig } from "next";

const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/index.html", destination: "/" },
  { source: "/mod.html", destination: "/hairstyles" },
  { source: "/mod2.html", destination: "/hairstyles/names" },
  { source: "/modcolor.html", destination: "/hair-color" },
  { source: "/hairstyle-journal.html", destination: "/hairstyle-journal" },
  { source: "/behtarin.html", destination: "/best-barbershop" },
  { source: "/best.html", destination: "/hair-transplant" },
  { source: "/kasht.html", destination: "/hair-transplant" },
  {
    source: "/hair-transplant-in-iran.html",
    destination: "/hair-transplant-in-iran",
  },
  { source: "/kish.html", destination: "/kish" },
  { source: "/sezar.html", destination: "/booking" },
  { source: "/Shop.html", destination: "/shop" },
  { source: "/about.html", destination: "/about" },
  {
    source: "/barbershop-consulting.html",
    destination: "/barbershop-consulting",
  },
  { source: "/damad.html", destination: "/groom" },
  { source: "/Mag/magazine.html", destination: "/magazine" },
  { source: "/Mag/magazine-buzzcut.html", destination: "/magazine/buzz-cut" },
  { source: "/Mag/fashion-hair.html", destination: "/magazine/fashion-hair" },
  { source: "/Mag/hairtapic.html", destination: "/magazine/hair-toppik" },
  { source: "/Mag/taper-fade.html", destination: "/magazine/taper-fade" },
  { source: "/Mag/flow-cut.html", destination: "/magazine/flow-cut" },
  { source: "/Mag/hairorotez.html", destination: "/magazine/hair-prosthesis" },
  { source: "/Mag/mullet.html", destination: "/magazine/mullet" },
  { source: "/Mag/tashrifat.html", destination: "/magazine/tashrifat" },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacyRedirects.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
