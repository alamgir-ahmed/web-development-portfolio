import Link from "next/link";
import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowRight, Check } from "@/components/icons";
import { projects, projectPath } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";
import { skills, process } from "@/lib/profile";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const featured = projects[0];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
        <div className="container-page relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Web developer · Next.js · TypeScript · Tailwind CSS</p>
            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl">
              I turn dated websites into fast, accessible ones that work on every screen.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              I&apos;m {site.name}. Each case study here takes a website from research to a live redesign, with a working BEFORE version, a modern AFTER version, the source code and real test results you can check yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={projectPath(featured)} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90">
                View the latest case study <ArrowRight />
              </Link>
              {hasUpwork ? (
                <a href={site.upworkUrl} className="rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent" rel="noopener">Hire me on Upwork</a>
              ) : (
                <Link href="/about" className="rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent">About me</Link>
              )}
            </div>
          </div>

          <figure className="mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative">
              <div className="rounded-2xl border border-line bg-panel p-3 shadow-2xl">
                <Img shot={featured.cover.after} sizes="(min-width: 1024px) 560px, calc(100vw - 2.5rem)" priority />
              </div>
              <div className="absolute -bottom-6 -left-3 w-[42%] rotate-[-4deg] rounded-xl border border-line bg-panel p-2 shadow-2xl sm:-left-6">
                <Img shot={featured.cover.before} sizes="(min-width: 1024px) 240px, 40vw" />
              </div>
            </div>
            <figcaption className="mt-12 text-sm text-muted sm:pl-[42%]">
              <span className="font-mono text-xs font-semibold tracking-wider text-before">BEFORE</span> and{" "}
              <span className="font-mono text-xs font-semibold tracking-wider text-after">AFTER</span> home pages from case study {featured.number}: {featured.title} (fictional business).
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-20 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="mt-3 text-3xl font-semibold md:text-4xl">Case studies</h2>
          </div>
          <p className="max-w-md text-muted">
            Each project has its own live BEFORE and AFTER demos, public source code and a test report.
          </p>
        </div>
        <ol className="mt-10 grid gap-8">
          {projects.map((p) => (
            <li key={p.slug}><ProjectCard project={p} /></li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-title" className="border-y border-line bg-panel/40">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow">Skills</p>
          <h2 id="skills-title" className="mt-3 text-3xl font-semibold md:text-4xl">What I build with</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Every skill below is used, and can be seen working, in the case studies on this site.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((g) => (
              <div key={g.title} className="card p-6">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <ul className="mt-4 space-y-2 text-[15px] text-muted">
                  {g.items.map((i) => (
                    <li key={i} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="container-page py-16 md:py-24">
        <p className="eyebrow">Process</p>
        <h2 id="process-title" className="mt-3 text-3xl font-semibold md:text-4xl">How every project is run</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">Eight phases, with an approval checkpoint before each major step.</p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="bg-ink p-6">
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="cta-title" className="container-page">
        <div className="card flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 id="cta-title" className="text-3xl font-semibold">Have a website that needs a fresh start?</h2>
            <p className="mt-3 max-w-xl text-muted">
              Start with the case study to see how I work, then get in touch{hasUpwork ? " on Upwork" : ""}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={projectPath(featured)} className="rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent">Read the case study</Link>
            {hasUpwork && (
              <a href={site.upworkUrl} className="rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90" rel="noopener">Hire me on Upwork</a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
