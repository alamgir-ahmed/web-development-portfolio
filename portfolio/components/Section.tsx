import type { ReactNode } from "react";

type Props = { id: string; eyebrow: string; title: string; intro?: ReactNode; children: ReactNode; className?: string };

/** A titled page section. The id is used by the case-study contents list. */
export function Section({ id, eyebrow, title, intro, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-14 md:py-20 ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold md:text-4xl">{title}</h2>
      {intro && <div className="mt-4 max-w-3xl text-lg text-muted">{intro}</div>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
