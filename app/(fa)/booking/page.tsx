import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("booking");

export default function BookingPage() {
  return <PageEntry pageKey="booking" />;
}
