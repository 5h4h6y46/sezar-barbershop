"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ui, type UiCopy } from "@/app/content/ui";
import Grainient from "@/components/Grainient";
import { withBasePath } from "@/lib/site-paths";
import { getPageTranslations } from "@/app/content/i18n";
import { localizePage, localizeRelated } from "@/app/content/i18n/localize";
import {
  CONTACT,
  shortTitle,
  type ContentBlock,
  type GalleryImage,
  type RelatedItem,
  type SitePageData,
} from "@/app/content/types";
import {
  EASE_OUT,
  fadeInScale,
  heroContainer,
  heroItem,
  hoverLift,
  hoverLiftSmall,
  staggerItem,
  viewportOnce,
} from "@/lib/animations";
import { MotionLink } from "../motion/MotionLink";
import { Reveal } from "../motion/Reveal";
import { StaggerGroup } from "../motion/Stagger";
import { useLanguage, type Language } from "../providers/LanguageProvider";
import { LocalizedLink as Link } from "../providers/LocalizedLink";
import { useDocumentMetadata } from "../providers/useDocumentMetadata";
import { HomeBackground } from "../sections/HomeBackground/HomeBackground";
import { NeonSign } from "../ui/NeonText/NeonSign";
import { GalleryGrid } from "./GalleryGrid";

const CONTAINER =
  "mx-auto w-[calc(100%_-_2rem)] max-w-[1240px] sm:w-[calc(100%_-_3rem)]";
const PANEL = "border border-white/10 bg-[#0c0b0a]/85";
const PRIMARY_BTN =
  "inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#c8101e] px-5 text-[12.5px] font-bold text-white shadow-[0_14px_34px_-16px_rgba(200,16,30,0.9)] transition-colors hover:bg-[#e01625] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]";
const OUTLINE_BTN =
  "inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/20 bg-white/[0.03] px-5 text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/60 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]";
const CHIP =
  "inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/65";

type RenderBlock = ContentBlock & { id?: string };
type Section = { id: string; title: string; blocks: RenderBlock[] };
type TocEntry = {
  id: string;
  text: string;
  children: { id: string; text: string }[];
};

function buildStructure(blocks: ContentBlock[]) {
  const cleaned = blocks.filter(
    (block) => !(block.type === "heading" && block.level <= 1),
  );
  const intro: RenderBlock[] = [];
  const sections: Section[] = [];
  const toc: TocEntry[] = [];
  let current: Section | null = null;
  let subCount = 0;

  for (const block of cleaned) {
    if (block.type === "heading" && block.level === 2) {
      const id = `section-${sections.length + 1}`;
      current = { id, title: block.text, blocks: [] };
      sections.push(current);
      toc.push({ id, text: block.text, children: [] });
      subCount = 0;
      current.blocks.push({ ...block, id });
    } else if (current) {
      if (block.type === "heading" && block.level === 3) {
        subCount += 1;
        const id = `${current.id}-${subCount}`;
        toc[toc.length - 1].children.push({ id, text: block.text });
        current.blocks.push({ ...block, id });
      } else {
        current.blocks.push(block);
      }
    } else {
      intro.push(block);
    }
  }

  return { intro, sections, toc };
}

function countWords(blocks: ContentBlock[]) {
  return blocks.reduce((total, block) => {
    if (block.type === "heading") return total;
    return (
      total + block.text.trim().split(/\s+/).filter(Boolean).length
    );
  }, 0);
}

function firstParagraph(blocks: RenderBlock[]) {
  const paragraph = blocks.find((block) => block.type === "paragraph");
  return paragraph && paragraph.type === "paragraph" ? paragraph.text : "";
}

function formatDate(date: string, language: Language) {
  try {
    const locale =
      language === "fa" ? "fa-IR" : language === "ar" ? "ar-EG" : "en-US";
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

function displayTel(href: string) {
  const raw = href.replace(/^tel:/, "").replace(/^\+/, "");
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 12 && digits.startsWith("98")) {
    return `+98 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return raw;
}

function groupInfo(group: string, t: UiCopy) {
  switch (group) {
    case "hairstyles":
      return { label: t.groups.hairstyles, href: "/hairstyles" };
    case "magazine":
      return { label: t.groups.magazine, href: "/magazine" };
    case "services":
      return { label: t.groups.services, href: "/#services" };
    case "shop":
      return { label: t.groups.shop, href: "/shop" };
    case "branches":
      return { label: t.groups.branches, href: "/#locations" };
    default:
      return null;
  }
}

/* ---------------------------------- Blocks --------------------------------- */

function BlockFlow({
  blocks,
  lead = false,
}: {
  blocks: RenderBlock[];
  lead?: boolean;
}) {
  const nodes: ReactNode[] = [];
  let list: string[] = [];
  let isLead = lead;
  let key = 0;

  const flushList = () => {
    if (!list.length) return;
    nodes.push(
      <ul className="my-5 space-y-2.5" key={`ul-${key++}`}>
        {list.map((item, index) => (
          <li
            className="relative pe-5 text-[15px] leading-[2] text-white/75 before:absolute before:start-0 before:top-[12px] before:h-[6px] before:w-[6px] before:bg-[#c8101e]"
            key={index}
          >
            {item}
          </li>
        ))}
      </ul>,
    );
    list = [];
  };

  for (const block of blocks) {
    if (block.type === "list-item") {
      list.push(block.text);
      continue;
    }
    flushList();

    if (block.type === "heading") {
      if (block.level === 2) {
        nodes.push(
          <h2
            className="mb-4 mt-2 scroll-mt-[100px] border-s-[3px] border-[#c8101e] ps-4 text-[clamp(20px,2.1vw,27px)] font-extrabold leading-[1.7] text-white first:mt-0"
            id={block.id}
            key={`h-${key++}`}
          >
            {block.text}
          </h2>,
        );
      } else if (block.level === 3) {
        nodes.push(
          <h3
            className="mb-2.5 mt-7 scroll-mt-[100px] text-[clamp(17px,1.6vw,20px)] font-extrabold leading-[1.8] text-[#e4cfa3]"
            id={block.id}
            key={`h-${key++}`}
          >
            {block.text}
          </h3>,
        );
      } else {
        nodes.push(
          <h4
            className="mb-2 mt-6 text-[16px] font-extrabold leading-[1.8] text-[#e4cfa3]"
            key={`h-${key++}`}
          >
            {block.text}
          </h4>,
        );
      }
    } else {
      nodes.push(
        <p
          className={
            isLead
              ? "mb-5 text-[16px] leading-[2.15] text-white/90 sm:text-[17px]"
              : "mb-4 text-[15px] leading-[2.05] text-white/75 sm:text-[15.5px]"
          }
          key={`p-${key++}`}
        >
          {block.text}
        </p>,
      );
      isLead = false;
    }
  }

  flushList();
  return <>{nodes}</>;
}

function Toc({
  toc,
  title,
  activeId,
}: {
  toc: TocEntry[];
  title: string;
  activeId?: string;
}) {
  return (
    <nav aria-label={title}>
      <p className="mb-3 text-[11px] font-bold tracking-[0.14em] text-[#d3b789]">
        {title}
      </p>
      <ol className="space-y-1 border-s border-white/10 ps-4 text-[13px]">
        {toc.map((entry) => {
          const childActive = entry.children.some(
            (child) => child.id === activeId,
          );
          const entryActive = entry.id === activeId || childActive;
          return (
            <li key={entry.id}>
              <a
                aria-current={entryActive ? "location" : undefined}
                className={`block py-1 leading-6 transition-colors ${
                  entryActive
                    ? "font-bold text-white"
                    : "text-white/65 hover:text-white"
                }`}
                href={`#${entry.id}`}
              >
                {entry.text}
              </a>
              {entry.children.length > 0 && (
                <ol className="mt-0.5 space-y-0.5 border-s border-white/10 ps-3 text-[12px]">
                  {entry.children.map((child) => {
                    const active = child.id === activeId;
                    return (
                      <li key={child.id}>
                        <a
                          aria-current={active ? "location" : undefined}
                          className={`block py-0.5 leading-6 transition-colors ${
                            active
                              ? "font-bold text-[#e2c99b]"
                              : "text-white/45 hover:text-white/85"
                          }`}
                          href={`#${child.id}`}
                        >
                          {child.text}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------------------------------- Gallery -------------------------------- */

function GalleryBlock({
  images,
  t,
  language,
  className = "",
  initialCount = 12,
}: {
  images: GalleryImage[];
  t: UiCopy;
  language: Language;
  className?: string;
  initialCount?: number;
}) {
  if (!images.length) return null;

  return (
    <section aria-label={t.page.gallery} className={className}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#c8101e]" />
            <NeonSign language={language} text={t.page.gallery} tone="gold" />
          </div>
          <h2 className="m-0 text-[clamp(22px,2.4vw,32px)] font-extrabold leading-[1.6] text-white">
            {images.length} {t.page.images}
          </h2>
        </div>
        <p className="text-[12px] text-white/45">{t.page.galleryHint}</p>
      </div>
      <GalleryGrid
        images={images}
        initialCount={initialCount}
        key={images[0]?.src ?? "gallery"}
      />
    </section>
  );
}

/* ----------------------------------- Hero ---------------------------------- */

function PageHero({
  page,
  t,
  language,
}: {
  page: SitePageData;
  t: UiCopy;
  language: Language;
}) {
  const cover = page.images[0];
  const group = groupInfo(page.group, t);
  const currentCrumb = shortTitle(page.h1);
  const groupCrumb =
    page.key !== "best-barbershop" &&
    group &&
    group.href !== page.path &&
    group.label !== currentCrumb
      ? group
      : null;
  const words = countWords(page.blocks);
  const minutes = Math.max(2, Math.round(words / 200));
  const showReadingTime =
    words > 260 &&
    !["gallery", "booking", "products", "magazine"].includes(page.kind);
  const description =
    page.kind === "magazine" ? t.page.magazineIntro : page.description;
  const kindLabel = t.page.kind[page.kind];

  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#080808]"
    >
      {cover && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <motion.img
            alt=""
            animate={{ opacity: 0.25, scale: 1 }}
            className="h-full w-full object-cover object-center"
            decoding="async"
            fetchPriority="high"
            initial={{ opacity: 0, scale: 1.05 }}
            src={withBasePath(cover.src)}
            transition={{ duration: 1.1, ease: EASE_OUT }}
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(200,16,30,0.22),transparent_55%),linear-gradient(90deg,rgba(6,6,6,0.96)_0%,rgba(6,6,6,0.86)_55%,rgba(6,6,6,0.6)_100%)]"
      />

      <motion.div
        animate="visible"
        className={`${CONTAINER} pb-12 pt-[132px] sm:pt-[148px] lg:pb-16 lg:pt-[172px]`}
        initial="hidden"
        variants={heroContainer}
      >
        <motion.nav
          aria-label={t.page.breadcrumb}
          className="mb-5 flex flex-wrap items-center gap-2 text-[11.5px] text-white/50"
          variants={heroItem}
        >
          <Link className="transition-colors hover:text-white" href="/">
            {t.nav.home}
          </Link>
          {groupCrumb && (
            <>
              <span aria-hidden="true">/</span>
              {groupCrumb.href ? (
                <Link
                  className="transition-colors hover:text-white"
                  href={groupCrumb.href}
                >
                  {groupCrumb.label}
                </Link>
              ) : (
                <span>{groupCrumb.label}</span>
              )}
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="line-clamp-1 text-[#d3b789]">
            {currentCrumb}
          </span>
        </motion.nav>

        <motion.div
          className="mb-4 flex items-center gap-3"
          variants={heroItem}
        >
          <span
            aria-hidden="true"
            className="h-[2px] w-8 shrink-0 bg-gradient-to-l from-[#ff4b55] to-[#c8101e]"
          />
          <NeonSign language={language} text={kindLabel} tone="gold" />
        </motion.div>

        <motion.h1
          className="m-0 max-w-5xl font-titr-zebr text-[clamp(29px,4.2vw,56px)] leading-[1.5] text-[#f7f3ed] [text-shadow:0_14px_36px_rgba(0,0,0,0.45)]"
          id="page-title"
          variants={heroItem}
        >
          {page.h1}
        </motion.h1>

        {description && (
          <motion.p
            className="mt-5 max-w-3xl text-[14.5px] leading-[2] text-white/70 sm:text-[15.5px]"
            variants={heroItem}
          >
            {description}
          </motion.p>
        )}

        <motion.div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          variants={heroItem}
        >
          {showReadingTime && (
            <span className={CHIP}>
              {minutes} {t.page.minRead}
            </span>
          )}
          {page.images.length > 0 &&
            page.kind !== "booking" &&
            page.kind !== "magazine" && (
            <span className={CHIP}>
              {page.images.length} {t.page.images}
            </span>
          )}
          {page.date && (
            <span className={CHIP}>
              {t.page.updated}: {formatDate(page.date, language)}
            </span>
          )}
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          variants={heroItem}
        >
          {page.kind === "booking" ? (
            <a className={PRIMARY_BTN} href={CONTACT.phoneHref}>
              {t.common.call} · <span dir="ltr">{CONTACT.phoneDisplay}</span>
            </a>
          ) : (
            <Link className={PRIMARY_BTN} href="/booking">
              {t.nav.book}
            </Link>
          )}
          {page.kind !== "booking" && (
            <a className={OUTLINE_BTN} href={CONTACT.phoneHref}>
              {t.common.call}
            </a>
          )}
          <a
            className={OUTLINE_BTN}
            href={CONTACT.whatsapp}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t.common.whatsapp}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------- Bodies --------------------------------- */

function StandardBody({
  page,
  t,
  language,
}: {
  page: SitePageData;
  t: UiCopy;
  language: Language;
}) {
  const { intro, sections, toc } = useMemo(
    () => buildStructure(page.blocks),
    [page.blocks],
  );
  const hasToc = toc.length >= 2;
  const isGallery = page.kind === "gallery";
  const [activeHeading, setActiveHeading] = useState("");
  void language;

  useEffect(() => {
    if (!hasToc) return;
    const ids = toc.flatMap((entry) => [
      entry.id,
      ...entry.children.map((child) => child.id),
    ]);
    let frame = 0;
    const update = () => {
      frame = 0;
      let currentId = "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 160) currentId = id;
        else break;
      }
      setActiveHeading(currentId);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [hasToc, toc]);

  return (
    <div className={`${CONTAINER} py-12 lg:py-16`}>
      {isGallery && page.images.length > 0 && (
        <GalleryBlock
          className="mb-14"
          images={page.images}
          language={language}
          t={t}
        />
      )}

      <div
        className={
          hasToc ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-10" : ""
        }
      >
        <article className="min-w-0">
          {hasToc && (
            <Reveal className="mb-6 lg:hidden">
              <details className={`${PANEL} p-4`}>
                <summary className="cursor-pointer text-[12.5px] font-bold text-[#d3b789]">
                  {t.page.tocToggle}
                </summary>
                <div className="mt-4">
                  <Toc activeId={activeHeading} title={t.page.toc} toc={toc} />
                </div>
              </details>
            </Reveal>
          )}

          <div className={`${PANEL} p-5 sm:p-8 lg:p-10`}>
            {intro.length > 0 && (
              <Reveal amount={0.05}>
                <BlockFlow blocks={intro} lead />
              </Reveal>
            )}

            {sections.map((section) => (
              <Reveal
                amount={0.05}
                as="section"
                className="scroll-mt-[96px] border-t border-white/[0.07] pt-7 [&:not(:first-child)]:mt-8"
                key={section.id}
              >
                <BlockFlow blocks={section.blocks} />
              </Reveal>
            ))}

            {intro.length === 0 && sections.length === 0 && page.description && (
              <p className="m-0 text-[15px] leading-[2] text-white/75">
                {page.description}
              </p>
            )}
          </div>
        </article>

        {hasToc && (
          <aside className="hidden lg:block">
            <Reveal
              className={`${PANEL} sticky top-[96px] max-h-[calc(100vh_-_120px)] overflow-y-auto p-5`}
              delay={0.1}
            >
              <Toc activeId={activeHeading} title={t.page.toc} toc={toc} />
            </Reveal>
          </aside>
        )}
      </div>

      {!isGallery && page.images.length > 0 && (
        <GalleryBlock
          className="mt-14"
          images={page.images}
          language={language}
          t={t}
        />
      )}
    </div>
  );
}

function ProfileBody({
  page,
  t,
  language,
}: {
  page: SitePageData;
  t: UiCopy;
  language: Language;
}) {
  const { allBlocks, leadParas, facts, tail } = useMemo(() => {
    const { intro, sections } = buildStructure(page.blocks);
    const blocks: RenderBlock[] = [
      ...intro,
      ...sections.flatMap((section) => section.blocks),
    ];
    const lead: RenderBlock[] = [];
    const factList: { title: string; text: string }[] = [];
    const rest: RenderBlock[] = [];
    let inFacts = false;
    let index = 0;

    while (index < blocks.length) {
      const block = blocks[index];
      if (block.type === "heading" && block.level >= 4) {
        inFacts = true;
        const next = blocks[index + 1];
        const hasText = next && next.type === "paragraph";
        factList.push({
          title: block.text,
          text: hasText && next.type === "paragraph" ? next.text : "",
        });
        index += hasText ? 2 : 1;
        continue;
      }
      if (inFacts) rest.push(block);
      else lead.push(block);
      index += 1;
    }

    return { allBlocks: blocks, leadParas: lead, facts: factList, tail: rest };
  }, [page.blocks]);

  const portrait = page.images[0];
  const gallery = page.images.slice(1);

  return (
    <div className={`${CONTAINER} py-12 lg:py-16`}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Reveal
          amount={0.08}
          className={`${PANEL} self-start p-5 sm:p-8 lg:p-10`}
        >
          {leadParas.length > 0 ? (
            <BlockFlow blocks={leadParas} lead />
          ) : (
            <BlockFlow blocks={allBlocks} lead />
          )}
        </Reveal>

        {portrait && (
          <Reveal
            amount={0.1}
            className={`${PANEL} self-start overflow-hidden`}
            delay={0.1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={portrait.alt}
              className="aspect-[4/5] w-full object-cover"
              decoding="async"
              src={withBasePath(portrait.src)}
            />
            <div className="flex items-center justify-between gap-3 p-4">
              <span className="text-[13px] font-extrabold text-white">
                {t.page.profileName}
              </span>
              <span className="text-[11px] text-[#d3b789]">Iman Sezar</span>
            </div>
          </Reveal>
        )}
      </div>

      {facts.length > 0 && (
        <section className="mt-12">
          <Reveal className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#c8101e]" />
            <h2 className="m-0 text-[clamp(20px,2.2vw,28px)] font-extrabold text-white">
              {t.page.profileFacts}
            </h2>
          </Reveal>
          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((fact, index) => (
              <motion.article
                className={`${PANEL} p-5`}
                key={fact.title}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                variants={staggerItem}
                whileHover={hoverLiftSmall}
              >
                <span className="mb-3 block text-[12px] font-bold tracking-wider text-[#c8101e]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 mb-2 text-[16px] font-extrabold leading-8 text-[#e4cfa3]">
                  {fact.title}
                </h3>
                <p className="m-0 text-[13.5px] leading-[2] text-white/70">
                  {fact.text}
                </p>
              </motion.article>
            ))}
          </StaggerGroup>
        </section>
      )}

      {tail.length > 0 && (
        <Reveal className={`${PANEL} mt-6 p-5 sm:p-8`}>
          <BlockFlow blocks={tail} />
        </Reveal>
      )}

      {gallery.length > 0 && (
        <GalleryBlock
          className="mt-14"
          images={gallery}
          language={language}
          t={t}
        />
      )}
    </div>
  );
}

function ProductsBody({
  page,
  t,
  language,
}: {
  page: SitePageData;
  t: UiCopy;
  language: Language;
}) {
  const { intro, sections } = useMemo(
    () => buildStructure(page.blocks),
    [page.blocks],
  );
  const products = sections.slice(0, 5).map((section) => ({
    id: section.id,
    title: section.title,
    text: firstParagraph(section.blocks),
  }));
  const restSections = sections.slice(5);
  const restImages = page.images.slice(products.length);
  const telLink = page.links.find((link) => link.href.startsWith("tel:"));
  const telegramLink = page.links.find((link) =>
    /(^https?:\/\/)?(t\.me|telegram)/i.test(link.href),
  );

  return (
    <div className={`${CONTAINER} py-12 lg:py-16`}>
      {intro.length > 0 && (
        <Reveal className={`${PANEL} mb-8 p-5 sm:p-8`}>
          <BlockFlow blocks={intro} lead />
        </Reveal>
      )}

      <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#c8101e]" />
            <NeonSign
              language={language}
              text={t.page.productsTitle}
              tone="gold"
            />
          </div>
          <h2 className="m-0 text-[clamp(22px,2.4vw,32px)] font-extrabold text-white">
            {t.page.kind.products}
          </h2>
        </div>
        {telLink && (
          <a className={PRIMARY_BTN} href={telLink.href}>
            {t.page.buyCall}
          </a>
        )}
      </Reveal>

      <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => {
          const image = page.images[index];
          return (
            <motion.article
              className={`${PANEL} group flex flex-col overflow-hidden transition-colors hover:border-[#c8101e]/60`}
              key={product.id}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              variants={staggerItem}
              whileHover={hoverLift}
            >
              {image && (
                <div className="aspect-[4/3] overflow-hidden bg-[#121110]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={image.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    decoding="async"
                    loading="lazy"
                    src={withBasePath(image.src)}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="m-0 mb-2 text-[18px] font-extrabold leading-8 text-white">
                  {product.title}
                </h3>
                <p className="m-0 mb-5 text-[13.5px] leading-[2] text-white/65">
                  {product.text}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {telLink && (
                    <a
                      className="inline-flex min-h-[40px] items-center justify-center bg-[#c8101e] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#e01625]"
                      href={telLink.href}
                    >
                      {t.page.buyCall}
                    </a>
                  )}
                  {telegramLink && (
                    <a
                      className="inline-flex min-h-[40px] items-center justify-center border border-white/20 px-4 text-[12px] font-bold text-white/85 transition-colors hover:border-white/60 hover:text-white"
                      href={telegramLink.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {t.page.buyTelegram}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </StaggerGroup>

      {restSections.length > 0 && (
        <Reveal className={`${PANEL} mt-10 p-5 sm:p-8 lg:p-10`}>
          {restSections.map((section) => (
            <section
              className="scroll-mt-[96px] border-t border-white/[0.07] pt-7 [&:not(:first-child)]:mt-8"
              key={section.id}
            >
              <BlockFlow blocks={section.blocks} />
            </section>
          ))}
        </Reveal>
      )}

      {restImages.length > 0 && (
        <GalleryBlock
          className="mt-14"
          images={restImages}
          language={language}
          t={t}
          initialCount={6}
        />
      )}
    </div>
  );
}

function BookingBody({ page, t }: { page: SitePageData; t: UiCopy }) {
  const home = t.home;
  const paragraphs = page.blocks
    .filter((block) => block.type === "paragraph")
    .map((block) => (block.type === "paragraph" ? block.text : ""))
    .filter(Boolean);
  const phoneLinks = page.links.filter((link) => link.href.startsWith("tel:"));
  const photos = page.images.slice(1);
  const team = phoneLinks.slice(0, 5).map((link, index) => ({
    name: link.label,
    href: link.href,
    display: displayTel(link.href),
    photo: photos[index],
  }));

  const quickActions = [
    {
      label: t.common.call,
      sub: CONTACT.phoneDisplay,
      href: CONTACT.phoneHref,
      external: false,
    },
    {
      label: t.common.whatsapp,
      sub: "wa.me/989374676943",
      href: CONTACT.whatsapp,
      external: true,
    },
    {
      label: t.common.instagram,
      sub: "@is.sezar",
      href: CONTACT.instagram,
      external: true,
    },
    {
      label: t.common.viewMap,
      sub: "Google Maps",
      href: CONTACT.map,
      external: true,
    },
  ];

  return (
    <div className={`${CONTAINER} py-12 lg:py-16`}>
      {paragraphs.length > 0 && (
        <Reveal className={`${PANEL} p-5 sm:p-8`}>
          {paragraphs.map((paragraph, index) => (
            <p
              className={
                index === 0
                  ? "m-0 mb-4 text-[16.5px] leading-[2.1] text-white/90"
                  : "m-0 mb-3 text-[14.5px] leading-[2.05] text-white/70 last:mb-0"
              }
              key={index}
            >
              {paragraph}
            </p>
          ))}
        </Reveal>
      )}

      <section className="mt-12">
        <Reveal>
          <div className="mb-2 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#c8101e]" />
            <h2 className="m-0 text-[clamp(22px,2.4vw,30px)] font-extrabold text-white">
              {t.page.teamTitle}
            </h2>
          </div>
          <p className="mb-6 max-w-2xl text-[13.5px] leading-[2] text-white/60">
            {t.page.teamText}
          </p>
        </Reveal>
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {team.map((member) => (
            <motion.article
              className={`${PANEL} group flex flex-col overflow-hidden transition-colors hover:border-[#c8101e]/60`}
              key={member.name}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              variants={staggerItem}
              whileHover={hoverLiftSmall}
            >
              {member.photo && (
                <div className="aspect-[4/5] overflow-hidden bg-[#121110]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={member.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    decoding="async"
                    loading="lazy"
                    src={withBasePath(member.photo.src)}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <h3 className="m-0 text-[16px] font-extrabold text-white" dir="ltr">
                  {member.name}
                </h3>
                <p className="mb-4 mt-1 text-[12px] tracking-wide text-white/55" dir="ltr">
                  {member.display}
                </p>
                <a
                  className="mt-auto inline-flex min-h-[40px] items-center justify-center bg-[#c8101e] px-3 text-[12px] font-bold text-white transition-colors hover:bg-[#e01625]"
                  href={member.href}
                >
                  {t.common.call}
                </a>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </section>

      <section className="mt-12">
        <Reveal>
          <h2 className="m-0 mb-5 text-[clamp(20px,2.2vw,28px)] font-extrabold text-white">
            {t.page.quickActions}
          </h2>
        </Reveal>
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <motion.a
              className={`${PANEL} group flex items-center justify-between gap-3 p-5 transition-colors hover:border-[#c8101e]/60`}
              href={action.href}
              key={action.label}
              rel={action.external ? "noopener noreferrer" : undefined}
              target={action.external ? "_blank" : undefined}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              variants={staggerItem}
              whileHover={hoverLiftSmall}
            >
              <span>
                <span className="block text-[14px] font-extrabold text-white">
                  {action.label}
                </span>
                <span className="mt-1 block text-[11.5px] text-white/50" dir="ltr">
                  {action.sub}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-[#d3b789] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </motion.a>
          ))}
        </StaggerGroup>
      </section>

      <section className="mt-12">
        <Reveal>
          <h2 className="m-0 mb-5 text-[clamp(20px,2.2vw,28px)] font-extrabold text-white">
            {t.page.branchesTitle}
          </h2>
        </Reveal>
        <StaggerGroup className="grid gap-4 lg:grid-cols-2">
          <motion.article
            className={`${PANEL} p-6 sm:p-8`}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            variants={staggerItem}
            whileHover={hoverLiftSmall}
          >
            <span className="mb-3 inline-block border border-[#c8101e]/50 bg-[#c8101e]/10 px-2.5 py-1 text-[10.5px] font-bold text-[#f0b5b9]">
              {home.shirazBadge}
            </span>
            <h3 className="m-0 font-titr-zebr text-[26px] leading-[1.6] text-white">
              {home.shirazTitle}
            </h3>
            <p className="mb-1 mt-2 text-[12.5px] text-[#d3b789]">
              {home.shirazAddress}
            </p>
            <p className="mb-1 text-[14px] leading-[2] text-white/65">
              {home.shirazText}
            </p>
            <p className="mb-5 text-[12.5px] text-white/50">{home.shirazHours}</p>
            <div className="flex flex-wrap gap-3">
              <a className={PRIMARY_BTN} href={CONTACT.phoneHref}>
                {t.common.call} · <span dir="ltr">{CONTACT.phoneDisplay}</span>
              </a>
              <a
                className={OUTLINE_BTN}
                href={CONTACT.map}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t.common.viewMap}
              </a>
            </div>
          </motion.article>

          <motion.article
            className={`${PANEL} p-6 sm:p-8`}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            variants={staggerItem}
            whileHover={hoverLiftSmall}
          >
            <span className="mb-3 inline-block border border-white/20 bg-white/[0.05] px-2.5 py-1 text-[10.5px] font-bold text-white/75">
              {home.kishBadge}
            </span>
            <h3 className="m-0 font-titr-zebr text-[26px] leading-[1.6] text-white">
              {home.kishTitle}
            </h3>
            <p className="mb-1 mt-2 text-[12.5px] text-[#d3b789]">
              {home.kishAddress}
            </p>
            <p className="mb-1 text-[14px] leading-[2] text-white/65">
              {home.kishText}
            </p>
            <p className="mb-5 text-[12.5px] text-white/50">{home.kishHours}</p>
            <div className="flex flex-wrap gap-3">
              <Link className={OUTLINE_BTN} href="/kish">
                {home.kishDetails}
              </Link>
              <a
                className={OUTLINE_BTN}
                href={CONTACT.kishWhatsapp}
                rel="noopener noreferrer"
                target="_blank"
              >
                {home.kishWhatsapp}
              </a>
            </div>
          </motion.article>
        </StaggerGroup>
      </section>
    </div>
  );
}

function MagazineBody({
  articles,
  t,
  language,
}: {
  articles: RelatedItem[];
  t: UiCopy;
  language: Language;
}) {
  const [featured, ...rest] = articles;
  const isEnglish = language === "en";
  const arrow = isEnglish ? "→" : "←";
  const arrowHover = isEnglish
    ? "group-hover:translate-x-1"
    : "group-hover:-translate-x-1";

  return (
    <div className={`${CONTAINER} py-12 lg:py-16`}>
      {featured && (
        <MotionLink
          className={`${PANEL} group grid overflow-hidden transition-colors hover:border-[#c8101e]/60 lg:grid-cols-2`}
          href={featured.path}
          initial="hidden"
          transition={{ duration: 0.22, ease: EASE_OUT }}
          variants={fadeInScale}
          viewport={viewportOnce}
          whileHover={hoverLiftSmall}
          whileInView="visible"
        >
          {featured.image && (
            <div className="aspect-[16/10] overflow-hidden bg-[#121110] lg:aspect-auto lg:min-h-[340px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={featured.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                decoding="async"
                src={withBasePath(featured.image)}
              />
            </div>
          )}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <span className="mb-3 inline-flex w-fit items-center gap-2 border border-[#c8101e]/45 bg-[#c8101e]/10 px-3 py-1 text-[10.5px] font-bold text-[#f0b5b9]">
              {t.page.latest}
            </span>
            <h2 className="m-0 text-[clamp(20px,2.3vw,30px)] font-extrabold leading-[1.8] text-white">
              {featured.title}
            </h2>
            <p className="mb-5 mt-3 text-[13.5px] leading-[2] text-white/60">
              {featured.description}
            </p>
            <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#e2c99b]">
              {t.common.readMore}
              <span
                aria-hidden="true"
                className={`transition-transform ${arrowHover}`}
              >
                {arrow}
              </span>
            </span>
          </div>
        </MotionLink>
      )}

      <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((article) => (
          <MotionLink
            className={`${PANEL} group flex flex-col overflow-hidden transition-colors hover:border-[#c8101e]/60`}
            href={article.path}
            key={article.key}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            variants={staggerItem}
            whileHover={hoverLift}
          >
            {article.image && (
              <div className="aspect-[16/10] overflow-hidden bg-[#121110]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  decoding="async"
                  loading="lazy"
                  src={withBasePath(article.image)}
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-2 text-[10.5px] font-bold tracking-wider text-[#d3b789]">
                {t.groups.magazine}
              </p>
              <h3 className="m-0 text-[16px] font-extrabold leading-[1.9] text-white">
                {article.title}
              </h3>
              <p className="mb-4 mt-2 text-[12.5px] leading-[1.95] text-white/55">
                {article.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 text-[12px] font-bold text-[#e2c99b]">
                {t.common.readMore}
                <span
                  aria-hidden="true"
                  className={`transition-transform ${arrowHover}`}
                >
                  {arrow}
                </span>
              </span>
            </div>
          </MotionLink>
        ))}
      </StaggerGroup>
    </div>
  );
}

/* --------------------------------- Related --------------------------------- */

function RelatedCard({
  item,
  t,
  language,
}: {
  item: RelatedItem;
  t: UiCopy;
  language: Language;
}) {
  const isEnglish = language === "en";
  return (
    <MotionLink
      className={`${PANEL} group flex h-full flex-col overflow-hidden transition-colors hover:border-[#c8101e]/60`}
      href={item.path}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      variants={staggerItem}
      whileHover={hoverLift}
    >
      {item.image && (
        <div className="aspect-[16/10] overflow-hidden bg-[#121110]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={item.title}
            className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
            decoding="async"
            loading="lazy"
            src={withBasePath(item.image)}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="m-0 text-[14.5px] font-extrabold leading-[1.9] text-white line-clamp-2">
          {item.title}
        </h3>
        <p className="mb-3 mt-2 text-[12px] leading-[1.9] text-white/50 line-clamp-2">
          {item.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 text-[11.5px] font-bold text-[#e2c99b]">
          {t.common.readMore}
          <span
            aria-hidden="true"
            className={`transition-transform ${
              isEnglish ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"
            }`}
          >
            {isEnglish ? "→" : "←"}
          </span>
        </span>
      </div>
    </MotionLink>
  );
}

function CtaBand({ t, language }: { t: UiCopy; language: Language }) {
  return (
    <section className={`${CONTAINER} pb-16 pt-4 lg:pb-20`}>
      <Reveal className="relative overflow-hidden border border-[#c8101e]/35 bg-[radial-gradient(ellipse_at_top_right,rgba(200,16,30,0.32),transparent_60%),linear-gradient(135deg,#160b0a,#0b0a09)] p-7 sm:p-10 lg:p-14">
        {/* Ambient grainy gradient (React Bits Grainient): purely decorative. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
        >
          <Grainient
            clickSwirl={false}
            colors={["#150a09", "#3b0a0e", "#c8101e", "#ff4b55", "#e2c99b"]}
            grainAmount={0.06}
            grainAnimated={false}
            interactive={false}
            scale={1.15}
            speed={0.3}
            type="radial"
          />
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,10,9,0.8)_0%,rgba(11,10,9,0.4)_55%,rgba(11,10,9,0.62)_100%)]"
        />
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-[#c8101e]/15 blur-3xl"
          />
          <div className="mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#c8101e]" />
            <NeonSign
              language={language}
              text={t.page.ctaEyebrow}
              tone="red"
            />
          </div>
          <h2 className="m-0 max-w-2xl font-titr-zebr text-[clamp(26px,3.2vw,42px)] leading-[1.55] text-[#f7f3ed]">
            {t.page.ctaTitle}
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-[14px] leading-[2] text-white/65">
            {t.page.ctaText}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className={PRIMARY_BTN} href="/booking">
              {t.nav.book}
            </Link>
            <a className={OUTLINE_BTN} href={CONTACT.phoneHref}>
              {t.common.call}
            </a>
            <a
              className={OUTLINE_BTN}
              href={CONTACT.whatsapp}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t.common.whatsapp}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------- Progress -------------------------------- */

function ReadingProgress({ isEnglish }: { isEnglish: boolean }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        max > 0
          ? Math.min(100, Math.max(0, (window.scrollY / max) * 100))
          : 0,
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[72px] z-40 h-[3px] bg-white/5"
    >
      <motion.div
        animate={{ scaleX: progress / 100 }}
        className="h-full w-full bg-gradient-to-l from-[#ff4b55] to-[#c8101e]"
        initial={false}
        style={{ transformOrigin: isEnglish ? "left" : "right" }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
    </div>
  );
}

/* --------------------------------- Renderer -------------------------------- */

export function PageRenderer({
  page,
  related,
  articles,
}: {
  page: SitePageData;
  related: RelatedItem[];
  articles?: RelatedItem[];
}) {
  const { language } = useLanguage();
  const t = ui[language];
  const localizedPage = useMemo(
    () => localizePage(page, getPageTranslations(page.key), language),
    [page, language],
  );
  const localizedRelated = useMemo(
    () => related.map((item) => localizeRelated(item, language)),
    [related, language],
  );
  const localizedArticles = useMemo(
    () => (articles ?? []).map((item) => localizeRelated(item, language)),
    [articles, language],
  );

  const documentTitle =
    language === "fa" && page.key !== "hair-transplant-ar"
      ? page.seoTitle
      : `${localizedPage.h1} | ${t.common.brand}`;

  useDocumentMetadata({
    title: documentTitle,
    description: localizedPage.description,
    siteName: t.seo.siteName,
    locale: t.seo.ogLocale,
    imageAlt: localizedPage.images[0]?.alt || localizedPage.h1,
  });

  const isArticle = localizedPage.kind === "article";
  const isMagazineArticle =
    isArticle && localizedPage.group === "magazine";
  const articleIndex = isMagazineArticle
    ? localizedArticles.findIndex((item) => item.key === localizedPage.key)
    : -1;
  const previousArticle =
    articleIndex > 0 ? localizedArticles[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < localizedArticles.length - 1
      ? localizedArticles[articleIndex + 1]
      : null;
  const isEnglish = language === "en";

  let body: ReactNode;
  switch (localizedPage.kind) {
    case "magazine":
      body = (
        <MagazineBody
          articles={localizedArticles}
          language={language}
          t={t}
        />
      );
      break;
    case "booking":
      body = <BookingBody page={localizedPage} t={t} />;
      break;
    case "products":
      body = <ProductsBody language={language} page={localizedPage} t={t} />;
      break;
    case "profile":
      body = <ProfileBody language={language} page={localizedPage} t={t} />;
      break;
    default:
      body = <StandardBody language={language} page={localizedPage} t={t} />;
  }

  return (
    <main
      className="site-bg-4 min-h-screen bg-[#080808] text-white outline-none"
      dir={language === "en" ? "ltr" : "rtl"}
      id="main-content"
      lang={language}
      tabIndex={-1}
    >
      {isArticle && <ReadingProgress isEnglish={isEnglish} />}
      <PageHero language={language} page={localizedPage} t={t} />
      <div className="relative">
        <HomeBackground />
        <div className="relative z-10">
          {body}

          {isMagazineArticle && (previousArticle || nextArticle) && (
            <nav
              aria-label={`${t.page.prevArticle} / ${t.page.nextArticle}`}
              className={`${CONTAINER} mt-10 border-t border-white/10 pt-8`}
            >
              <Reveal className="grid gap-3 sm:grid-cols-2">
                {previousArticle ? (
                  <Link
                    className={`${PANEL} group flex flex-col gap-2 p-5 transition-colors hover:border-[#c8101e]/60`}
                    href={previousArticle.path}
                  >
                    <span className="flex items-center gap-2 text-[11px] font-bold text-[#d3b789]">
                      <span aria-hidden="true">
                        {isEnglish ? "←" : "→"}
                      </span>
                      {t.page.prevArticle}
                    </span>
                    <span className="text-[14.5px] font-extrabold leading-[1.9] text-white transition-colors group-hover:text-[#e2c99b]">
                      {previousArticle.title}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
                {nextArticle ? (
                  <Link
                    className={`${PANEL} group flex flex-col gap-2 p-5 text-end transition-colors hover:border-[#c8101e]/60`}
                    href={nextArticle.path}
                  >
                    <span className="flex items-center justify-end gap-2 text-[11px] font-bold text-[#d3b789]">
                      {t.page.nextArticle}
                      <span aria-hidden="true">
                        {isEnglish ? "→" : "←"}
                      </span>
                    </span>
                    <span className="text-[14.5px] font-extrabold leading-[1.9] text-white transition-colors group-hover:text-[#e2c99b]">
                      {nextArticle.title}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
              </Reveal>
            </nav>
          )}

          {localizedRelated.length > 0 && (
            <section aria-label={t.page.related} className={`${CONTAINER} mt-2`}>
              <Reveal className="mb-6 flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#c8101e]" />
                <h2 className="m-0 text-[clamp(20px,2.2vw,28px)] font-extrabold text-white">
                  {t.page.related}
                </h2>
              </Reveal>
              <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {localizedRelated.map((item) => (
                  <RelatedCard
                    item={item}
                    key={item.key}
                    language={language}
                    t={t}
                  />
                ))}
              </StaggerGroup>
            </section>
          )}

          {localizedPage.kind !== "booking" && (
            <CtaBand language={language} t={t} />
          )}
          {localizedPage.kind === "booking" && <div className="h-16" />}
        </div>
      </div>
    </main>
  );
}
