import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/site-paths";
import { SITE_URL } from "./content/types";

// Required for metadata routes when `output: "export"` is enabled.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: withBasePath("/"),
        disallow: [withBasePath("/test"), withBasePath("/api/")],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).origin,
  };
}
