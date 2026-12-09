import Link from "next/link";
import type { Metadata } from "next";
import { preload } from "react-dom";
import { Img } from "@/components/Img";
import { ArrowRight, ArrowUpRight, Check, Github } from "@/components/icons";
import { hero } from "@/lib/home";
import { aboutIntro, aiWorkflow, approachSteps, skillGroups, timeline } from "@/lib/profile";
import { featuredProjects, projectPath, publishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { variants } from "@/lib/image";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, an AI-assisted full-stack web developer with hands-on WordPress, Shopify, HTML and CSS skills and a background in electrical engineering.`,
  alternates: { canonical: "/about" },
};

const portrait = {
  asset: "about/portrait",
  alt: `${site.name}, wearing glasses and an olive-green T-shirt, standing in front of a city skyline at night.`,
};

/** Structured data so search engines can connect the name, role and public profiles. */
function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: `${site.url}/about`,
    image: `${site.url}/about/alamgir-ahmed-portrait-v2-680.webp`,
    sameAs: [site.githubUrl, site.upworkUrl].filter((u) => u.startsWith("https://")),
    alumniOf: { "@type": "CollegeOrUniversity", name: "American International University-Bangladesh (AIUB)" },
  };
}

const PORTRAIT_SIZES = "(min-width: 1216px) 420px, (min-width: 1024px) 34vw, (min-width: 640px) 384px, 272px";

export default function AboutPage() {
  // The portrait is the largest element on screen, so the browser is told about it in the <head>.
  const pv = variants(portrait.asset);
  preload(pv[pv.length - 1].src, { as: "image", imageSrcSet: pv.map((v) => `${v.src} ${v.width}w`).join(", "), imageSizes: PORTRAIT_SIZES, fetchPriority: "high" });
  const lead = featuredProjects[0] ?? publishedProjects[0];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />

      {/* 1. Introduction with photo */}
      <section aria-labelledby="about-title" className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div className="container-page relative grid items-center gap-12 py-14 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="eyebrow">About</p>
            <h1 id="about-title" className="mt-5 text-5xl font-semibold leading-[1.02] md:text-7xl">{site.name}</h1>
            <p className="mt-4 font-display text-xl font-medium text-accent md:text-2xl">{site.role}</p>
            <p className="mt-2 text-muted">{hero.supporting}</p>
            <p className="mt-8 text-xl leading-relaxed text-fg md:text-2xl">{aboutIntro.lead}</p>
            {aboutIntro.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 max-w-2xl text-muted md:text-lg">{t}</p>
            ))}
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
                See my work <ArrowRight />
              </Link>
              <Link href="/contact" className="rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors hover:border-accent">
                Contact me
              </Link>
            </div>
          </div>

          <figure className="order-first mx-auto w-full max-w-[17rem] sm:max-w-sm lg:order-none lg:max-w-none">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-lab/35 via-lab/5 to-accent/20 blur-2xl" />
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-lab/40" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line-strong bg-[#dfe7f3] shadow-[0_30px_80px_-24px_rgb(0_0_0/0.9)]">
                <Img
                  shot={portrait}
                  sizes={PORTRAIT_SIZES}
                  className="block aspect-[4/5] h-auto w-full object-cover"
                  priority
                />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* 2. Technical skills */}
      <section aria-labelledby="skills-title" className="container-page py-20 md:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Technical skills</p>
            <h2 id="skills-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">What I work with</h2>
            <p className="mt-5 text-lg text-muted">
              Each group is labelled by how I work with it. <strong className="font-semibold text-fg">Hands-on</strong> means I build it directly. <strong className="font-semibold text-fg">AI-assisted</strong> means I implement it with Claude Code and ChatGPT, then review, test and debug the result.
            </p>
          </div>
          {lead && (
            <Link href={projectPath(lead)} className="group inline-flex items-center gap-2 font-medium underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">
              See it in case study {lead.number} <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          )}
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <li key={g.title} className="reveal card flex flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <span className="rounded-full border border-after/40 bg-after/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-after">{g.evidence}</span>
              </div>
              <ul className="mt-5 space-y-2.5 text-muted">
                {g.items.map((i) => (
                  <li key={i} className="flex gap-2.5"><Check className="mt-1 shrink-0 text-accent" />{i}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Professional background */}
      <section aria-labelledby="background-title" className="border-y border-line bg-panel/40">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Background</p>
            <h2 id="background-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">Engineering, then the web</h2>
            <p className="mt-5 text-lg text-muted">
              My path to web development started in electrical and electronic engineering. That training still shapes how I plan, test and debug websites today.
            </p>
          </div>
          <ol className="relative border-l border-line-strong">
            {timeline.map((t, i) => (
              <li key={t.title} className="reveal relative pb-12 pl-8 last:pb-0 sm:pl-10">
                <span aria-hidden className={`absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 ${i === 0 ? "border-accent bg-accent" : "border-lab bg-ink"}`} />
                <p className="font-mono text-sm text-muted">{t.when}</p>
                <h3 className="mt-2 text-2xl font-semibold">{t.title}</h3>
                <p className="mt-1 text-fg/80">{t.place}</p>
                <p className="mt-3 text-muted">{t.text}</p>
                <p className="mt-4 rounded-xl border border-line bg-ink/60 px-4 py-3 text-[15px]">
                  <span className="font-mono text-xs uppercase tracking-wider text-lab">What it brings · </span>
                  {t.brings}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Development approach */}
      <section aria-labelledby="approach-title" className="container-page py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Development approach</p>
          <h2 id="approach-title" className="mt-4 text-3xl font-semibold md:text-[2.75rem]">How I take a project from idea to launch</h2>
        </div>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((s, i) => (
            <li key={s.title} className="reveal flex flex-col bg-ink p-6 sm:p-7">
              <span className="font-display text-4xl font-semibold text-lab">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{s.text}</p>
            </li>
          ))}
          <li className="reveal flex flex-col justify-end bg-panel p-6 sm:p-7">
            <p className="text-[15px] text-muted">An approval checkpoint comes before each major step, so nothing is built before it is agreed.</p>
          </li>
        </ol>
      </section>

      {/* 5. AI-assisted workflow */}
      <section aria-labelledby="learning-title" className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-lab/30 bg-panel p-7 sm:p-10 md:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-lab/15 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-lab/40 bg-lab/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-lab">{aiWorkflow.badge}</span>
              <h2 id="learning-title" className="mt-5 text-2xl font-semibold md:text-4xl">{aiWorkflow.title}</h2>
              <p className="mt-4 text-muted md:text-lg">{aiWorkflow.text}</p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
              {aiWorkflow.topics.map((t) => (
                <li key={t} className="rounded-full border border-line-strong bg-ink px-3 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Next steps */}
      <section aria-labelledby="about-next-title" className="container-page pt-20 md:pt-28">
        <div className="reveal flex flex-col items-start justify-between gap-8 border-t border-line pt-12 md:flex-row md:items-center">
          <div>
            <h2 id="about-next-title" className="text-3xl font-semibold md:text-4xl">See the work, then let&apos;s talk</h2>
            <p className="mt-3 max-w-xl text-muted">Every project includes live demos, public source code and dated test results.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
              Browse the work <ArrowRight />
            </Link>
            <Link href="/contact" className="rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors hover:border-accent">Contact me</Link>
            <a href={site.githubUrl} rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 font-medium transition-colors hover:border-accent">
              <Github /> GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
