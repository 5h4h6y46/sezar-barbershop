import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument, rootMetadata } from "@/app/components/layout/RootDocument";

// Farsi (default language) root layout: URLs without a language prefix.
export const metadata: Metadata = rootMetadata("fa");

export default function FarsiRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RootDocument language="fa">{children}</RootDocument>;
}
