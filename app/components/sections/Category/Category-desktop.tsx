"use client";

import { ui } from "@/app/content/ui";
import { EASE_OUT, hoverLiftSmall, staggerItem } from "@/lib/animations";
import { withBasePath } from "@/lib/site-paths";
import { MotionLink } from "../../motion/MotionLink";
import { StaggerGroup } from "../../motion/Stagger";
import { useLanguage } from "../../providers/LanguageProvider";

const tiles = {
  fa: [
    { src: "/assets/categories/hair-color-and-style.webp", href: "/hair-color", label: "رنگ و استایل مو" },
    { src: "/assets/categories/fade-and-cut.webp", href: "/hairstyles", label: "فید و کات" },
    { src: "/assets/categories/texture-and-dreadlocks.webp", href: "/hairstyle-journal", label: "بافت و درد" },
    { src: "/assets/categories/styling-products.webp", href: "/shop", label: "محصولات حالت‌دهنده" },
  ],
  en: [
    { src: "/assets/categories/hair-color-and-style.webp", href: "/hair-color", label: "Hair color & style" },
    { src: "/assets/categories/fade-and-cut.webp", href: "/hairstyles", label: "Fades & cuts" },
    { src: "/assets/categories/texture-and-dreadlocks.webp", href: "/hairstyle-journal", label: "Texture & dreadlocks" },
    { src: "/assets/categories/styling-products.webp", href: "/shop", label: "Styling products" },
  ],
  ar: [
    { src: "/assets/categories/hair-color-and-style.webp", href: "/hair-color", label: "صبغة وأناقة الشعر" },
    { src: "/assets/categories/fade-and-cut.webp", href: "/hairstyles", label: "قصات وتحديد" },
    { src: "/assets/categories/texture-and-dreadlocks.webp", href: "/hairstyle-journal", label: "تجعيد وضفائر" },
    { src: "/assets/categories/styling-products.webp", href: "/shop", label: "منتجات التصفيف" },
  ],
} as const;

export function CategoryDesktop() {
  const { language } = useLanguage();
  const t = ui[language];

  return (
    <section
      aria-label={t.home.servicesEyebrow}
      className="mx-auto w-[calc(100%_-_2rem)] max-w-[1240px] border-t border-white/10 py-8 sm:w-[calc(100%_-_3rem)] lg:py-10"
    >
      <StaggerGroup
        amount={0.1}
        className="grid grid-cols-1 gap-3 [direction:ltr] sm:grid-cols-2 lg:grid-cols-4"
      >
        {tiles[language].map((tile) => (
          <MotionLink
            aria-label={tile.label}
            className="group relative block overflow-hidden border border-white/10 bg-[#0c0b0a] transition-colors hover:border-[#c8101e]/70"
            href={tile.href}
            key={tile.src}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            variants={staggerItem}
            whileHover={hoverLiftSmall}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={tile.label}
              className="block aspect-[500/233] h-auto w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              decoding="async"
              loading="lazy"
              src={withBasePath(tile.src)}
            />
            {language !== "fa" && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-3 pb-2.5 pt-10 text-[12px] font-extrabold text-white">
                {tile.label}
              </span>
            )}
          </MotionLink>
        ))}
      </StaggerGroup>
    </section>
  );
}
