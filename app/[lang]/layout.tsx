import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { RootDocument, rootMetadata } from "@/app/components/layout/RootDocument";
import { isLocalizedLanguage, LOCALIZED_LANGUAGES } from "@/lib/locale";

// Only the statically generated language trees exist (`/en/...`, `/ar/...`).
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALIZED_LANGUAGES.map((lang) => ({ lang }));
}

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { lang } = await params;
  return isLocalizedLanguage(lang) ? rootMetadata(lang) : {};
}

export default async function LocalizedRootLayout({
  children,
  params,
}: LayoutProps) {
  const { lang } = await params;
  if (!isLocalizedLanguage(lang)) notFound();

  return <RootDocument language={lang}>{children}</RootDocument>;
}
