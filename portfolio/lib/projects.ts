import type { Project } from "./types.ts";
import { kitaloop } from "./projects/kitaloop.ts";
import { morrowForms } from "./projects/morrow-forms.ts";
import { realEstate } from "./projects/real-estate.ts";
import { slotwise } from "./projects/slotwise.ts";

/**
 * All projects, newest first. To add a project:
 *   1. Create lib/projects/<name>.ts (a RedesignProject, a ProductProject with format: "product", or a PerformanceProject with format: "performance"), put its images in public/projects/<folder>/
 *      and register them in lib/assets.ts.
 *   2. Add the project to this list.
 *   3. Set `published: true` to show it, and `featured: 1–3` to also show it in Home's Selected work.
 * The Work page, Home, case-study pages and the sitemap all read from the helpers below.
 */
export const projects: Project[] = [slotwise, kitaloop, morrowForms, realEstate];

/** Home shows at most this many featured projects. */
export const MAX_FEATURED = 3;

export function selectPublished(list: Project[]): Project[] {
  return list.filter((p) => p.published);
}

export function selectFeatured(list: Project[]): Project[] {
  return selectPublished(list)
    .filter((p) => typeof p.featured === "number")
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
    .slice(0, MAX_FEATURED);
}

export function selectCategories(list: Project[]): string[] {
  return [...new Set(selectPublished(list).map((p) => p.category))];
}

export const publishedProjects = selectPublished(projects);
export const featuredProjects = selectFeatured(projects);
export const categories = selectCategories(projects);

/** Only published projects can be opened. */
export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}

export const projectPath = (p: Project) => `/projects/${p.slug}`;
