"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { PreferenceControls } from "@/components/PreferenceControls";
import { useSavedIds } from "@/lib/saved";
import { mainNav, savedNav } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Sticky site header with desktop navigation and an accessible mobile menu. */
export function SiteHeader() {
  const pathname = usePathname();
  const savedCount = useSavedIds().length;
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While open: Escape closes, the page behind cannot scroll, focus moves into the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const linkClass = (href: string) =>
    `rounded-md px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
      isActive(pathname, href) ? "text-terracotta" : "text-ink hover:text-terracotta"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-5 sm:px-8 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass(item.href)} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden xl:block">
            <PreferenceControls idPrefix="header" />
          </div>
          <Link
            href={savedNav.href}
            className="hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta sm:inline-flex"
            aria-current={isActive(pathname, savedNav.href) ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
            </svg>
            {savedNav.label}
            {savedCount > 0 && (
              <span className="rounded-full bg-terracotta px-2 py-0.5 text-xs font-bold text-white">
                {savedCount}
                <span className="sr-only"> saved {savedCount === 1 ? "home" : "homes"}</span>
              </span>
            )}
          </Link>

          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={panelRef} className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-site px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {[...mainNav, savedNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-md px-2 py-3 text-lg font-semibold ${
                      isActive(pathname, item.href) ? "text-terracotta" : "text-ink"
                    }`}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    onClick={() => close(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-line pt-4">
              <PreferenceControls idPrefix="mobile" stacked />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
