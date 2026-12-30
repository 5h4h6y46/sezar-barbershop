import type { Metadata } from "next";
import { HomeContent } from "@/app/components/pages/HomeContent";
import { pageMetadataForKey } from "@/app/content/seo";

export const metadata: Metadata = pageMetadataForKey("home", "fa");

export default function Home() {
  return <HomeContent />;
}
