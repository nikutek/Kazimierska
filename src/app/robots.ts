import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /admin is not listed: crawlers must be able to read its noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
