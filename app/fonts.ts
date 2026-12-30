import localFont from "next/font/local";

/**
 * Extra font families stored in /font at the project root.
 * Each one is exposed as a CSS variable (--font-<name>) and a class
 * (.font-<name>) defined in app/globals.css, so it can be applied to any
 * element in the app. Preload is off for these optional display fonts so
 * they only download when actually used.
 */

const againstMyself = localFont({
  src: "./fonts/AgainstMyself.ttf",
  weight: "400",
  variable: "--font-against-myself",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const amiri = localFont({
  src: [
    { path: "./fonts/Amiri-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Amiri-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Amiri-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Amiri-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const arefRuqaa = localFont({
  src: [
    { path: "./fonts/ArefRuqaa-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/ArefRuqaa-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-aref-ruqaa",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const beograd = localFont({
  src: "./fonts/Beograd.ttf",
  weight: "400",
  variable: "--font-beograd",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const bopollux = localFont({
  src: "./fonts/Bopollux.ttf",
  weight: "400",
  variable: "--font-bopollux",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const neoBopollux = localFont({
  src: "./fonts/NeoBopollux.ttf",
  weight: "400",
  variable: "--font-neo-bopollux",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const degrassi = localFont({
  src: "./fonts/Degrassi.otf",
  weight: "400",
  variable: "--font-degrassi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const degrassiFront = localFont({
  src: "./fonts/DegrassiFront.otf",
  weight: "400",
  variable: "--font-degrassi-front",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const degrassiBack = localFont({
  src: "./fonts/DegrassiBack.otf",
  weight: "400",
  variable: "--font-degrassi-back",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const diavolo = localFont({
  src: "./fonts/Diavolo.otf",
  weight: "400",
  variable: "--font-diavolo",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const donGraffiti = localFont({
  src: "./fonts/DonGraffiti.otf",
  weight: "400",
  variable: "--font-don-graffiti",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const eater = localFont({
  src: "./fonts/Eater-Regular.ttf",
  weight: "400",
  variable: "--font-eater",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const edoSz = localFont({
  src: "./fonts/EdoSZ.woff2",
  weight: "400",
  variable: "--font-edo-sz",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const graffitiDesiderium = localFont({
  src: "./fonts/GraffitiDesiderium-Regular.ttf",
  weight: "400",
  variable: "--font-graffiti-desiderium",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const graffonti3dDrop = localFont({
  src: "./fonts/Graffonti-3dDrop.ttf",
  weight: "400",
  variable: "--font-graffonti-3d-drop",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const graffontiAtomicBomb = localFont({
  src: "./fonts/Graffonti-AtomicBomb.ttf",
  weight: "400",
  variable: "--font-graffonti-atomic-bomb",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const graffontiGradientFill = localFont({
  src: "./fonts/Graffonti-GradientFill.ttf",
  weight: "400",
  variable: "--font-graffonti-gradient-fill",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const hoaxVandal = localFont({
  src: "./fonts/HoaxVandal.ttf",
  weight: "400",
  variable: "--font-hoax-vandal",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const hvdPeace = localFont({
  src: "./fonts/HVDPeace.woff2",
  weight: "400",
  variable: "--font-hvd-peace",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const jacquard24 = localFont({
  src: "./fonts/Jacquard24-Regular.ttf",
  weight: "400",
  variable: "--font-jacquard-24",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const johnnyCyanide = localFont({
  src: "./fonts/Johnnycyanide-Regular.ttf",
  weight: "400",
  variable: "--font-johnny-cyanide",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const lalezar = localFont({
  src: "./fonts/Lalezar-Regular.woff2",
  weight: "400",
  variable: "--font-lalezar",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const lateef = localFont({
  src: [
    { path: "./fonts/Lateef-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/Lateef-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Lateef-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Lateef-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Lateef-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Lateef-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Lateef-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-lateef",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const maelstrom = localFont({
  src: "./fonts/Maelstrom.ttf",
  weight: "400",
  variable: "--font-maelstrom",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const mostWazted = localFont({
  src: "./fonts/MostWazted.ttf",
  weight: "400",
  variable: "--font-most-wazted",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const notoNastaliqUrdu = localFont({
  src: [
    { path: "./fonts/NotoNastaliqUrdu-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/NotoNastaliqUrdu-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/NotoNastaliqUrdu-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/NotoNastaliqUrdu-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-noto-nastaliq-urdu",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const oi = localFont({
  src: "./fonts/Oi-Regular.ttf",
  weight: "400",
  variable: "--font-oi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const permanentMarker = localFont({
  src: "./fonts/PermanentMarker-Regular.woff2",
  weight: "400",
  variable: "--font-permanent-marker",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const punkKid = localFont({
  src: "./fonts/PunkKid.ttf",
  weight: "400",
  variable: "--font-punk-kid",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const rakkas = localFont({
  src: "./fonts/Rakkas-Regular.ttf",
  weight: "400",
  variable: "--font-rakkas",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const sotra = localFont({
  src: "./fonts/Sotra.ttf",
  weight: "400",
  variable: "--font-sotra",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const streetToxic = localFont({
  src: "./fonts/StreetToxicDemo.otf",
  weight: "400",
  variable: "--font-street-toxic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** All extra font CSS variables — applied to <html> by `layout/documentFonts.ts`. */
export const fontVariables = [
  againstMyself.variable,
  amiri.variable,
  arefRuqaa.variable,
  beograd.variable,
  bopollux.variable,
  neoBopollux.variable,
  degrassi.variable,
  degrassiFront.variable,
  degrassiBack.variable,
  diavolo.variable,
  donGraffiti.variable,
  eater.variable,
  edoSz.variable,
  graffitiDesiderium.variable,
  graffonti3dDrop.variable,
  graffontiAtomicBomb.variable,
  graffontiGradientFill.variable,
  hoaxVandal.variable,
  hvdPeace.variable,
  jacquard24.variable,
  johnnyCyanide.variable,
  lalezar.variable,
  lateef.variable,
  maelstrom.variable,
  mostWazted.variable,
  notoNastaliqUrdu.variable,
  oi.variable,
  permanentMarker.variable,
  punkKid.variable,
  rakkas.variable,
  sotra.variable,
  streetToxic.variable,
].join(" ");
