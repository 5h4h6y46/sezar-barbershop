import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hairstyles");

export default function HairstylesPage() {
  return <PageEntry pageKey="hairstyles" />;
}
