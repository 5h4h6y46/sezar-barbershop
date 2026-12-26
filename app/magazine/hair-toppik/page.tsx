import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-hair-toppik");

export default function MagazineHairToppikPage() {
  return <PageEntry pageKey="magazine-hair-toppik" />;
}
