import Link from "next/link";
import type { Metadata } from "next";
import { preload } from "react-dom";
import { Img } from "@/components/Img";
import { ArrowRight, ArrowUpRight, Github } from "@/components/icons";
import { capabilities, hero, intro, stack } from "@/lib/home";
import { variants } from "@/lib/image";
import { skills } from "@/lib/profile";
import { featuredProjects, projectPath, publishedProjects } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";
import { coverShot, isPerformance, isProduct, liveUrl, type Project, type Shot } from "@/lib/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const portrait: Shot = {
  asset: "about/portrait",
  alt: "Portrait of Alamgir Ahmed",
};
const PORTRAIT_SIZES = "(min-width: 1216px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 320px, 256px";

/** Small heading block shared by the sections below. */
function SectionHead({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold md:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

/** A screenshot inside a simple browser frame. */
function BrowserFrame({ shot, sizes, url }: { shot: Shot; sizes: string; url: string }) {
  return (
    <div className="rounded-xl border border-line-strong bg-panel-2 p-2 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)] transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none">
      <div className="mb-2 flex items-center gap-1.5 px-1" aria-hidden>
        <span className="size-2 rounded-full bg-before/70" />
        <span className="size-2 rounded-full bg-field/70" />
        <span className="size-2 rounded-full bg-after/70" />
        <span className="ml-2 truncate rounded-md bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-muted">{url}</span>
      </div>
      <Img shot={shot} sizes={sizes} className="shot border-0" />
    </div>
  );
}

/** The first card is wide; the last one is too when it would otherwise sit alone in its row. */
const isWide = (i: number, total: number) => i === 0 || (i === total - 1 && total % 2 === 0);

function hostOf(url: string) {
  try { return new URL(url).host; } catch { return url; }
}

function FeaturedProject({ project, wide }: { project: Project; wide: boolean }) {
  const live = liveUrl(project);
  const sizes = wide ? "(min-width: 1216px) 640px, (min-width: 1024px) 55vw, calc(100vw - 4rem)" : "(min-width: 1216px) 540px, (min-width: 1024px) 45vw, calc(100vw - 4rem)";
  const note = isProduct(project) ? "Original product concept" : isPerformance(project) ? "Fictional brand, benchmarked against a real site" : "Fictional business";
  return (
    <article className={`group card relative flex h-full flex-col overflow-hidden transition-colors hover:border-line-strong ${wide ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""}`}>
      <div className={`relative overflow-hidden border-b border-line bg-gradient-to-br from-panel-2 to-ink p-5 sm:p-7 ${wide ? "lg:border-b-0 lg:border-r" : ""}`}>
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
        <div className={`relative ${isProduct(project) ? "pr-[16%]" : ""}`}>
          <BrowserFrame shot={coverShot(project)} sizes={sizes} url={hostOf(live)} />
          {isProduct(project) && (
            <div className="absolute -bottom-2 right-0 w-[22%] rotate-[3deg] overflow-hidden rounded-xl border border-line-strong shadow-2xl">
              <Img shot={project.cover.mobile} sizes="(min-width: 1024px) 120px, 20vw" className="shot rounded-none border-0" />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{project.number}</span> · {project.category}
        </p>
        <h3 className="mt-3 text-2xl font-semibold md:text-3xl">
          <Link href={projectPath(project)} className="hover:text-accent focus-visible:outline-none focus-visible:underline">{project.title}</Link>
        </h3>
        <p className="mt-3 text-muted">{project.summary}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4">
          {project.highlights.slice(0, 2).map((h) => (
            <div key={h.label}>
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-xl font-semibold">{h.value}</dd>
              <dd aria-hidden className="mt-1 text-xs leading-snug text-muted">{h.label}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.slice(0, 6).map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
          <Link href={projectPath(project)} aria-label={`Case study: ${project.title}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90">
            Case study <ArrowRight />
          </Link>
          <a href={live} rel="noopener" aria-label={`Live site: ${project.title} (opens the demo)`} className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent">
            Live site <ArrowUpRight />
          </a>
          <a href={project.links.repo} rel="noopener" aria-label={`Source code: ${project.title} on GitHub`} className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent">
            Code <ArrowUpRight />
          </a>
        </div>
        <p className="mt-5 text-xs text-muted">Self-initiated project · {note}</p>
      </div>
    </article>
  );
}

/** Renders the skill groups as a small TypeScript object, as real text. */
function StackFile() {
  const key = (t: string) => t.toLowerCase().replace(/[^a-z]+(.)/g, (_, c: string) => c.toUpperCase()).replace(/[^a-zA-Z]/g, "");
  return (
    <figure className="card overflow-hidden">
      <figcaption className="flex items-center gap-1.5 border-b border-line bg-panel-2 px-4 py-3">
        <span aria-hidden className="size-2.5 rounded-full bg-before/70" />
        <span aria-hidden className="size-2.5 rounded-full bg-field/70" />
        <span aria-hidden className="size-2.5 rounded-full bg-after/70" />
        <span className="ml-3 font-mono text-xs text-muted">alamgir.ts</span>
      </figcaption>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
        <code>
          <span className="text-lab">const</span> <span className="text-fg">developer</span> = {"{\n"}
          {"  "}name: <span className="text-after">&quot;{site.name}&quot;</span>,{"\n"}
          {"  "}role: <span className="text-after">&quot;{site.role}&quot;</span>,{"\n"}
          {skills.map((g) => (
            <span key={g.title}>
              {"  "}{key(g.title)}: [{"\n"}
              {g.items.map((i) => (
                <span key={i}>{"    "}<span className="text-after">&quot;{i}&quot;</span>,{"\n"}</span>
              ))}
              {"  "}],{"\n"}
            </span>
          ))}
          {"};"}
        </code>
      </pre>
    </figure>
  );
}

export default function Home() {
  const pv = variants(portrait.asset);
  preload(pv[pv.length - 1].src, { as: "image", imageSrcSet: pv.map((v) => `${v.src} ${v.width}w`).join(", "), imageSizes: PORTRAIT_SIZES, fetchPriority: "high" });
  const bySlug = (slug: string) => publishedProjects.find((p) => p.slug === slug);
  const kitaloop = bySlug("kitaloop-ewaste-redesign");
  const kitaloopScore = kitaloop && isPerformance(kitaloop) ? kitaloop.psi.reports[0]?.mobile.scores.performance : undefined;

  return (
    <>
      {/* 1. Personal introduction */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div className="container-page relative grid items-center gap-14 pb-20 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/70 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-muted">
              <span aria-hidden className="size-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
              {site.role}
            </p>
            <h1 id="hero-title" className="mt-6 font-semibold leading-[0.98]">
              <span className="block font-sans text-lg font-medium tracking-normal text-muted md:text-xl">Hi, I&apos;m</span>
              <span className="mt-2 block text-[3.25rem] sm:text-7xl lg:text-[5.5rem]">{site.name}</span>
            </h1>
            <p className="mt-6 max-w-2xl font-display text-xl font-medium leading-snug text-fg md:text-[1.75rem]">{intro.headline}</p>
            <p className="mt-5 max-w-xl text-muted md:text-lg">{intro.text}</p>
            <p className="mt-3 max-w-xl text-sm text-accent/90">{hero.supporting}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
                View my work <ArrowRight />
              </Link>
              <Link href="/contact" className="rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors hover:border-accent">
                Contact me
              </Link>
              <a href={site.githubUrl} rel="noopener" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-fg">
                <Github /> GitHub
              </a>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[16rem] sm:max-w-xs lg:max-w-none">
            <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/25 via-lab/10 to-lab/30 blur-2xl" />
            <div aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[1.75rem] border border-accent/40" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line-strong bg-[#dfe7f3] shadow-[0_30px_80px_-24px_rgb(0_0_0/0.9)]">
              <Img shot={portrait} sizes={PORTRAIT_SIZES} className="block aspect-[4/5] h-auto w-full object-cover" priority />
            </div>
            <div className="absolute -left-6 top-8 hidden rounded-xl border border-line-strong bg-panel/95 px-4 py-3 shadow-2xl backdrop-blur sm:block lg:-left-14">
              <p className="font-display text-2xl font-semibold">{publishedProjects.length}</p>
              <p className="text-xs text-muted">published case studies</p>
            </div>
            {kitaloopScore !== undefined && (
              <div className="absolute -bottom-6 -right-4 rounded-xl border border-line-strong bg-panel/95 px-4 py-3 shadow-2xl backdrop-blur sm:-right-8">
                <p className="flex items-baseline gap-2 font-display text-2xl font-semibold text-after">
                  {kitaloopScore}
                  <span className="font-sans text-xs font-normal text-muted">/ 100</span>
                </p>
                <p className="text-xs text-muted">PageSpeed mobile, Kitaloop</p>
              </div>
            )}
          </figure>
        </div>

        {/* Stack strip */}
        <div className="relative border-t border-line bg-panel/40">
          <ul aria-label="Main technologies" className="container-page flex flex-wrap items-center justify-center gap-x-7 gap-y-2 py-5 font-mono text-sm text-muted md:justify-between">
            {stack.slice(0, 8).map((s) => (
              <li key={s.name}>{s.name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Featured projects */}
      <section id="projects" aria-labelledby="work-title" className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="work-title" eyebrow="Featured projects" title="Websites and apps I have built" text="Each one is live, with public source code and a case study that shows the decisions and the test results." />
          <Link href="/work" className="reveal group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-medium transition-colors hover:border-accent">
            View all projects <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>
        <ol className="mt-12 grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <li key={p.slug} className={`reveal ${isWide(i, featuredProjects.length) ? "lg:col-span-2" : ""}`}>
              <FeaturedProject project={p} wide={isWide(i, featuredProjects.length)} />
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Technical expertise */}
      <section aria-labelledby="skills-title" className="border-y border-line bg-panel/40">
        <div className="container-page py-20 md:py-28">
          <SectionHead id="skills-title" eyebrow="Technical expertise" title="My development toolkit" text="HTML, CSS, WordPress, Elementor and Shopify are hands-on skills. JavaScript, React, Next.js, TypeScript, Node.js, PHP and REST APIs are implemented through an AI-assisted workflow with Claude Code and ChatGPT." />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start">
            <ul className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3">
              {stack.map((s) => (
                <li key={s.name} className="reveal card flex min-w-0 items-center gap-3 p-3 transition-colors hover:border-accent/60 sm:p-4">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/10 font-mono text-xs font-semibold text-accent">{s.mark}</span>
                  <span className="min-w-0">
                    <span className="block break-words text-sm font-semibold leading-tight">{s.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{s.area}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="reveal min-w-0">
              <StackFile />
              <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-medium underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">
                More about my background <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected capabilities */}
      <section aria-labelledby="capabilities-title" className="container-page py-20 md:py-28">
        <SectionHead id="capabilities-title" eyebrow="Selected capabilities" title="What I can do for your website" text="Each capability links to a project where you can see it working." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => {
            const p = bySlug(c.project);
            return (
              <li key={c.title} className="reveal card flex flex-col p-6 transition-colors hover:border-line-strong">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.text}</p>
                {p && (
                  <Link href={projectPath(p)} className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-accent hover:underline">
                    {c.proof} <ArrowRight />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* 5. Contact */}
      <section aria-labelledby="cta-title" className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-line-strong bg-panel px-6 py-14 sm:px-12 md:py-20">
          <div aria-hidden className="cta-glow pointer-events-none absolute inset-0" />
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="eyebrow">Contact</p>
            <h2 id="cta-title" className="mt-4 text-3xl font-semibold md:text-5xl">Have a website to build or improve?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              I&apos;m happy to talk about web development work. Tell me what you need, and I&apos;ll reply with questions and next steps.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
                Contact me <ArrowRight />
              </Link>
              <a href={`mailto:${site.email}`} className="rounded-full border border-line-strong bg-ink/40 px-6 py-3.5 font-medium transition-colors hover:border-accent">
                Email me
              </a>
              {hasUpwork && (
                <a href={site.upworkUrl} rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink/40 px-6 py-3.5 font-medium transition-colors hover:border-accent">
                  Upwork profile <ArrowUpRight />
                </a>
              )}
            </div>
            <p className="mt-6 font-mono text-sm text-muted">{site.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
