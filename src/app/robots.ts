import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/**
 * Exposes a simple `robots.txt` allowing crawlers and pointing to the generated sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
