import type { MetadataRoute } from "next";
import { publishedProjects, projectPath } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work", "/about", "/contact", ...publishedProjects.map(projectPath)];
  return pages.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
