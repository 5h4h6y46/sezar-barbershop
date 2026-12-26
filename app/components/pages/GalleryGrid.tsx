"use client";

import { useCallback, useEffect, useState } from "react";
import { ui } from "@/app/content/ui";
import type { GalleryImage } from "@/app/content/types";
import { useLanguage } from "../providers/LanguageProvider";

type GalleryGridProps = {
  images: GalleryImage[];
  initialCount?: number;
  step?: number;
};

export function GalleryGrid({
  images,
  initialCount = 12,
  step = 12,
}: GalleryGridProps) {
  const { language } = useLanguage();
  const t = ui[language].page;
  const [visible, setVisible] = useState(initialCount);
  const [active, setActive] = useState<number | null>(null);
  const count = images.length;
  const shown = Math.min(visible, count);

  const close = useCallback(() => setActive(null), []);
  const showPrev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + count) % count)),
    [count],
  );
  const showNext = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % count)),
    [count],
  );

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") showPrev();
      else if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, close, showPrev, showNext]);

  if (!count) return null;

  const current = active !== null ? images[active] : null;

  return (
    <>
      <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
        {images.slice(0, shown).map((image, index) => (
          <figure className="mb-3 break-inside-avoid" key={`${image.src}-${index}`}>
            <button
              aria-label={`${t.viewImage}: ${image.alt}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden border border-white/10 bg-[#121110] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8101e]"
              onClick={() => setActive(index)}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={image.alt}
                className="block h-auto w-full transition duration-500 group-hover:scale-[1.04]"
                decoding="async"
                loading={index < 4 ? "eager" : "lazy"}
                src={image.src}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/0 to-black/0 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="line-clamp-2 text-[11.5px] leading-5 text-white/90">
                  {image.alt}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center border border-white/20 bg-black/50 text-[14px] leading-none text-white/85 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
              >
                +
              </span>
            </button>
          </figure>
        ))}
      </div>

      {shown < count && (
        <div className="mt-6 flex justify-center">
          <button
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-white/[0.04] px-6 text-[12.5px] font-bold text-white transition-colors hover:border-[#c8101e] hover:bg-[#c8101e]"
            onClick={() => setVisible((value) => value + step)}
            type="button"
          >
            {t.showMore}
            <span className="text-white/55">({count - shown})</span>
          </button>
        </div>
      )}

      {current && (
        <div
          aria-label={t.gallery}
          aria-modal="true"
          className="fixed inset-0 z-[200] flex flex-col bg-black/95 backdrop-blur-sm"
          onClick={close}
          role="dialog"
        >
          <div className="flex items-center justify-between px-4 py-3 text-white/80 sm:px-6">
            <span className="text-[12px] font-bold tracking-wider" dir="ltr">
              {(active ?? 0) + 1} / {count}
            </span>
            <button
              aria-label={t.close}
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-lg transition-colors hover:border-white/60 hover:text-white"
              onClick={close}
              type="button"
            >
              ✕
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-16"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label={t.prev}
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-2xl leading-none text-white transition-colors hover:border-white/60 hover:bg-black/80 sm:left-5"
              onClick={showPrev}
              type="button"
            >
              ‹
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={current.alt}
              className="max-h-full max-w-full select-none object-contain"
              src={current.src}
            />
            <button
              aria-label={t.next}
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-2xl leading-none text-white transition-colors hover:border-white/60 hover:bg-black/80 sm:right-5"
              onClick={showNext}
              type="button"
            >
              ›
            </button>
          </div>

          <p className="mx-auto max-w-4xl px-6 pb-5 text-center text-[12.5px] leading-6 text-white/70">
            {current.alt}
          </p>
        </div>
      )}
    </>
  );
}
