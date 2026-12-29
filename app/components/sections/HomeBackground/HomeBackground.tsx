"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { withBasePath } from "@/lib/site-paths";
import { useLanguage, type Language } from "../../providers/LanguageProvider";
import { useRoutePathname } from "../../providers/useRoutePathname";

/**
 * Decorative ink/tattoo motifs scattered randomly behind the content of
 * every page (starting below the page hero / featured area).
 *
 * - Each asset has its own editable `alt` text (used for image SEO).
 * - Positions are truly random-looking (seeded PRNG, no grid/rows/columns)
 *   but deterministic per page + screen size, so they never move on reload.
 * - A collision test (rotated bounding boxes + gap) keeps every motif
 *   separate; placement adapts to the measured page area and screen width.
 * - Server-rendered fallback images keep the alt/src tags in the HTML.
 */

type Asset = {
  /** File inside /public/assets. */
  file: string;
  /** Editable SEO alt text for this motif. */
  alt: string;
  /** Intrinsic width / height ratio. */
  ratio: number;
};

const ASSETS: readonly Asset[] = [
  {
    file: "anat skull 2.png",
    ratio: 1421 / 1440,
    alt: "طرح جمجمه آناتومیک تزئینی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "anat skull 3.png",
    ratio: 1052 / 1500,
    alt: "طرح جمجمه آناتومیک با جزئیات برای پس‌زمینه سایت آرایشگاه سزار",
  },
  {
    file: "anat skull.png",
    ratio: 1214 / 1294,
    alt: "طرح جمجمه آناتومیک هنری برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "$.png",
    ratio: 1,
    alt: "طرح نماد دلار برای پس‌زمینه خدمات حرفه‌ای آرایشگاه سزار",
  },
  {
    file: "asdasd.png",
    ratio: 286 / 558,
    alt: "طرح اژدهای تزئینی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "c1b6415e-5cf1-4682-b333-63550d61397b.png",
    ratio: 314 / 141,
    alt: "طرح تیغ اصلاح کلاسیک برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "Circle.png",
    ratio: 1,
    alt: "طرح حلقه قلم‌موی گرافیکی برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "Cirlce.png",
    ratio: 1,
    alt: "طرح حلقه خطی تزئینی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "fdgdfg.png",
    ratio: 299 / 365,
    alt: "طرح تاج سلطنتی قرمز برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "fdsf.png",
    ratio: 92 / 441,
    alt: "طرح میله آرایشگاه کلاسیک برای پس‌زمینه سایت سزار",
  },
  {
    file: "ffgdg.png",
    ratio: 99 / 171,
    alt: "طرح ماشین اصلاح برقی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "hgghhg.png",
    ratio: 139 / 257,
    alt: "طرح قیچی آرایشگری برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "hhgghg.png",
    ratio: 128 / 163,
    alt: "طرح لیوان نوشیدنی برای پس‌زمینه استایل مردانه سزار",
  },
  {
    file: "hjhjh.png",
    ratio: 104 / 226,
    alt: "طرح ماشین اصلاح دستی برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "Horns.png",
    ratio: 1,
    alt: "طرح شاخ‌های گرافیکی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "icons smiley.png",
    ratio: 1,
    alt: "طرح ایموجی لبخند برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "jhhhhh.png",
    ratio: 122 / 118,
    alt: "طرح ضربدر قلم‌مویی برای پس‌زمینه گرافیکی آرایشگاه سزار",
  },
  {
    file: "jhjhhj.png",
    ratio: 118 / 280,
    alt: "طرح ماشین اصلاح حرفه‌ای برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "jj.png",
    ratio: 223 / 251,
    alt: "طرح تاج سلطنتی برای پس‌زمینه خدمات ویژه آرایشگاه سزار",
  },
  {
    file: "kgg.png",
    ratio: 86 / 286,
    alt: "طرح میله آرایشگاه با نوارهای رنگی برای پس‌زمینه سزار",
  },
  {
    file: "kjh.png",
    ratio: 105 / 145,
    alt: "طرح ضربدر گرافیکی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "ksjdjf.png",
    ratio: 126 / 405,
    alt: "طرح میله آرایشگاه کلاسیک برای پس‌زمینه سایت آرایشگاه سزار",
  },
  {
    file: "qew.png",
    ratio: 87 / 334,
    alt: "طرح میله آرایشگاه تزئینی برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "qwe.png",
    ratio: 129 / 112,
    alt: "طرح پارچه قرمز تزئینی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "qwee.png",
    ratio: 176 / 344,
    alt: "طرح تیغ خط‌انداز برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "qwweqe.png",
    ratio: 246 / 317,
    alt: "طرح صندلی آرایشگری کلاسیک برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "outline.png",
    ratio: 1355 / 1110,
    alt: "طرح رادیو کاست گرافیکی برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "outlines 4.png",
    ratio: 1456 / 1094,
    alt: "طرح اسکناس‌های دلار برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "rtyt.png",
    ratio: 350 / 424,
    alt: "طرح گل رز قرمز برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "sad face.png",
    ratio: 1,
    alt: "طرح چهره ناراحت گرافیکی برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "sdfdsf.png",
    ratio: 223 / 270,
    alt: "طرح اژدهای ژاپنی برای پس‌زمینه هنری آرایشگاه سزار",
  },
  {
    file: "sdfsdf.png",
    ratio: 57 / 173,
    alt: "طرح میله آرایشگاه کلاسیک برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "sdsf.png",
    ratio: 144 / 202,
    alt: "طرح قیچی آرایشگری باز برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "Square.png",
    ratio: 1384 / 1387,
    alt: "طرح کادر مربعی کلاسیک برای پس‌زمینه آرایشگاه سزار",
  },
  {
    file: "werw3.png",
    ratio: 240 / 222,
    alt: "طرح گل رز سیاه برای پس‌زمینه آرایشگاه مردانه سزار",
  },
  {
    file: "X.png",
    ratio: 1,
    alt: "طرح علامت ضربدر برای پس‌زمینه گرافیکی آرایشگاه سزار",
  },
];

const ALT_EN: Record<string, string> = {
  "anat skull 2.png":
    "Decorative anatomical skull design for the Sezar men's barbershop background",
  "anat skull 3.png":
    "Detailed anatomical skull design for the Sezar barbershop website background",
  "anat skull.png":
    "Artistic anatomical skull design for the Sezar barbershop background",
  "$.png":
    "Dollar sign design for the Sezar barbershop professional services background",
  "asdasd.png":
    "Decorative dragon design for the Sezar men's barbershop background",
  "c1b6415e-5cf1-4682-b333-63550d61397b.png":
    "Classic straight razor design for the Sezar barbershop background",
  "Circle.png":
    "Graphic brush ring design for the Sezar barbershop background",
  "Cirlce.png":
    "Decorative line circle design for the Sezar men's barbershop background",
  "fdgdfg.png": "Red royal crown design for the Sezar barbershop background",
  "fdsf.png": "Classic barber pole design for the Sezar website background",
  "ffgdg.png":
    "Electric hair clipper design for the Sezar men's barbershop background",
  "hgghhg.png": "Barber scissors design for the Sezar barbershop background",
  "hhgghg.png":
    "Drink glass design for the Sezar men's style background",
  "hjhjh.png":
    "Manual hair clipper design for the Sezar barbershop background",
  "Horns.png":
    "Graphic horns design for the Sezar men's barbershop background",
  "icons smiley.png":
    "Smiley emoji design for the Sezar barbershop background",
  "jhhhhh.png":
    "Brushstroke cross design for the Sezar barbershop graphic background",
  "jhjhhj.png":
    "Professional hair clipper design for the Sezar barbershop background",
  "jj.png":
    "Royal crown design for the Sezar barbershop special services background",
  "kgg.png":
    "Barber pole with colored stripes design for the Sezar background",
  "kjh.png":
    "Graphic cross design for the Sezar men's barbershop background",
  "ksjdjf.png":
    "Classic barber pole design for the Sezar barbershop website background",
  "qew.png": "Decorative barber pole design for the Sezar barbershop background",
  "qwe.png":
    "Decorative red fabric design for the Sezar men's barbershop background",
  "qwee.png": "Straight razor design for the Sezar barbershop background",
  "qwweqe.png":
    "Classic barber chair design for the Sezar barbershop background",
  "outline.png":
    "Graphic boombox design for the Sezar men's barbershop background",
  "outlines 4.png": "Dollar bills design for the Sezar barbershop background",
  "rtyt.png": "Red rose flower design for the Sezar barbershop background",
  "sad face.png":
    "Graphic sad face design for the Sezar barbershop background",
  "sdfdsf.png":
    "Japanese dragon design for the Sezar barbershop art background",
  "sdfsdf.png":
    "Classic barber pole design for the Sezar men's barbershop background",
  "sdsf.png":
    "Open barber scissors design for the Sezar barbershop background",
  "Square.png":
    "Classic square frame design for the Sezar barbershop background",
  "werw3.png":
    "Black rose flower design for the Sezar men's barbershop background",
  "X.png": "Cross mark design for the Sezar barbershop graphic background",
};

const ALT_AR: Record<string, string> = {
  "anat skull 2.png":
    "تصميم جمجمة تشريحية تزييني لخلفية صالون سيزار للرجال",
  "anat skull 3.png":
    "تصميم جمجمة تشريحية مفصّل لخلفية موقع صالون سيزار",
  "anat skull.png": "تصميم جمجمة تشريحية فني لخلفية صالون سيزار",
  "$.png":
    "تصميم رمز الدولار لخلفية خدمات صالون سيزار الاحترافية",
  "asdasd.png": "تصميم تنين تزييني لخلفية صالون سيزار للرجال",
  "c1b6415e-5cf1-4682-b333-63550d61397b.png":
    "تصميم موس حلاقة كلاسيكي لخلفية صالون سيزار",
  "Circle.png": "تصميم حلقة فرشاة رسمية لخلفية صالون سيزار",
  "Cirlce.png":
    "تصميم حلقة خطية تزيينية لخلفية صالون سيزار للرجال",
  "fdgdfg.png": "تصميم تاج ملكي أحمر لخلفية صالون سيزار",
  "fdsf.png": "تصميم عمود صالون حلاقة كلاسيكي لخلفية موقع سيزار",
  "ffgdg.png":
    "تصميم ماكينة حلاقة كهربائية لخلفية صالون سيزار للرجال",
  "hgghhg.png": "تصميم مقص حلاقة لخلفية صالون سيزار",
  "hhgghg.png": "تصميم كوب مشروب لخلفية أناقة الرجل في سيزار",
  "hjhjh.png": "تصميم ماكينة حلاقة يدوية لخلفية صالون سيزار",
  "Horns.png": "تصميم قرون رسمية لخلفية صالون سيزار للرجال",
  "icons smiley.png": "تصميم رمز ابتسامة لخلفية صالون سيزار",
  "jhhhhh.png":
    "تصميم علامة X بضربة فرشاة لخلفية صالون سيزار الرسمية",
  "jhjhhj.png": "تصميم ماكينة حلاقة احترافية لخلفية صالون سيزار",
  "jj.png":
    "تصميم تاج ملكي لخلفية خدمات صالون سيزار المميزة",
  "kgg.png":
    "تصميم عمود صالون حلاقة بخطوط ملونة لخلفية سيزار",
  "kjh.png": "تصميم علامة X رسمية لخلفية صالون سيزار للرجال",
  "ksjdjf.png":
    "تصميم عمود صالون حلاقة كلاسيكي لخلفية موقع صالون سيزار",
  "qew.png": "تصميم عمود صالون حلاقة تزييني لخلفية صالون سيزار",
  "qwe.png":
    "تصميم قماش أحمر تزييني لخلفية صالون سيزار للرجال",
  "qwee.png": "تصميم موس حلاقة لخلفية صالون سيزار",
  "qwweqe.png": "تصميم كرسي حلاقة كلاسيكي لخلفية صالون سيزار",
  "outline.png":
    "تصميم راديو كاسيت رسمي لخلفية صالون سيزار للرجال",
  "outlines 4.png": "تصميم أوراق نقدية دولار لخلفية صالون سيزار",
  "rtyt.png": "تصميم زهرة ورد حمراء لخلفية صالون سيزار",
  "sad face.png": "تصميم وجه حزين رسمي لخلفية صالون سيزار",
  "sdfdsf.png":
    "تصميم تنين ياباني لخلفية صالون سيزار الفنية",
  "sdfsdf.png":
    "تصميم عمود صالون حلاقة كلاسيكي لخلفية صالون سيزار للرجال",
  "sdsf.png": "تصميم مقص حلاقة مفتوح لخلفية صالون سيزار",
  "Square.png": "تصميم إطار مربع كلاسيكي لخلفية صالون سيزار",
  "werw3.png":
    "تصميم زهرة ورد سوداء لخلفية صالون سيزار للرجال",
  "X.png": "تصميم علامة X لخلفية صالون سيزار الرسمية",
};

function localizedAlt(key: string, fallback: string, language: Language) {
  if (language === "en") return ALT_EN[key] ?? fallback;
  if (language === "ar") return ALT_AR[key] ?? fallback;
  return fallback;
}

const SEED = 0x5e2a7;
const EDGE_PAD = 14;

/** mulberry32 — tiny deterministic PRNG. */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashPath(path: string) {
  let hash = 2166136261;
  for (let i = 0; i < path.length; i++) {
    hash ^= path.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function shuffled<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function assetSrc(asset: Asset) {
  return withBasePath(`/assets/${encodeURIComponent(asset.file)}`);
}

/* ------------------------- Client-side random scatter ------------------------ */

type Placed = {
  key: string;
  src: string;
  alt: string;
  /** Center position in px inside the layer. */
  x: number;
  y: number;
  /** Rendered width in px (height follows the intrinsic ratio). */
  width: number;
  /** Rotated bounding-box half extents in px (collision test). */
  hw: number;
  hh: number;
  rotate: number;
  flip: boolean;
  opacity: number;
};

function buildLayout(width: number, height: number, pathname: string): Placed[] {
  const rng = createRng((SEED ^ hashPath(pathname)) >>> 0);
  const order = shuffled(ASSETS, rng);
  const count = order.length;
  const area = width * height;

  // Size motifs from the available area + screen width: keeps every page
  // (short or very tall) at a comfortable density.
  const unit = clamp(
    Math.sqrt(area / (count * 8)),
    34,
    Math.min(170, width * 0.22),
  );
  const gap = clamp(width * 0.015, 10, 20);
  const bandHeight = height / count;
  const placed: Placed[] = [];

  const collides = (x: number, y: number, hw: number, hh: number) =>
    placed.some(
      (item) =>
        Math.abs(x - item.x) < hw + item.hw + gap &&
        Math.abs(y - item.y) < hh + item.hh + gap,
    );

  order.forEach((asset, index) => {
    const widthPx = Math.max(24, unit * (0.8 + rng() * 0.5));
    const maxHeight = unit * 2.2;
    let w = widthPx;
    if (w / asset.ratio > maxHeight) w = maxHeight * asset.ratio;
    const h = w / asset.ratio;

    const rotate = Math.round((rng() * 32 - 16) * 10) / 10;
    const flip = rng() < 0.5;
    const opacity = Math.round((0.1 + rng() * 0.09) * 100) / 100;

    const angle = (Math.abs(rotate) * Math.PI) / 180;
    const hw = (w * Math.cos(angle) + h * Math.sin(angle)) / 2;
    const hh = (w * Math.sin(angle) + h * Math.cos(angle)) / 2;

    const minX = EDGE_PAD + hw;
    const maxX = Math.max(minX, width - EDGE_PAD - hw);
    const minY = EDGE_PAD + hh;
    const maxY = Math.max(minY, height - EDGE_PAD - hh);

    // Each motif targets its own vertical band (randomly jittered) for an
    // even scatter, then retries with fresh random points when it would
    // collide with an earlier motif.
    const targetY = (index + 0.5) * bandHeight;
    let x = minX;
    let y = clamp(targetY, minY, maxY);
    let found = false;

    for (let attempt = 0; attempt < 420 && !found; attempt++) {
      const cx = minX + rng() * (maxX - minX);
      let cy: number;
      if (attempt < 280) {
        const spread = bandHeight * (0.7 + attempt * 0.02);
        cy = clamp(targetY + (rng() * 2 - 1) * spread, minY, maxY);
      } else {
        cy = minY + rng() * (maxY - minY);
      }
      if (!collides(cx, cy, hw, hh)) {
        x = cx;
        y = cy;
        found = true;
      }
    }

    if (!found) {
      // Guaranteed fallback: scan the area for any free spot.
      const step = 6;
      outer: for (let sy = minY; sy <= maxY + 0.01; sy += step) {
        for (let sx = minX; sx <= maxX + 0.01; sx += step) {
          if (!collides(sx, sy, hw, hh)) {
            x = sx;
            y = sy;
            found = true;
            break outer;
          }
        }
      }
    }

    placed.push({
      key: asset.file,
      src: assetSrc(asset),
      alt: asset.alt,
      x,
      y,
      width: w,
      hw,
      hh,
      rotate,
      flip,
      opacity,
    });
  });

  return placed;
}

/* --------------------- Server-rendered fallback scatter --------------------- */

type FallbackItem = {
  key: string;
  src: string;
  alt: string;
  left: number;
  top: number;
  widthCss: string;
  rotate: number;
  flip: boolean;
  opacity: number;
};

function buildFallback(): FallbackItem[] {
  const rng = createRng(SEED ^ 0xa11ce);
  const count = ASSETS.length;

  return ASSETS.map((asset, index) => {
    const top = 4 + ((index + 0.1 + rng() * 0.8) / count) * 92;
    const left = 6 + rng() * 88;
    const maxWidth = 120 + rng() * 90;
    const minWidth = Math.round(maxWidth * 0.55);
    const vw = Math.round((maxWidth / 12.6) * 10) / 10;
    const maxHeightVh = 20 + rng() * 10;
    return {
      key: asset.file,
      src: assetSrc(asset),
      alt: asset.alt,
      left: Math.round(left * 10) / 10,
      top: Math.round(top * 10) / 10,
      widthCss: `min(clamp(${minWidth}px, ${vw}vw, ${maxWidth}px), calc(${maxHeightVh.toFixed(1)}vh * ${asset.ratio.toFixed(3)}))`,
      rotate: Math.round((rng() * 32 - 16) * 10) / 10,
      flip: rng() < 0.5,
      opacity: Math.round((0.1 + rng() * 0.09) * 100) / 100,
    };
  });
}

const FALLBACK = buildFallback();

const MOTIF_CLASS =
  "absolute block max-w-none [filter:brightness(0)_invert(1)_sepia(1)_saturate(3.2)_hue-rotate(-46deg)]";

/* --------------------------------- Component -------------------------------- */

export function HomeBackground() {
  const pathname = useRoutePathname();
  const { language } = useLanguage();
  const layerRef = useRef<HTMLDivElement>(null);
  const lastSignature = useRef("");
  const [layout, setLayout] = useState<Placed[] | null>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const width = layer.clientWidth;
      const height = layer.clientHeight;
      if (!width || !height) return;

      const signature = `${pathname}|${width}x${height}`;
      if (signature === lastSignature.current) return;
      lastSignature.current = signature;
      setLayout(buildLayout(width, height, pathname));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(layer);
    window.addEventListener("resize", schedule);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden={false}
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      ref={layerRef}
    >
      {layout
        ? layout.map((item) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={localizedAlt(item.key, item.alt, language)}
              className={MOTIF_CLASS}
              decoding="async"
              draggable={false}
              key={item.key}
              loading="lazy"
              src={item.src}
              style={{
                left: `${item.x}px`,
                top: `${item.y}px`,
                width: `${item.width}px`,
                height: "auto",
                opacity: item.opacity,
                transform: `translate(-50%, -50%) rotate(${item.rotate}deg) scaleX(${item.flip ? -1 : 1})`,
              }}
            />
          ))
        : FALLBACK.map((item) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={localizedAlt(item.key, item.alt, language)}
              className={MOTIF_CLASS}
              decoding="async"
              draggable={false}
              key={item.key}
              loading="lazy"
              src={item.src}
              style={
                {
                  left: `${item.left}%`,
                  top: `${item.top}%`,
                  width: item.widthCss,
                  height: "auto",
                  opacity: item.opacity,
                  transform: `translate(-50%, -50%) rotate(${item.rotate}deg) scaleX(${item.flip ? -1 : 1})`,
                } as CSSProperties
              }
            />
          ))}
    </div>
  );
}
