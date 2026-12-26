import type { Metadata } from "next";
import { FontTestContent } from "@/app/components/pages/FontTestContent";

export const metadata: Metadata = {
  title: "Font Test | Sezar",
  description: "Preview of every font available in the project.",
};

export default function FontTestPage() {
  return <FontTestContent />;
}
