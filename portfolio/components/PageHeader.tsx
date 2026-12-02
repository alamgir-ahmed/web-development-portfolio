import type { ReactNode } from "react";

type Props = { eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode; id?: string };

/** The top section of an inner page (Work, Contact): same grid and glow as the Home hero. */
export function PageHeader({ eyebrow, title, intro, children, id = "page-title" }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div className="container-page relative py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={id} className="mt-5 max-w-4xl text-[2.5rem] font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{intro}</div>}
        {children}
      </div>
    </header>
  );
}
