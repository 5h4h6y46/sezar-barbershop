import type { Metadata } from "next";
import { FontTestContent } from "@/app/components/pages/FontTestContent";

export const metadata: Metadata = {
  title: { absolute: "Font Test | Sezar" },
  description: "Preview of every font available in the project.",
  // Internal dev/preview page: robots.txt on a GitHub Pages project site is
  // not read (crawlers only fetch it from the origin root), so the meta tag
  // is what actually keeps this page out of search results.
  robots: {
    index: false,
    follow: false,
  },
};

export default function FontTestPage() {
  return <FontTestContent />;
}
