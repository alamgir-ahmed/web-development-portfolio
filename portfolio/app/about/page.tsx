import Link from "next/link";
import type { Metadata } from "next";
import { Check, Github } from "@/components/icons";
import { principles, process, skills } from "@/lib/profile";
import { projects, projectPath } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: a web developer who builds fast, accessible websites with Next.js, TypeScript and Tailwind CSS, and documents every project with live demos and test results.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-page">
      <header className="border-b border-line py-16 md:py-24">
        <p className="eyebrow">About</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] md:text-6xl">
          Hi, I&apos;m {site.name}. I build websites that are quick to load and easy to use.
        </h1>
        <div className="mt-8 grid gap-8 text-lg text-muted lg:grid-cols-2">
          <p>
            I&apos;m a web developer working with Next.js, React, TypeScript and Tailwind CSS. I care about the parts of a website that visitors feel straight away: how fast it loads, whether it works on their phone, and whether they can find what they came for.
          </p>
          <p>
            This portfolio is built from complete, self-initiated redesign case studies. Each one starts from a real reference website, rebuilds a fictional business from a dated version to a modern one, and ends with both versions live, the source code public and the test results published. That way you can judge my work by trying it, not by reading claims.
          </p>
        </div>
      </header>

      <section aria-labelledby="principles-title" className="py-16 md:py-20">
        <h2 id="principles-title" className="text-3xl font-semibold md:text-4xl">How I work</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="card p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-skills-title" className="border-t border-line py-16 md:py-20">
        <h2 id="about-skills-title" className="text-3xl font-semibold md:text-4xl">Skills and tools</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">Each of these is used in the published case studies, where you can see it working.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.title}>
              <h3 className="font-mono text-sm uppercase tracking-wider text-accent">{g.title}</h3>
              <ul className="mt-4 space-y-2 text-muted">
                {g.items.map((i) => (
                  <li key={i} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-process-title" className="border-t border-line py-16 md:py-20">
        <h2 id="about-process-title" className="text-3xl font-semibold md:text-4xl">My project process</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {process.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="about-next-title" className="border-t border-line py-16 md:py-20">
        <h2 id="about-next-title" className="text-3xl font-semibold md:text-4xl">See the work</h2>
        <ul className="mt-8 space-y-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={projectPath(p)} className="group flex flex-wrap items-baseline gap-x-3 text-lg">
                <span className="font-mono text-sm text-accent">{p.number}</span>
                <span className="font-semibold underline decoration-line-strong decoration-2 group-hover:decoration-accent">{p.title}</span>
                <span className="text-muted">· {p.sector}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          {hasUpwork && (
            <a href={site.upworkUrl} className="rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90" rel="noopener">Hire me on Upwork</a>
          )}
          <a href={site.githubUrl} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent" rel="noopener">
            <Github /> GitHub profile
          </a>
        </div>
      </section>
    </div>
  );
}
