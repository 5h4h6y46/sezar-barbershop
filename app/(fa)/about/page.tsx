import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  return <PageEntry pageKey="about" />;
}
