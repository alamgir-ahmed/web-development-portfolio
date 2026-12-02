import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-site px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Error 404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">We couldn&rsquo;t find that page</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-slate">
        The page may have moved, or the link may be mistyped. Try browsing all properties or go back to the home page.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/properties" className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark">
          Browse properties
        </Link>
        <Link href="/" className="rounded-full border border-ink/20 px-6 py-3 font-semibold text-ink hover:border-ink">
          Go to home page
        </Link>
      </div>
    </section>
  );
}
