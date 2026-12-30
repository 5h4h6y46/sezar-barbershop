import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("hair-transplant-ar");

export default function HairTransplantInIranPage() {
  return <PageEntry pageKey="hair-transplant-ar" />;
}
