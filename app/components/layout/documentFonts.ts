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

const titrZebr = localFont({
  src: "../../fonts/TitrZebr.woff2",
  weight: "700",
  variable: "--font-titr-zebr",
  display: "swap",
  adjustFontFallback: false,
});

/** Font CSS variable classes applied to `<html>` by every document shell. */
export const documentFontVariables = [
  vazirmatn.variable,
  cairo.variable,
  anton.variable,
  titrStencil.variable,
  titrZebr.variable,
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
