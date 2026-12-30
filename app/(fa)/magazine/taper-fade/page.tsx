import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-taper-fade");

export default function MagazineTaperFadePage() {
  return <PageEntry pageKey="magazine-taper-fade" />;
}
