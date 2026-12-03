"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Img } from "./Img";
import { ArrowRight } from "./icons";
import { coverShot, type Project } from "@/lib/types";

type Props = { projects: Project[]; categories: string[] };

/**
 * The /work gallery. The category filter only appears when the published projects
 * span two or more categories; with one category every project is simply listed.
 * The chosen category is kept in the URL (?category=…) so a filtered view can be shared.
 */
export function WorkGallery({ projects, categories }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const showFilter = categories.length >= 2;
  const requested = params.get("category");
  const active = showFilter && requested && categories.includes(requested) ? requested : null;
  const shown = active ? projects.filter((p) => p.category === active) : projects;

  const choose = (c: string | null) => {
    router.replace(c ? `${pathname}?category=${encodeURIComponent(c)}` : pathname, { scroll: false });
  };

  return (
    <div>
      {showFilter && (
        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              onClick={() => choose(c)}
              aria-pressed={active === c}
              className="rounded-full border border-line-strong px-4 py-2 text-sm text-muted transition-colors hover:text-fg aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
            >
              {c ?? "All"}
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">{`${shown.length} ${shown.length === 1 ? "project" : "projects"} shown`}</p>

      <WorkGrid projects={shown} />
    </div>
  );
}

/** The project grid on its own (no filter). Also used as the static fallback while the URL is read. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className={projects.length > 1 ? "grid gap-8 md:grid-cols-2" : "grid"}>
      {projects.map((p, i) => (
        <li key={p.slug}>
          {/* The first card is in the first screen on most devices, so its image is not lazy-loaded. */}
          <WorkCard project={p} wide={projects.length === 1} priority={i === 0} />
        </li>
      ))}
    </ul>
  );
}

/** `wide` lays a lone card out horizontally on larger screens, so one project does not leave half the page empty. */
function WorkCard({ project: p, wide = false, priority = false }: { project: Project; wide?: boolean; priority?: boolean }) {
  return (
    <article className={`card group relative flex h-full flex-col overflow-hidden ${wide ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""} transition-colors hover:border-line-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent`}>
      <div className={`border-b border-line bg-panel-2 p-4 sm:p-5 ${wide ? "lg:border-b-0 lg:border-r lg:p-8" : ""}`}>
        <div className="overflow-hidden rounded-lg">
          <Img
            shot={coverShot(p)}
            sizes={wide ? "(min-width: 1216px) 600px, (min-width: 1024px) 55vw, calc(100vw - 4.5rem)" : "(min-width: 1216px) 548px, (min-width: 768px) calc(50vw - 4rem), calc(100vw - 4.5rem)"}
            className="shot transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            priority={priority}
          />
        </div>
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{p.number}</span> · {p.category}
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {p.title}
          </Link>
        </h2>
        <p className="mt-2 text-muted">{p.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</li>
          ))}
        </ul>
        <p className="mt-auto inline-flex items-center gap-2 pt-6 font-medium text-accent">
          Read the case study <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </p>
      </div>
    </article>
  );
}
