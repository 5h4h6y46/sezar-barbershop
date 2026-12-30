import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-hair-prosthesis");

export default function MagazineHairProsthesisPage() {
  return <PageEntry pageKey="magazine-hair-prosthesis" />;
}
