"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { ui } from "@/app/content/ui";
import type { GalleryImage } from "@/app/content/types";
import { EASE_OUT, staggerItem } from "@/lib/animations";
import { withBasePath } from "@/lib/site-paths";
import { StaggerGroup } from "../motion/Stagger";
import { useLanguage } from "../providers/LanguageProvider";

type GalleryGridProps = {
  images: GalleryImage[];
  initialCount?: number;
  step?: number;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function GalleryGrid({
  images,
  initialCount = 12,
  step = 12,
}: GalleryGridProps) {
  const { language } = useLanguage();
  const t = ui[language].page;
  const [visible, setVisible] = useState(initialCount);
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);
  const count = images.length;
  const shown = Math.min(visible, count);

  const close = useCallback(() => {
    setActive(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);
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
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((element) => element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus({ preventScroll: true }),
      0,
    );

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, close, showPrev, showNext]);

  // Warm the browser cache for the neighbouring slides so arrow/swipe
  // navigation feels instant.
  useEffect(() => {
    if (active === null || count < 2) return;
    for (const offset of [-1, 1]) {
      const neighbor = images[(active + offset + count) % count];
      if (!neighbor) continue;
      const preload = new Image();
      preload.decoding = "async";
      preload.src = withBasePath(neighbor.src);
    }
  }, [active, count, images]);

  if (!count) return null;

  const current = active !== null ? images[active] : null;

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    suppressClickRef.current = true;
    if (dx < 0) showNext();
    else showPrev();
  };

  return (
    <>
      <StaggerGroup
        amount={0.02}
        className="columns-2 gap-3 sm:columns-3 lg:columns-4"
      >
        {images.slice(0, shown).map((image, index) => (
          <motion.figure
            className="mb-3 break-inside-avoid"
            key={`${image.src}-${index}`}
            variants={staggerItem}
          >
            <button
              aria-label={`${t.viewImage}: ${image.alt}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden border border-white/10 bg-[#121110] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8101e]"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActive(index);
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={image.alt}
                className="block h-auto w-full transition duration-500 group-hover:scale-[1.04]"
                decoding="async"
                loading={index < 4 ? "eager" : "lazy"}
                src={withBasePath(image.src)}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/0 to-black/0 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <span className="line-clamp-2 text-[11.5px] leading-5 text-white/90">
                  {image.alt}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center border border-white/20 bg-black/50 text-[14px] leading-none text-white/85 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                +
              </span>
            </button>
          </motion.figure>
        ))}
      </StaggerGroup>

      {shown < count && (
        <div className="mt-6 flex justify-center">
          <button
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-white/[0.04] px-6 text-[12.5px] font-bold text-white transition-colors hover:border-[#c8101e] hover:bg-[#c8101e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c]"
            onClick={() => setVisible((value) => value + step)}
            type="button"
          >
            {t.showMore}
            <span className="text-white/55">({count - shown})</span>
          </button>
        </div>
      )}

      <AnimatePresence>
        {current && (
        <motion.div
          aria-label={t.gallery}
          aria-modal="true"
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[200] flex touch-pan-y select-none flex-col overscroll-contain bg-black/95 backdrop-blur-sm"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          key="gallery-lightbox"
          onClick={() => {
            if (suppressClickRef.current) {
              suppressClickRef.current = false;
              return;
            }
            close();
          }}
          onTouchEnd={handleTouchEnd}
          onTouchStart={handleTouchStart}
          ref={dialogRef}
          role="dialog"
          transition={{ duration: 0.22, ease: EASE_OUT }}
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-white/80 sm:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <span
              aria-hidden="true"
              className="text-[12px] font-bold tracking-wider"
              dir="ltr"
            >
              {(active ?? 0) + 1} / {count}
            </span>
            <button
              aria-label={t.close}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-lg transition-colors hover:border-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c]"
              onClick={close}
              ref={closeButtonRef}
              type="button"
            >
              ✕
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-16">
            <button
              aria-label={t.prev}
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-2xl leading-none text-white transition-colors hover:border-white/60 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] sm:left-5"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              type="button"
            >
              ‹
            </button>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.img
                alt={current.alt}
                animate={{ opacity: 1, scale: 1 }}
                className="max-h-full max-w-full select-none object-contain"
                draggable={false}
                exit={{ opacity: 0, scale: 0.97 }}
                initial={{ opacity: 0, scale: 0.96 }}
                key={current.src}
                onClick={(event) => event.stopPropagation()}
                src={withBasePath(current.src)}
                transition={{ duration: 0.24, ease: EASE_OUT }}
              />
            </AnimatePresence>
            <button
              aria-label={t.next}
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-2xl leading-none text-white transition-colors hover:border-white/60 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] sm:right-5"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              type="button"
            >
              ›
            </button>
          </div>

          <p
            aria-live="polite"
            className="mx-auto max-w-4xl px-6 pb-5 text-center text-[12.5px] leading-6 text-white/70"
            onClick={(event) => event.stopPropagation()}
          >
            {current.alt}
          </p>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
