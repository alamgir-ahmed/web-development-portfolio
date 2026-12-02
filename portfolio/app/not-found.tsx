import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";

// Next.js adds a noindex robots tag to this page automatically.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div className="container-page relative grid min-h-[64vh] place-items-center py-24 text-center">
        <div>
          <p aria-hidden className="font-display text-[7rem] font-semibold leading-none tracking-tight text-line-strong md:text-[10rem]">404</p>
          <p className="eyebrow mt-2">Error 404</p>
          <h1 id="nf-title" className="mt-4 text-4xl font-semibold md:text-6xl">This page doesn&apos;t exist</h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
            The link may be old or mistyped. The case studies and everything else on this site are one click away.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink hover:opacity-90">Go to the home page</Link>
            <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 font-medium hover:border-accent">See the work <ArrowRight /></Link>
            <Link href="/contact" className="rounded-full border border-line-strong px-6 py-3.5 font-medium hover:border-accent">Contact</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
