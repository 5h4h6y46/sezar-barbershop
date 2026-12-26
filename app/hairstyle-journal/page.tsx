import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hairstyle-journal");

export default function HairstyleJournalPage() {
  return <PageEntry pageKey="hairstyle-journal" />;
}
