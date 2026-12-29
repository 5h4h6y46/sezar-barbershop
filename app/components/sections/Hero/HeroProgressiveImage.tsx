import { withBasePath } from "@/lib/site-paths";
import { HERO_BACKGROUND, HERO_PORTRAIT } from "./hero-image-data";

/**
 * Hero imagery is plain markup so it paints at full speed without hydration:
 *
 * 1. The hero section / portrait wrapper carries a tiny inline LQIP (blurred
 *    32px WebP data URI) as its CSS background - first paint needs zero
 *    network requests for the artwork.
 * 2. The small "mid" tier (`tiers[0]`) is a real `<img src>` in the SSR HTML
 *    with `fetchPriority="high"`, so the browser preload scanner streams it
 *    immediately, with no JavaScript involved.
 * 3. A transparent high-tier `<img>` sits on top of each image. The tiny inline
 *    boot script rendered by `Hero.tsx` fills in its `src` and fades it in once
 *    the mid image has arrived and the main thread is idle. It runs without
 *    waiting for React hydration (which is slow on weak connections) and
 *    skips the upgrade entirely on data-saver / 2G / prefers-reduced-data.
 */
const FADE_IN =
  "opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none";

type HeroLayerProps = {
  className: string;
};

/** Full-bleed background layers. The section keeps the matching LQIP behind them. */
export function HeroBackgroundLayers({ className }: HeroLayerProps) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized tiers */}
      <img
        alt=""
        aria-hidden="true"
        className={className}
        data-hero-mid="bg"
        decoding="async"
        draggable={false}
        fetchPriority="high"
        src={withBasePath(HERO_BACKGROUND.tiers[0].src)}
      />
      {/* `src` and opacity are set by the inline hero boot script. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized tiers */}
      <img
        alt=""
        aria-hidden="true"
        className={`${className} ${FADE_IN}`}
        data-hero-high="bg"
        decoding="async"
        draggable={false}
        suppressHydrationWarning
      />
    </>
  );
}

/**
 * Portrait layers for a `[data-hero-portrait]` wrapper. The wrapper owns the
 * box size (aspect ratio) and the pre-load LQIP background; the boot script
 * clears that background once the real portrait has loaded.
 */
export function HeroPortraitLayers({ alt = "", className }: HeroLayerProps & { alt?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized tiers */}
      <img
        alt={alt}
        className={className}
        data-hero-mid="pt"
        decoding="async"
        draggable={false}
        fetchPriority="high"
        src={withBasePath(HERO_PORTRAIT.tiers[0].src)}
      />
      {/* Decorative high-tier copy; alt text stays on the mid layer above. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized tiers */}
      <img
        alt=""
        aria-hidden="true"
        className={`${className} ${FADE_IN}`}
        data-hero-high="pt"
        decoding="async"
        draggable={false}
        suppressHydrationWarning
      />
    </>
  );
}
