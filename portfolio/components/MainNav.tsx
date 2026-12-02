"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { isCurrent, mainNav } from "@/lib/nav";

/**
 * Main navigation. From 640px the links sit in the header; below that a Menu button
 * opens a panel. The panel closes with Escape (focus returns to the button), when a link
 * is chosen, or when the page changes.
 */
export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Close the menu after any navigation (including Back/Forward), by comparing during render.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (n: (typeof mainNav)[number], mobile: boolean) => {
    const current = isCurrent(n.href, pathname);
    return (
      <Link
        href={n.href}
        aria-current={current ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={
          mobile
            ? "block rounded-lg px-4 py-3 text-lg text-muted transition-colors hover:bg-panel hover:text-fg aria-[current=page]:text-fg aria-[current=page]:bg-panel"
            : "relative rounded-md px-3 py-2 text-muted transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-px aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-accent"
        }
      >
        {n.label}
      </Link>
    );
  };

  return (
    <nav aria-label="Main">
      <ul className="hidden items-center gap-1 text-[15px] sm:flex md:gap-2">
        {mainNav.map((n) => (
          <li key={n.href}>{link(n, false)}</li>
        ))}
      </ul>

      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[15px] font-medium sm:hidden"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        Menu
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-ink shadow-2xl shadow-black/60 sm:hidden"
      >
        <ul className="container-page space-y-1 py-4">
          {mainNav.map((n) => (
            <li key={n.href}>{link(n, true)}</li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
