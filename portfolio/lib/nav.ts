// Main navigation, shared by the header, the mobile menu and the footer.
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** True when `href` is the current page or a section of it (case studies count as Work). */
export function isCurrent(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/work") return pathname === "/work" || pathname.startsWith("/projects/");
  return pathname === href || pathname.startsWith(`${href}/`);
}
