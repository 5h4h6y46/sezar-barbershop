import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-fashion-hair");

export default function MagazineFashionHairPage() {
  return <PageEntry pageKey="magazine-fashion-hair" />;
}
