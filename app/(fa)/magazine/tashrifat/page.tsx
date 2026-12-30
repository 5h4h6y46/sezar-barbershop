import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-tashrifat");

export default function MagazineTashrifatPage() {
  return <PageEntry pageKey="magazine-tashrifat" />;
}
