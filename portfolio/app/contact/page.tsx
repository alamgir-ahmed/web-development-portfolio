import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check, Github } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { hasUpwork, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about a website project by email, or message him on Upwork. The source code of his projects is on GitHub.`,
  alternates: { canonical: "/contact" },
};

const include = [
  "What your business does and who the website is for",
  "Your current website, if you have one",
  "What you want the website to do better",
  "Your preferred timeline",
];

const mailto = `mailto:${site.email}`;

/** Envelope icon. Decorative: the link text says "Email me". */
const MailIcon = ({ className }: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk about your website"
        intro={<>Whether you need a new website or a redesign of an existing one, send a short message with a few details and I&apos;ll reply with questions and next steps.</>}
      >
        <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a href={mailto} className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink transition-opacity hover:opacity-90">
            <MailIcon /> Email me
          </a>
          <a href={mailto} className="break-all font-mono text-[15px] text-fg underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">
            {site.email}
          </a>
        </div>
      </PageHeader>

      <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="contact-options-title">
          <h2 id="contact-options-title" className="text-2xl font-semibold md:text-3xl">How to reach me</h2>

          {/* Primary: email */}
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-accent/40 bg-panel p-6 sm:p-8">
            <div aria-hidden className="cta-glow pointer-events-none absolute inset-0 opacity-70" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent"><MailIcon /> Email</span>
              <p className="mt-2 text-xl font-semibold">The best way to start a project</p>
              <p className="mt-2 text-muted">Send a few details about your website, and I&apos;ll reply by email.</p>
              <a href={mailto} className="mt-5 inline-block break-all font-mono text-[15px] text-fg underline decoration-accent/60 decoration-2 underline-offset-4 hover:decoration-accent min-[420px]:text-lg sm:text-xl">
                {site.email}
              </a>
            </div>
          </div>

          {/* Secondary: Upwork and GitHub */}
          <h3 className="mt-10 font-mono text-xs uppercase tracking-wider text-muted">Other ways to reach me</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {hasUpwork && (
              <li>
                <a href={site.upworkUrl} rel="noopener" className="card group flex h-full items-start justify-between gap-4 p-5 transition-colors hover:border-accent">
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-wider text-accent">Upwork</span>
                    <span className="mt-1.5 block font-semibold">Message me on Upwork</span>
                    <span className="mt-1 block text-sm text-muted">Upwork handles messages, contracts and payments.</span>
                  </span>
                  <ArrowUpRight className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>
              </li>
            )}
            <li>
              <a href={site.githubUrl} rel="noopener" className="card group flex h-full items-start justify-between gap-4 p-5 transition-colors hover:border-accent">
                <span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent"><Github className="size-4" /> GitHub</span>
                  <span className="mt-1.5 block font-semibold">Review my code</span>
                  <span className="mt-1 block text-sm text-muted">The source code of every project on this site is public.</span>
                </span>
                <ArrowUpRight className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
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
