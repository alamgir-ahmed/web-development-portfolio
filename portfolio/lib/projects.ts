import type { Project } from "./types.ts";
import { realEstate } from "./projects/real-estate.ts";

/**
 * All case studies, newest first. To add a project: create lib/projects/<name>.ts,
 * put its images in public/projects/<folder>/, register them in lib/assets.ts and
 * add the project to this list. Pages, cards, the sitemap and metadata update automatically.
 */
export const projects: Project[] = [realEstate];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectPath = (p: Project) => `/projects/${p.slug}`;
