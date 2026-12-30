import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hair-color");

export default function HairColorPage() {
  return <PageEntry pageKey="hair-color" />;
}
