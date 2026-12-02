import Link from "next/link";
import { Logo } from "./Logo";
import { hasUpwork, site } from "@/lib/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur supports-[backdrop-filter]:bg-ink/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-[15px] sm:gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="rounded-md px-3 py-2 text-muted transition-colors hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
            {hasUpwork && (
              <li className="hidden sm:block">
                <a href={site.upworkUrl} className="ml-2 rounded-full bg-accent px-4 py-2 font-medium text-accent-ink transition-opacity hover:opacity-90" rel="noopener">
                  Hire me on Upwork
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
