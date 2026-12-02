import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check, Github } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { hasUpwork, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about a website project. Send a message through Upwork, or review the source code of his projects on GitHub.`,
  alternates: { canonical: "/contact" },
};

const include = [
  "What your business does and who the website is for",
  "Your current website, if you have one",
  "What you want the website to do better",
  "Your preferred timeline",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk about your website"
        intro={<>Whether you need a new website or a redesign of an existing one, send a short message with a few details and I&apos;ll reply with questions and next steps.</>}
      />

      <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="contact-options-title">
          <h2 id="contact-options-title" className="text-2xl font-semibold md:text-3xl">How to reach me</h2>
          <ul className="mt-8 grid gap-5">
            {hasUpwork && (
              <li>
                <a href={site.upworkUrl} rel="noopener" className="card group flex items-start justify-between gap-6 p-6 transition-colors hover:border-accent sm:p-8">
                  <span>
                    <span className="block font-mono text-sm uppercase tracking-wider text-accent">Upwork</span>
                    <span className="mt-2 block text-xl font-semibold">Send me a message on Upwork</span>
                    <span className="mt-2 block text-muted">Best for project enquiries. Upwork handles messages, contracts and payments.</span>
                  </span>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>
              </li>
            )}
            <li>
              <a href={site.githubUrl} rel="noopener" className="card group flex items-start justify-between gap-6 p-6 transition-colors hover:border-accent sm:p-8">
                <span>
                  <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent"><Github /> GitHub</span>
                  <span className="mt-2 block text-xl font-semibold">Review my code</span>
                  <span className="mt-2 block text-muted">The full source code of every project on this site is public.</span>
                </span>
                <ArrowUpRight className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent" />
              </a>
            </li>
          </ul>
        </section>

        <aside aria-labelledby="contact-include-title" className="lg:pt-1">
          <h2 id="contact-include-title" className="text-2xl font-semibold md:text-3xl">What to include</h2>
          <p className="mt-4 text-muted">A few details help me understand your project and reply with useful questions.</p>
          <ul className="mt-6 space-y-3">
            {include.map((i) => (
              <li key={i} className="flex gap-3"><Check className="mt-1 shrink-0 text-accent" />{i}</li>
            ))}
          </ul>
          <p className="mt-8 text-muted">
            Want to see how I work first?{" "}
            <Link href="/work" className="font-medium text-fg underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">Browse the case studies</Link>.
          </p>
        </aside>
      </div>
    </>
  );
}
