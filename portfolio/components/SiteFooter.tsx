import Link from "next/link";
import { hero } from "@/lib/home";
import { mainNav } from "@/lib/nav";
import { hasUpwork, site } from "@/lib/site";
import { ArrowUpRight, Github } from "./icons";
import { Logo } from "./Logo";

export function SiteFooter() {
  // Set at build time; the site is rebuilt on every deployment.
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line bg-panel/30">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr] md:py-16">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">{hero.supporting}</p>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent">
            Start a project
          </Link>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Pages</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-fg/85 hover:text-fg hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Profiles</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={site.githubUrl} className="inline-flex items-center gap-1.5 text-fg/85 hover:text-fg hover:underline" rel="noopener">
                <Github /> GitHub <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            {hasUpwork && (
              <li>
                <a href={site.upworkUrl} className="inline-flex items-center gap-1.5 text-fg/85 hover:text-fg hover:underline" rel="noopener">
                  Upwork <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            Every case study on this site is a self-initiated conceptual project. The businesses, products, listings and people in them are fictional.
          </p>
          <p className="shrink-0">© {year} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
