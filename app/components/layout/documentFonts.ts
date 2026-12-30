import { Anton, Cairo, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/site-paths";
import { fontVariables } from "@/app/fonts";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

// Hero typography uses display faces; Cairo and Anton are not needed for the
// first paint of the default (Farsi) site, so keep them out of the render
// critical path. They still load on demand from CSS when used.
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
  preload: false,
});

const titrStencil = localFont({
  src: "../../fonts/TitrStencil.woff2",
  weight: "400",
  variable: "--font-titr-stencil",
  display: "swap",
  adjustFontFallback: false,
});

// TitrZebr is the hero headline face and by far the largest font. It is split
// into disjoint Arabic/Persian and Latin subsets (see scripts/subset-fonts.mjs)
// that are combined by the `.font-titr-zebr` utility in globals.css;
// `unicode-range` lets each page download only the script it actually renders.
// Neither subset is preloaded so the font never competes with the LCP image.
const titrZebrAr = localFont({
  src: "../../fonts/TitrZebr-ar.woff2",
  weight: "700",
  variable: "--font-titr-zebr-ar",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0020, U+0025, U+0030-0039, U+00A0, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+2010-2027, U+2030-205E, U+2190-2199, U+FB50-FDFF, U+FE70-FEFF",
    },
  ],
});

const titrZebrLat = localFont({
  src: "../../fonts/TitrZebr-lat.woff2",
  weight: "700",
  variable: "--font-titr-zebr-lat",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0020-007E, U+00A0-00FF, U+2000-206F, U+20AC, U+2122, U+2190-2199, U+2212, U+FEFF, U+FFFD",
    },
  ],
});

/** Font CSS variable classes applied to `<html>` by every document shell. */
export const documentFontVariables = [
  vazirmatn.variable,
  cairo.variable,
  anton.variable,
  titrStencil.variable,
  titrZebrAr.variable,
  titrZebrLat.variable,
  fontVariables,
].join(" ");

// Tileable page backgrounds are public files referenced from `globals.css`.
// CSS `url(...)` is not rewritten by Next.js, so the base-path-aware URLs are
// injected as custom properties on <html> and consumed by `.site-bg-*`.
export const backgroundImageVars = {
  "--site-bg-2-image": `url("${withBasePath("/sezar-barbershop-background-2.webp")}")`,
  "--site-bg-3-image": `url("${withBasePath("/sezar-barbershop-background-3.webp")}")`,
  "--site-bg-4-image": `url("${withBasePath("/sezar-barbershop-background-4.webp")}")`,
} as CSSProperties;
