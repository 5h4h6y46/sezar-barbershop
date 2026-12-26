import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("kish");

export default function KishPage() {
  return <PageEntry pageKey="kish" />;
}
