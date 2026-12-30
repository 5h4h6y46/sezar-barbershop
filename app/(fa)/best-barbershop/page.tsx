import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("best-barbershop");

export default function BestBarbershopPage() {
  return <PageEntry pageKey="best-barbershop" />;
}
