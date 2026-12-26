import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-buzz-cut");

export default function MagazineBuzzCutPage() {
  return <PageEntry pageKey="magazine-buzz-cut" />;
}
