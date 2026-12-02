import type { Metadata } from "next";
import Link from "next/link";
import { agents } from "@/lib/agents";
import { destinationName } from "@/lib/destinations";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Kestrel & Key Global Homes, a fictional agency created as a website redesign case study by Alamgir Ahmed.",
  alternates: { canonical: "/about" },
};

const BEFORE_URL = "https://web-development-portfolio-gamma.vercel.app/";
const REPO_URL = "https://github.com/alamgir-ahmed/web-development-portfolio";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-site px-5 pt-10 sm:px-8 lg:pt-14">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">About</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">Homes abroad, explained clearly</h1>
        <p className="mt-4 text-lg text-slate">
          In this case study, Kestrel &amp; Key Global Homes is a small agency helping people buy and rent homes in five countries. Its
          promise is simple: show every price in your currency, and explain the rules for foreign buyers before you enquire.
        </p>
      </div>

      <section aria-labelledby="project-heading" className="mt-12 rounded-card bg-ink p-6 text-paper sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-sand">About this project</p>
        <h2 id="project-heading" className="mt-2 text-3xl">
          A conceptual redesign — not a real business
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 text-sand">
          <p>
            {site.name} is a fictional company created by {site.author} for a self-initiated website redesign case study. All listings,
            prices and agents are invented, and the photos are illustrative stock images from Unsplash. No client commissioned this work.
          </p>
          <p>
            The project compares a deliberately outdated &ldquo;before&rdquo; website with this modern redesign, built with Next.js,
            TypeScript and Tailwind CSS, with working search, filters, currency conversion, maps and validated forms.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={BEFORE_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-paper px-5 py-2.5 font-semibold text-ink hover:bg-sand">
            See the &ldquo;before&rdquo; website<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-paper/40 px-5 py-2.5 font-semibold text-paper hover:border-paper">
            View the code on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="mt-16">
        <h2 id="team-heading" className="text-3xl sm:text-4xl">
          The (fictional) team
        </h2>
        <p className="mt-3 max-w-2xl text-slate">Local agents in every country, shown with initials because they are invented characters.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <li key={agent.id} className="flex items-center gap-4 rounded-card bg-white p-5 shadow-soft ring-1 ring-line/60">
              <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sand font-display text-lg font-semibold">
                {agent.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </span>
              <div>
                <p className="font-semibold">{agent.name}</p>
                <p className="text-sm text-slate">{agent.role}</p>
                <p className="text-sm text-slate">
                  {destinationName(agent.country)} · {agent.languages.join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-14">
        <Link href="/contact" className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark">
          Contact the team
        </Link>
      </p>
    </div>
  );
}
