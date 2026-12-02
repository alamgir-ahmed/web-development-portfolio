"use client";

import { useEffect, useState } from "react";

type Props = { items: readonly (readonly [string, string])[] };

/**
 * The case study's "On this page" list. It marks the section currently being read
 * (aria-current="location"). Without JavaScript it is a plain list of anchor links.
 */
export function TocNav({ items }: Props) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A section counts as "current" while it crosses the upper part of the screen.
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <div className="sticky top-24 py-14">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">On this page</p>
        <ol className="mt-4 space-y-1.5 border-l border-line text-sm">
          {items.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="-ml-px block border-l border-transparent py-0.5 pl-4 text-muted transition-colors hover:border-accent hover:text-fg aria-[current=location]:border-accent aria-[current=location]:text-fg"
              >
                {label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
