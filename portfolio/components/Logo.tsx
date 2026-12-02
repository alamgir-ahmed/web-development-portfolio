import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 rounded-md">
      <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-accent font-display text-[15px] font-bold text-accent-ink transition-transform group-hover:-rotate-6 motion-reduce:transition-none">
        AA
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[17px] font-semibold tracking-tight">{site.name}</span>
        <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{site.role}</span>
        <span className="sr-only">, home page</span>
      </span>
    </Link>
  );
}
