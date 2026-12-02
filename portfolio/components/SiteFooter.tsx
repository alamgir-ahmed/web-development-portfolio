import Link from "next/link";
import { hasUpwork, site } from "@/lib/site";
import { Github } from "./icons";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page grid gap-8 py-10 text-sm text-muted md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-lg font-semibold text-fg">{site.name}</p>
          <p className="mt-1 max-w-xl">
            Every case study on this site is a self-initiated conceptual project. The businesses, listings and people in them are fictional.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href="/#work" className="hover:text-fg">Work</Link></li>
          <li><Link href="/about" className="hover:text-fg">About</Link></li>
          <li>
            <a href={site.githubUrl} className="inline-flex items-center gap-1.5 hover:text-fg" rel="noopener">
              <Github /> GitHub
            </a>
          </li>
          {hasUpwork && <li><a href={site.upworkUrl} className="hover:text-fg" rel="noopener">Upwork</a></li>}
        </ul>
      </div>
    </footer>
  );
}
