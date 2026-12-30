import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hair-transplant");

export default function HairTransplantPage() {
  return <PageEntry pageKey="hair-transplant" />;
}
