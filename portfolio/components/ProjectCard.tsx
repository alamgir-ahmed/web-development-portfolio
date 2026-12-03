import Link from "next/link";
import { Img } from "./Img";
import { ArrowRight } from "./icons";
import { projectPath } from "@/lib/projects";
import { isPerformance, isProduct, type Project } from "@/lib/types";

/** The card used in the project gallery. Every project uses the same layout. */
export function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="card group relative overflow-hidden transition-colors hover:border-line-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <div className="relative border-b border-line bg-panel-2 p-4 sm:p-6 lg:border-b-0 lg:border-r">
          {isProduct(project) ? (
            // An original product: the desktop screen with a phone screen beside it, no BEFORE/AFTER labels.
            <div className="relative pr-[17%]">
              <Img shot={project.cover.main} sizes="(min-width: 1024px) 520px, calc(83vw - 4rem)" />
              <div className="absolute -bottom-3 right-0 w-[20%] rotate-[3deg] overflow-hidden rounded-xl border border-line-strong shadow-2xl">
                <Img shot={project.cover.mobile} sizes="(min-width: 1024px) 120px, 20vw" className="shot rounded-none border-0" />
              </div>
            </div>
          ) : isPerformance(project) ? (
            // Benchmarked redesign: the new site, with the real reference site as a small inset.
            <div className="relative">
              <Img shot={project.cover.after} sizes="(min-width: 1024px) 620px, calc(100vw - 5rem)" />
              <div className="absolute -bottom-3 -left-2 w-[38%] rotate-[-3deg] shadow-2xl sm:-left-3">
                <Img shot={project.cover.reference} sizes="(min-width: 1024px) 240px, 35vw" />
                <span className="absolute -top-3 left-2 rounded-full bg-black px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-before">REFERENCE</span>
              </div>
              <span className="absolute right-2 top-2 rounded-full bg-black/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-after">REDESIGN</span>
            </div>
          ) : (
          <div className="relative">
            <Img shot={project.cover.after} sizes="(min-width: 1024px) 620px, calc(100vw - 5rem)" />
            <div className="absolute -bottom-3 -left-2 w-[38%] rotate-[-3deg] shadow-2xl sm:-left-3">
              <Img shot={project.cover.before} sizes="(min-width: 1024px) 240px, 35vw" />
              <span className="absolute -top-3 left-2 rounded-full bg-black px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-before">BEFORE</span>
            </div>
            <span className="absolute right-2 top-2 rounded-full bg-black/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-after">AFTER</span>
          </div>
          )}
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">{project.number}</span> · {project.sector}
          </p>
          <H className="mt-3 text-2xl font-semibold md:text-3xl">
            <Link href={projectPath(project)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {project.title}
            </Link>
          </H>
          <p className="mt-3 text-muted">{project.summary}</p>
          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-4 sm:grid-cols-3 sm:gap-3">
            {project.highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-xl font-semibold">{h.value}</dd>
                <dd aria-hidden className="mt-1 text-xs leading-snug text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 font-medium text-accent">
            Read the case study <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </p>
          <p className="mt-4 text-xs text-muted">{project.kind} · {isProduct(project) ? "Self-initiated, original product concept" : isPerformance(project) ? "Self-initiated, fictional brand benchmarked against a real site" : "Self-initiated, fictional business"}</p>
        </div>
      </div>
    </article>
  );
}
