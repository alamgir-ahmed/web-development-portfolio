import type { MetadataRoute } from "next";
import { destinations } from "@/lib/destinations";
import { listings } from "@/lib/listings";
import { siteUrl } from "@/lib/site";

/** /sitemap.xml — every public page (the personal "Saved" page is left out). */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/properties", "/destinations", "/guide", "/about", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const destinationPages = destinations.map((d) => ({ url: `${siteUrl}/destinations/${d.slug}`, priority: 0.7 }));
  const propertyPages = listings.map((l) => ({ url: `${siteUrl}/properties/${l.slug}`, lastModified: l.listedOn, priority: 0.6 }));
  return [...staticPages, ...destinationPages, ...propertyPages];
}
