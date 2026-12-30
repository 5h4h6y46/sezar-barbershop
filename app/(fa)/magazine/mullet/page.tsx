import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-mullet");

export default function MagazineMulletPage() {
  return <PageEntry pageKey="magazine-mullet" />;
}
