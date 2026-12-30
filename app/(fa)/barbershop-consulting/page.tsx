import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("barbershop-consulting");

export default function BarbershopConsultingPage() {
  return <PageEntry pageKey="barbershop-consulting" />;
}
