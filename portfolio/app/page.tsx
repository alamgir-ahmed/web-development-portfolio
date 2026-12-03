import Link from "next/link";
import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { approach, expectations, hero, services } from "@/lib/home";
import { skills } from "@/lib/profile";
import { featuredProjects, projectPath, publishedProjects } from "@/lib/projects";
import { isPerformance, isProduct, liveUrl, type Project } from "@/lib/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Where each "What you can expect" point links to, in the featured case study. */
function evidenceLink(p: Project, kind: (typeof expectations)[number]["evidence"]) {
  switch (kind) {
    case "after": return { href: liveUrl(p), label: "Try the live demo", external: true };
    case "repo": return { href: p.links.repo, label: "Read the source code", external: true };
    case "testing": return { href: `${projectPath(p)}#testing`, label: "See the test results", external: false };
    case "pagespeed": return { href: `${projectPath(p)}#pagespeed`, label: "See the PageSpeed reports", external: false };
  }
}

export default function Home() {
  // The hero shows the first featured project (or the newest published one if none is featured).
  const lead = featuredProjects[0] ?? publishedProjects[0];
  const featuredTitle = featuredProjects.length === 1 ? "Featured case study" : "Featured case studies";

  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div className="container-page relative grid gap-14 pb-20 pt-14 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow inline-flex items-center gap-2">
              <span aria-hidden className="size-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="mt-6 text-[2.5rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-fg/90 md:text-xl">{hero.supporting}</p>
            <p className="mt-3 max-w-xl text-muted">{hero.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
                View my work <ArrowRight />
              </Link>
              <Link href="/contact" className="rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors hover:border-accent">
                Start a project
              </Link>
            </div>
          </div>

          {lead && !isProduct(lead) && !isPerformance(lead) && (
            <figure className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="relative">
                <div className="rounded-2xl border border-line-strong bg-panel p-2.5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] sm:p-3">
                  <div className="mb-2.5 flex items-center gap-1.5 px-1" aria-hidden>
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="ml-3 h-5 flex-1 rounded-md bg-panel-2" />
                  </div>
                  <Img shot={lead.cover.after} sizes="(min-width: 1216px) 560px, (min-width: 1024px) 45vw, calc(100vw - 3rem)" priority />
                </div>
                <div className="absolute -bottom-8 -left-3 w-[40%] rotate-[-4deg] rounded-xl border border-line-strong bg-panel p-1.5 shadow-2xl sm:-left-8">
                  <Img shot={lead.cover.before} sizes="(min-width: 1024px) 230px, 40vw" priority />
                </div>
                <span className="absolute right-4 top-14 rounded-full bg-black/80 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-after sm:top-16">AFTER</span>
                <span className="absolute -bottom-11 left-1 rounded-full bg-black px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-before sm:-left-5">BEFORE</span>
              </div>
              <figcaption className="mt-20 text-sm text-muted sm:pl-[40%] sm:mt-14">
                Case study {lead.number}: {lead.title}, a fictional business.{" "}
                <Link href={projectPath(lead)} className="font-medium text-fg underline decoration-line-strong decoration-2 hover:decoration-accent">
                  Compare both versions
                </Link>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* 2. What I build */}
      <section aria-labelledby="services-title" className="container-page py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">What I build</p>
            <h2 id="services-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">
              Modern websites that are clear, quick and built to last.
            </h2>
            <p className="mt-5 text-lg text-muted">
              I take a business&apos;s goals and turn them into a website that visitors can use without thinking about it, and that stays easy to maintain.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
            {services.map((s, i) => (
              <li key={s.title} className="reveal bg-ink p-6 sm:p-7 lg:grid lg:grid-cols-[3.5rem_1fr] lg:items-baseline">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="mt-3 text-xl font-semibold lg:mt-0">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Selected work */}
      <section aria-labelledby="work-title" className="border-t border-line">
        <div className="container-page py-20 md:py-28">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">{featuredTitle}</h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Live demos, public source code and a full write-up of every decision and test.
              </p>
            </div>
            <Link href="/work" className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-medium transition-colors hover:border-accent">
              View all projects <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </div>
          <ol className="mt-12 grid gap-8">
            {featuredProjects.map((p) => (
              <li key={p.slug} className="reveal"><ProjectCard project={p} /></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Skills overview */}
      <section aria-labelledby="skills-title" className="border-y border-line bg-panel/40">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">Skills</p>
            <h2 id="skills-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">What I build with</h2>
            <p className="mt-5 text-lg text-muted">Each of these is used in the published case studies, where you can see it working.</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-medium underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">
              More about my background <ArrowRight />
            </Link>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title} className="reveal">
                <dt className="font-mono text-sm uppercase tracking-wider text-muted">{g.title}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <li key={i} className="rounded-full border border-line-strong bg-ink px-3 py-1.5 text-sm">{i}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 5. How I work */}
      <section aria-labelledby="approach-title" className="container-page py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">How I work</p>
          <h2 id="approach-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">A clear process, with your approval at each step</h2>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {approach.map((s, i) => (
            <li key={s.title} className="reveal relative">
              <div className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-accent/60 bg-accent/10 font-mono text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                {i < approach.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-line-strong to-transparent lg:block" />}
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. What you can expect (in place of testimonials, which are only shown when genuine) */}
      {lead && (
        <section aria-labelledby="expect-title" className="border-t border-line">
          <div className="container-page py-20 md:py-28">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">What you can expect</p>
              <h2 id="expect-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">Evidence you can check, not promises</h2>
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {expectations.map((e) => {
                const link = evidenceLink(lead, e.evidence);
                return (
                  <li key={e.title} className="reveal card flex flex-col p-7">
                    <h3 className="text-xl font-semibold">{e.title}</h3>
                    <p className="mt-2 text-muted">{e.text}</p>
                    {link.external ? (
                      <a href={link.href} rel="noopener" className="mt-5 inline-flex items-center gap-1.5 self-start font-medium text-accent hover:underline">
                        {link.label} <ArrowUpRight />
                      </a>
                    ) : (
                      <Link href={link.href} className="mt-5 inline-flex items-center gap-1.5 self-start font-medium text-accent hover:underline">
                        {link.label} <ArrowRight />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 7. Contact CTA */}
      <section aria-labelledby="cta-title" className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-line-strong bg-panel px-6 py-14 text-center sm:px-12 md:py-20">
          <div aria-hidden className="cta-glow pointer-events-none absolute inset-0" />
          <div className="relative">
            <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-semibold md:text-5xl">Have a website that needs a fresh start?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              Tell me about your business and what your website should do better. I&apos;ll reply with questions and next steps.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
                Start a project <ArrowRight />
              </Link>
              <Link href="/work" className="rounded-full border border-line-strong bg-ink/40 px-6 py-3.5 font-medium transition-colors hover:border-accent">
                Browse the work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
