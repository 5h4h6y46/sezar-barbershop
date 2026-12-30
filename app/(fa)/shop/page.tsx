import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("shop");

export default function ShopPage() {
  return <PageEntry pageKey="shop" />;
}
