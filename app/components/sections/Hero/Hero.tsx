import { withBasePath } from "@/lib/site-paths";
import { HeroDesktop } from "./Hero-desktop";
import { HeroMobile } from "./Hero-mobile";
import { HERO_BACKGROUND, HERO_PORTRAIT } from "./hero-image-data";

/**
 * Upgrade tiers for the hero boot script (smallest first; the mid tier is
 * already rendered in the SSR HTML as `data-hero-mid`).
 */
const upgradeData = {
  bg: {
    width: HERO_BACKGROUND.width,
    height: HERO_BACKGROUND.height,
    tiers: HERO_BACKGROUND.tiers
      .slice(1)
      .map((tier) => ({ w: tier.width, src: withBasePath(tier.src) })),
  },
  pt: {
    tiers: HERO_PORTRAIT.tiers
      .slice(1)
      .map((tier) => ({ w: tier.width, src: withBasePath(tier.src) })),
  },
};

/**
 * Inline boot script for progressive hero imagery.
 *
 * It runs while the HTML is parsed, so the crisp-tier upgrade starts as soon
 * as the mid-tier <img> elements have loaded - without waiting for React
 * hydration, which can take many seconds on weak connections. The script:
 *
 *   - waits for every `data-hero-mid` image (load, error or already complete),
 *   - bails out on data-saver, 2G, or `prefers-reduced-data: reduce`,
 *   - otherwise picks the smallest upgrade tier that covers the current
 *     viewport + device pixel ratio, preloads and decodes it off-screen,
 *   - then sets `src` and fades in every matching `data-hero-high` layer.
 *
 * Everything is guarded so a missing API or element simply leaves the
 * already-painted mid-tier image in place.
 */
function buildHeroUpgradeScript(): string {
  const config = JSON.stringify(upgradeData);

  return `(function () {
  var D = ${config};
  var loaded = {};
  var started = false;

  function shouldSkip() {
    try {
      if (window.matchMedia && matchMedia("(prefers-reduced-data: reduce)").matches) return true;
    } catch (e) {}
    var c = navigator.connection;
    if (!c) return false;
    return !!(c.saveData || c.effectiveType === "slow-2g" || c.effectiveType === "2g");
  }

  function fitted(tiers, needed) {
    for (var i = 0; i < tiers.length; i++) if (tiers[i].w >= needed) return tiers[i];
    return tiers.length ? tiers[tiers.length - 1] : null;
  }

  function show(kind, tier) {
    if (!tier) return;
    var imgs = document.querySelectorAll('img[data-hero-high="' + kind + '"]');
    if (!imgs.length) return;
    var pre = new Image();
    var revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      for (var i = 0; i < imgs.length; i++) {
        imgs[i].src = tier.src;
        imgs[i].style.opacity = "1";
      }
    }
    pre.onload = function () {
      if (typeof pre.decode === "function") pre.decode().then(reveal, reveal);
      else reveal();
    };
    pre.src = tier.src;
  }

  function upgrade() {
    if (shouldSkip()) return;
    var vw = window.innerWidth || 0;
    var vh = window.innerHeight || 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    // Background (object-fit: cover): pick the smallest tier that still covers
    // the viewport at the device pixel ratio.
    if (vw && vh && D.bg.tiers.length) {
      var scale = Math.max(vw / D.bg.width, vh / D.bg.height);
      show("bg", fitted(D.bg.tiers, D.bg.width * scale * dpr));
    }

    // Portrait: measure the visible wrapper (the other hero variant is hidden).
    if (D.pt.tiers.length) {
      var hosts = document.querySelectorAll("[data-hero-portrait]");
      var w = 0;
      for (var i = 0; i < hosts.length; i++) {
        if (hosts[i].getClientRects().length) {
          w = hosts[i].getBoundingClientRect().width;
          break;
        }
      }
      show("pt", fitted(D.pt.tiers, w > 0 ? w * dpr : 1e9));
    }
  }

  function schedule() {
    if (started || !(loaded.bg && loaded.pt)) return;
    started = true;
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(upgrade, { timeout: 600 });
    } else {
      window.setTimeout(upgrade, 120);
    }
  }

  // The portrait wrapper carries a blurred inline LQIP as its CSS background
  // for the very first paint. Once the real portrait has loaded and decoded,
  // clear that background so no blurred halo stays around the cut-out photo.
  function dropPortraitLqip(img) {
    if (!img || img.dataset.heroMid !== "pt" || !img.naturalWidth) return;
    function clear() {
      var hosts = document.querySelectorAll("[data-hero-portrait]");
      for (var i = 0; i < hosts.length; i++) hosts[i].style.backgroundImage = "none";
    }
    if (typeof img.decode === "function") img.decode().then(clear, clear);
    else clear();
  }

  function mark(target) {
    if (!target || !target.dataset) return;
    var kind = target.dataset.heroMid;
    if (!kind) return;
    dropPortraitLqip(target);
    if (!loaded[kind]) {
      loaded[kind] = true;
      schedule();
    }
  }

  document.addEventListener("load", function (e) { mark(e.target); }, true);
  document.addEventListener("error", function (e) { mark(e.target); }, true);

  function check() {
    var imgs = document.images;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.dataset && img.dataset.heroMid && img.complete) {
        dropPortraitLqip(img);
        loaded[img.dataset.heroMid] = true;
      }
    }
    schedule();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check);
  } else {
    check();
  }
})();`;
}

const heroUpgradeScript = buildHeroUpgradeScript();

export function Hero() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: heroUpgradeScript }} />
      <HeroDesktop />
      <HeroMobile />
    </>
  );
}
