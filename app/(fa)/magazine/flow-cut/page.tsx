import type { Metadata } from "next";
import { PageEntry, pageMetadata } from "@/app/components/pages/PageEntry";

export const metadata: Metadata = pageMetadata("magazine-flow-cut");

export default function MagazineFlowCutPage() {
  return <PageEntry pageKey="magazine-flow-cut" />;
}
