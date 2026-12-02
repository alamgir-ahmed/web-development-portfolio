import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** /robots.txt — allow crawling of the public site, but not the API or personal pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/saved"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
