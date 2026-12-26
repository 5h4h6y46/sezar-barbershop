import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine");

export default function MagazinePage() {
  return <PageEntry pageKey="magazine" />;
}
