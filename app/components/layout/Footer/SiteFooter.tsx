"use client";

import Image from "next/image";
import { ui } from "@/app/content/ui";
import { CONTACT } from "@/app/content/types";
import { withBasePath } from "@/lib/site-paths";
import { Reveal } from "../../motion/Reveal";
import { StaggerGroup, StaggerItem } from "../../motion/Stagger";
import { useLanguage } from "../../providers/LanguageProvider";
import { LocalizedLink as Link } from "../../providers/LocalizedLink";

const headingClass =
  "mb-4 flex items-center gap-2.5 text-[12.5px] font-extrabold text-white";

const linkClass =
  "inline-block py-[3px] text-[12.5px] leading-7 text-white/60 transition-colors hover:text-[#e2c99b]";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className={headingClass}>
      <span aria-hidden="true" className="h-[2px] w-5 shrink-0 bg-[#c8101e]" />
      {children}
    </h2>
  );
}

export function SiteFooter() {
  const { language } = useLanguage();
  const t = ui[language];
  const f = t.footer;
  const isEnglish = language === "en";

  return (
    <footer className="relative border-t border-white/10 bg-[#060606] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#c8101e]/70 to-transparent" />
      <div className="mx-auto w-[calc(100%_-_2rem)] max-w-[1240px] py-12 pb-24 desktop-mode:pb-12 sm:w-[calc(100%_-_3rem)] lg:py-16">
        <StaggerGroup
          amount={0.1}
          className="grid gap-10 lg:grid-cols-[1.15fr_1fr_1fr_0.85fr_1.1fr]"
        >
          <StaggerItem>
            <div>
              <Link
                aria-label={t.common.brand}
              className="inline-flex items-center transition-transform duration-300 hover:scale-[1.03]"
              href="/"
            >
              <Image
                alt={t.common.brand}
                className="h-[58px] w-auto brightness-110"
                height={256}
                src={withBasePath("/sezar-barbershop-logo.webp")}
                width={303}
              />
            </Link>
            <p
              className={`mt-4 max-w-[270px] text-[12.5px] leading-[2] text-white/55 ${
                isEnglish ? "text-left" : ""
              }`}
            >
              {f.about}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                className="inline-flex min-h-[38px] items-center border border-white/15 px-3 text-[11.5px] font-bold text-white/80 transition-colors hover:border-[#c8101e] hover:bg-[#c8101e] hover:text-white"
                href={CONTACT.phoneHref}
                dir="ltr"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                className="inline-flex min-h-[38px] items-center border border-white/15 px-3 text-[11.5px] font-bold text-white/80 transition-colors hover:border-white/50 hover:text-white"
                href={CONTACT.instagram}
                rel="noopener noreferrer"
                target="_blank"
              >
                  {t.common.instagram}
                </a>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <nav aria-label={f.services.title}>
              <ColumnHeading>{f.services.title}</ColumnHeading>
              <ul className="m-0 list-none space-y-0.5 p-0">
                {f.services.links.map((link) => (
                  <li key={link.href}>
                    <Link className={linkClass} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          <StaggerItem>
            <nav aria-label={f.magazine.title}>
              <ColumnHeading>{f.magazine.title}</ColumnHeading>
              <ul className="m-0 list-none space-y-0.5 p-0">
                {f.magazine.links.map((link) => (
                  <li key={link.href}>
                    <Link className={linkClass} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          <StaggerItem>
            <nav aria-label={f.pages.title}>
              <ColumnHeading>{f.pages.title}</ColumnHeading>
              <ul className="m-0 list-none space-y-0.5 p-0">
                {f.pages.links.map((link) => (
                  <li key={link.href}>
                    <Link className={linkClass} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          <StaggerItem>
            <div>
              <ColumnHeading>{f.contact.title}</ColumnHeading>
            <ul className="m-0 list-none space-y-2.5 p-0 text-[12.5px] text-white/60">
              <li>
                <a
                  className="transition-colors hover:text-[#e2c99b]"
                  href={CONTACT.phoneHref}
                  dir="ltr"
                >
                  {f.contact.phone}
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-[#e2c99b]"
                  href={CONTACT.kishTel}
                  dir="ltr"
                >
                  {f.contact.kish}
                </a>
              </li>
              <li className="flex flex-wrap gap-2 pt-1">
                <a
                  className="inline-flex min-h-[36px] items-center border border-white/15 px-3 text-[11.5px] font-bold text-white/80 transition-colors hover:border-[#c8101e] hover:bg-[#c8101e] hover:text-white"
                  href={CONTACT.whatsapp}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {f.contact.whatsapp}
                </a>
                <a
                  className="inline-flex min-h-[36px] items-center border border-white/15 px-3 text-[11.5px] font-bold text-white/80 transition-colors hover:border-white/50 hover:text-white"
                  href={CONTACT.telegram}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {f.contact.telegram}
                </a>
              </li>
            </ul>
            <Link
              className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#c8101e] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#e01625]"
              href="/booking"
            >
              {f.contact.booking}
              <span aria-hidden="true">↗</span>
            </Link>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11.5px] text-white/40 sm:flex-row">
          <p className="m-0">{f.rights}</p>
          <div className="flex items-center gap-4">
            <Link className="transition-colors hover:text-white/75" href="/magazine">
              {t.groups.magazine}
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <Link className="transition-colors hover:text-white/75" href="/about">
              {t.page.kind.profile}
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <Link className="transition-colors hover:text-white/75" href="/booking">
              {t.nav.bookShort}
            </Link>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
