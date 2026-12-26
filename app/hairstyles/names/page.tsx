import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hairstyle-names");

export default function HairstyleNamesPage() {
  return <PageEntry pageKey="hairstyle-names" />;
}
