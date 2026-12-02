import Link from "next/link";
import type { Metadata } from "next";

// Next.js adds a noindex robots tag to this page automatically.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-5xl font-semibold md:text-6xl">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
          The link may be old or mistyped. The case studies and everything else on this site are one click away.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90">Go to the home page</Link>
          <Link href="/#work" className="rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent">See the case studies</Link>
        </div>
      </div>
    </div>
  );
}
