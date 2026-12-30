"use client";

import { motion } from "motion/react";
import { useMemo } from "react";
import Grainient from "@/components/Grainient";
import { ui } from "@/app/content/ui";
import {
  localizeGalleryImages,
  localizeRelated,
} from "@/app/content/i18n/localize";
import {
  CONTACT,
  type GalleryImage,
  type RelatedItem,
} from "@/app/content/types";
import {
  EASE_OUT,
  fadeInScale,
  hoverLift,
  hoverLiftSmall,
  staggerItem,
  viewportOnce,
} from "@/lib/animations";
import { withBasePath } from "@/lib/site-paths";
import { MotionLink } from "../../motion/MotionLink";
import { Reveal } from "../../motion/Reveal";
import { StaggerGroup } from "../../motion/Stagger";
import { useLanguage } from "../../providers/LanguageProvider";
import { LocalizedLink as Link } from "../../providers/LocalizedLink";
import { useDocumentMetadata } from "../../providers/useDocumentMetadata";
import {
  NeonSign,
  type NeonSignTone,
} from "../../ui/NeonText/NeonSign";

const CONTAINER =
  "mx-auto w-[calc(100%_-_2rem)] max-w-[1240px] sm:w-[calc(100%_-_3rem)]";
const PANEL = "border border-white/10 bg-[#0c0b0a]/85";
const PRIMARY_BTN =
  "inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#c8101e] px-5 text-[12.5px] font-bold text-white shadow-[0_14px_34px_-16px_rgba(200,16,30,0.9)] transition-colors hover:bg-[#e01625] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]";
const OUTLINE_BTN =
  "inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/20 bg-white/[0.03] px-5 text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/60 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc08c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]";

/**
 * Section eyebrow: a live neon sign beside the red accent bar. Every home
 * section label shares the gold look; the booking call-out swaps to red to
 * match its brand-red panel.
 */
function Eyebrow({
  children,
  tone = "gold",
}: {
  children: string;
  tone?: NeonSignTone;
}) {
  const { language } = useLanguage();

  return (
    <div className="mb-2 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-[2px] w-8 shrink-0 bg-gradient-to-l from-[#ff4b55] to-[#c8101e]"
      />
      <NeonSign language={language} text={children} tone={tone} />
    </div>
  );
}

/** Renders `**text**` segments as emphasized words inside a paragraph. */
function RichText({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong className="font-extrabold text-white/90" key={index}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function HomeSections({
  galleryImages,
  articles,
}: {
  galleryImages: GalleryImage[];
  articles: RelatedItem[];
}) {
  const { language } = useLanguage();
  const t = ui[language];
  const home = t.home;
  const isEnglish = language === "en";
  const arrow = isEnglish ? "→" : "←";
  const arrowHover = isEnglish
    ? "group-hover:translate-x-1"
    : "group-hover:-translate-x-1";
  const featured = useMemo(
    () =>
      articles
        .slice(0, 3)
        .map((article) => localizeRelated(article, language)),
    [articles, language],
  );
  const preview = useMemo(
    () =>
      localizeGalleryImages(galleryImages, "hairstyles", language).slice(0, 8),
    [galleryImages, language],
  );

  useDocumentMetadata({
    title: home.pageTitle,
    description: home.pageDescription,
    siteName: t.seo.siteName,
    locale: t.seo.ogLocale,
    imageAlt: t.seo.homeImageAlt,
  });

  return (
    <>
      {/* ------------------------------- Services ------------------------------ */}
      <section
        aria-labelledby="home-services-title"
        className="relative scroll-mt-[80px] border-t border-white/10 py-16 lg:py-24"
        id="services"
      >
        <div className={CONTAINER}>
          <Reveal className="mb-10 max-w-3xl">
            <Eyebrow>{home.servicesEyebrow}</Eyebrow>
            <h2
              className="m-0 font-titr-zebr text-[clamp(27px,3.6vw,46px)] leading-[1.55] text-[#f7f3ed]"
              id="home-services-title"
            >
              {home.servicesTitle}
            </h2>
            <p className="mb-0 mt-3 text-[14px] leading-[2] text-white/60 sm:text-[15px]">
              {home.servicesText}
            </p>
          </Reveal>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.services.map((service, index) => (
              <MotionLink
                className={`${PANEL} group relative flex flex-col overflow-hidden p-6 transition-colors hover:border-[#c8101e]/60`}
                href={service.href}
                key={service.href}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                variants={staggerItem}
                whileHover={hoverLift}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-5 left-3 font-titr-stencil text-[84px] leading-none text-white/[0.035] transition-colors group-hover:text-[#c8101e]/15"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mb-4 flex h-10 w-10 items-center justify-center border border-[#c8101e]/45 bg-[#c8101e]/10 text-[13px] font-extrabold text-[#f0b5b9]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 text-[18px] font-extrabold leading-[1.8] text-white">
                  {service.title}
                </h3>
                <p className="mb-5 mt-2 text-[13px] leading-[2] text-white/60">
                  {service.text}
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
              </MotionLink>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------- Gallery ------------------------------- */}
      <section
        aria-labelledby="home-gallery-title"
        className="relative scroll-mt-[80px] border-t border-white/10 py-16 lg:py-24"
        id="gallery"
      >
        <div className={CONTAINER}>
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <Eyebrow>{home.galleryEyebrow}</Eyebrow>
              <h2
                className="m-0 font-titr-zebr text-[clamp(27px,3.6vw,46px)] leading-[1.55] text-[#f7f3ed]"
                id="home-gallery-title"
              >
                {home.galleryTitle}
              </h2>
              <p className="mb-0 mt-3 text-[14px] leading-[2] text-white/60 sm:text-[15px]">
                {home.galleryText}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className={PRIMARY_BTN} href="/hairstyles">
                {home.galleryAll}
              </Link>
              <Link className={OUTLINE_BTN} href="/hairstyle-journal">
                {home.galleryJournal}
              </Link>
            </div>
          </Reveal>

          {preview.length > 0 && (
            <StaggerGroup
              amount={0.1}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {preview.map((image, index) => (
                <MotionLink
                  aria-label={`${image.alt}`}
                  className="group relative block aspect-[4/5] overflow-hidden border border-white/10 bg-[#121110]"
                  href="/hairstyles"
                  key={`${image.src}-${index}`}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  variants={staggerItem}
                  whileHover={hoverLiftSmall}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={image.alt}
                    className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.05] group-hover:opacity-100"
                    decoding="async"
                    loading="lazy"
                    src={withBasePath(image.src)}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </MotionLink>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>

      {/* ------------------------------- Magazine ------------------------------ */}
      {featured.length > 0 && (
        <section
          aria-labelledby="home-magazine-title"
          className="relative border-t border-white/10 py-16 lg:py-24"
        >
          <div className={CONTAINER}>
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <Eyebrow>{home.magazineEyebrow}</Eyebrow>
                <h2
                  className="m-0 font-titr-zebr text-[clamp(27px,3.6vw,46px)] leading-[1.55] text-[#f7f3ed]"
                  id="home-magazine-title"
                >
                  {home.magazineTitle}
                </h2>
                <p className="mb-0 mt-3 text-[14px] leading-[2] text-white/60 sm:text-[15px]">
                  {home.magazineText}
                </p>
              </div>
              <Link className={OUTLINE_BTN} href="/magazine">
                {home.magazineAll}
              </Link>
            </Reveal>

            <StaggerGroup className="grid gap-4 md:grid-cols-3">
              {featured.map((article) => (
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
        </section>
      )}

      {/* ------------------------------- Locations ----------------------------- */}
      <section
        aria-labelledby="home-locations-title"
        className="relative scroll-mt-[80px] border-t border-white/10 py-16 lg:py-24"
        id="locations"
      >
        <div className={CONTAINER}>
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>{home.locationsEyebrow}</Eyebrow>
            <h2
              className="m-0 font-titr-zebr text-[clamp(27px,3.6vw,46px)] leading-[1.55] text-[#f7f3ed]"
              id="home-locations-title"
            >
              {home.locationsTitle}
            </h2>
            <p className="mb-0 mt-3 text-[14px] leading-[2] text-white/60 sm:text-[15px]">
              {home.locationsText}
            </p>
          </Reveal>

          <StaggerGroup className="grid gap-4 lg:grid-cols-2">
            <motion.article
              className={`${PANEL} relative overflow-hidden p-6 sm:p-8`}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              variants={staggerItem}
              whileHover={hoverLiftSmall}
            >
              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#c8101e]/15 blur-2xl"
              />
              <span className="mb-3 inline-block border border-[#c8101e]/50 bg-[#c8101e]/10 px-2.5 py-1 text-[10.5px] font-bold text-[#f0b5b9]">
                {home.shirazBadge}
              </span>
              <h3 className="m-0 font-titr-zebr text-[28px] leading-[1.6] text-white">
                {home.shirazTitle}
              </h3>
              <p className="mb-2 mt-2 text-[12.5px] text-[#d3b789]">
                {home.shirazAddress}
              </p>
              <p className="mb-2 text-[14px] leading-[2] text-white/65">
                {home.shirazText}
              </p>
              <p className="mb-5 text-[12.5px] text-white/50">{home.shirazHours}</p>
              <ul className="mb-6 flex list-none flex-wrap gap-2 p-0">
                {home.shirazFeatures.map((feature) => (
                  <li
                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/65"
                    key={feature}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a className={PRIMARY_BTN} href={CONTACT.phoneHref}>
                  {home.shirazBook} ·{" "}
                  <span dir="ltr">{CONTACT.phoneDisplay}</span>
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
              className={`${PANEL} relative overflow-hidden p-6 sm:p-8`}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              variants={staggerItem}
              whileHover={hoverLiftSmall}
            >
              <span
                aria-hidden="true"
                className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#d3b789]/10 blur-2xl"
              />
              <span className="mb-3 inline-block border border-white/20 bg-white/[0.05] px-2.5 py-1 text-[10.5px] font-bold text-white/75">
                {home.kishBadge}
              </span>
              <h3 className="m-0 font-titr-zebr text-[28px] leading-[1.6] text-white">
                {home.kishTitle}
              </h3>
              <p className="mb-2 mt-2 text-[12.5px] text-[#d3b789]">
                {home.kishAddress}
              </p>
              <p className="mb-2 text-[14px] leading-[2] text-white/65">
                {home.kishText}
              </p>
              <p className="mb-5 text-[12.5px] text-white/50">{home.kishHours}</p>
              <ul className="mb-6 flex list-none flex-wrap gap-2 p-0">
                {home.kishFeatures.map((feature) => (
                  <li
                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/65"
                    key={feature}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link className={PRIMARY_BTN} href="/kish">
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
        </div>
      </section>

      {/* -------------------------------- Agency ------------------------------- */}
      <section
        aria-labelledby="home-agency-title"
        className="relative scroll-mt-[80px] border-t border-white/10 py-16 lg:py-24"
        id="agency"
      >
        <div className={CONTAINER}>
          <motion.div
            className="relative overflow-hidden border border-white/10 bg-[linear-gradient(135deg,rgba(200,16,30,0.16),rgba(12,11,10,0.92)_45%)] p-7 sm:p-10 lg:p-12"
            initial="hidden"
            variants={fadeInScale}
            viewport={viewportOnce}
            whileInView="visible"
          >
            <span
              aria-hidden="true"
              className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#c8101e]/15 blur-3xl"
            />
            <div className="relative max-w-4xl">
              <Eyebrow>{home.agencyEyebrow}</Eyebrow>
              <h2
                className="m-0 font-titr-zebr text-[clamp(26px,3.2vw,42px)] leading-[1.55] text-[#f7f3ed]"
                id="home-agency-title"
              >
                {home.agencyTitle}
              </h2>
              {home.agencyParagraphs.slice(0, 2).map((paragraph, index) => (
                <p
                  className="mb-0 mt-4 text-[14px] leading-[2.1] text-white/70 sm:text-[15px]"
                  key={index}
                >
                  <RichText text={paragraph} />
                </p>
              ))}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
                <a
                  className={PRIMARY_BTN}
                  href={CONTACT.whatsapp}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span dir="ltr">{home.agencyWhatsappNumber}</span>{" "}
                  <span>({home.agencyWhatsappLabel})</span>
                </a>
                <p className="m-0 text-[13.5px] leading-[2] text-white/65">
                  {home.agencyParagraphs[2]}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------- Booking ------------------------------ */}
      <section
        aria-labelledby="home-booking-title"
        className="relative scroll-mt-[80px] border-t border-white/10 py-16 lg:py-20"
        id="booking"
      >
        <div className={CONTAINER}>
          <motion.div
            className="relative overflow-hidden border border-[#c8101e]/35 bg-[radial-gradient(ellipse_at_top_right,rgba(200,16,30,0.32),transparent_60%),linear-gradient(135deg,#160b0a,#0b0a09)] p-7 sm:p-10 lg:p-14"
            initial="hidden"
            variants={fadeInScale}
            viewport={viewportOnce}
            whileInView="visible"
          >
            {/* Ambient grainy gradient (React Bits Grainient): purely decorative. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35"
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
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,10,9,0.82)_0%,rgba(11,10,9,0.42)_55%,rgba(11,10,9,0.6)_100%)]"
            />
            <span
              aria-hidden="true"
              className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-[#c8101e]/15 blur-3xl"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
              <StaggerGroup amount={0.2}>
                <motion.div variants={staggerItem}>
                  <Eyebrow tone="red">{home.bookingEyebrow}</Eyebrow>
                </motion.div>
                <motion.h2
                  className="m-0 max-w-2xl font-titr-zebr text-[clamp(28px,3.6vw,46px)] leading-[1.5] text-[#f7f3ed]"
                  id="home-booking-title"
                  variants={staggerItem}
                >
                  {home.bookingTitle}
                </motion.h2>
                <motion.p
                  className="mb-0 mt-4 max-w-xl text-[14px] leading-[2] text-white/65"
                  variants={staggerItem}
                >
                  {home.bookingText}
                </motion.p>
                <motion.div
                  className="mt-7 flex flex-wrap gap-3"
                  variants={staggerItem}
                >
                  <Link className={PRIMARY_BTN} href="/booking">
                    {home.bookingCta}
                  </Link>
                  <a className={OUTLINE_BTN} href={CONTACT.phoneHref}>
                    {home.bookingCall}
                  </a>
                  <a
                    className={OUTLINE_BTN}
                    href={CONTACT.whatsapp}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {t.common.whatsapp}
                  </a>
                </motion.div>
              </StaggerGroup>
              <StaggerGroup
                amount={0.2}
                as="ul"
                className="m-0 grid list-none gap-3 p-0"
              >
                {home.trust.map((item, index) => (
                  <motion.li
                    className="flex items-center gap-4 border border-white/10 bg-black/25 px-4 py-3.5"
                    key={item}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    variants={staggerItem}
                    whileHover={hoverLiftSmall}
                  >
                    <span
                      className={`shrink-0 text-[16px] font-extrabold text-[#e01625] ${
                        isEnglish ? "font-anton" : "font-titr-stencil"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] font-bold text-white/80">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </StaggerGroup>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
