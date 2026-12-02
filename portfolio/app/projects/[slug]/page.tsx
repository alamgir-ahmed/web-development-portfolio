import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparisonViewer } from "@/components/ComparisonViewer";
import { Img } from "@/components/Img";
import { DataKinds, PsiReportCard } from "@/components/Psi";
import { Section } from "@/components/Section";
import { TocNav } from "@/components/TocNav";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github, MapPin } from "@/components/icons";
import { getProject, publishedProjects, projectPath } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";
import type { Project, Shot } from "@/lib/types";
import { variants } from "@/lib/image";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title}: ${p.kind}`,
    description: `${p.summary} Live demos, code and PageSpeed results.`,
    alternates: { canonical: projectPath(p) },
  };
}

const toc = [
  ["compare", "Before / After"],
  ["overview", "Overview"],
  ["audience", "Business and audience"],
  ["reference", "Reference analysis"],
  ["before", "BEFORE website"],
  ["problems", "Problems identified"],
  ["strategy", "Design strategy"],
  ["after", "AFTER website"],
  ["improvements", "Key improvements"],
  ["technologies", "Technologies"],
  ["testing", "Testing results"],
  ["pagespeed", "PageSpeed Insights"],
  ["links", "Live demos and code"],
] as const;

/** Shows a screenshot no larger than 1.5× its real on-screen size, so small crops stay sharp and readable. */
function ShotAtSize({ shot }: { shot: Shot }) {
  const largest = variants(shot.asset).at(-1)!;
  const max = Math.round(largest.width * 0.75);
  return (
    <div style={{ maxWidth: max }}>
      <Img shot={shot} sizes={`(min-width: 1024px) min(${max}px, 900px), calc(100vw - 5rem)`} />
      <a href={largest.src} className="mt-2 inline-block text-sm text-muted underline hover:text-fg">
        Open full size<span className="sr-only">: {shot.alt}</span>
      </a>
    </div>
  );
}

function DemoLinks({ p, compact = false }: { p: Project; compact?: boolean }) {
  const cls = compact ? "px-4 py-2 text-sm" : "px-5 py-3";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={p.links.after} className={`inline-flex items-center gap-2 rounded-full bg-accent font-medium text-accent-ink hover:opacity-90 ${cls}`} rel="noopener">
        AFTER live demo <ArrowUpRight />
      </a>
      <a href={p.links.before} className={`inline-flex items-center gap-2 rounded-full border border-line-strong font-medium hover:border-before ${cls}`} rel="noopener">
        BEFORE live demo <ArrowUpRight />
      </a>
      <a href={p.links.repo} className={`inline-flex items-center gap-2 rounded-full border border-line-strong font-medium hover:border-accent ${cls}`} rel="noopener">
        <Github /> Source code
      </a>
    </div>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const psiMobilePerf = p.psi.reports.map((r) => r.mobile.scores.performance);
  const others = publishedProjects.filter((o) => o.slug !== p.slug).slice(0, 2);

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div className="container-page relative py-12 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-muted">
              <li><Link href="/work" className="inline-flex items-center gap-1.5 hover:text-fg"><ArrowLeft /> All work</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">Case study {p.number}</li>
            </ol>
          </nav>
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">Case study {p.number}</span> · {p.category} · {p.sector} · {p.year}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.04] md:text-6xl lg:text-7xl">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-xl text-muted">{p.tagline}</p>

          <p className="mt-6 max-w-3xl rounded-xl border border-field/40 bg-field/[0.07] p-4 text-[15px] text-fg">
            <span className="font-semibold text-field">Self-initiated conceptual project. </span>
            {p.disclosure.replace(/^Self-initiated conceptual project\.\s*/, "")}
          </p>

          <div className="mt-8"><DemoLinks p={p} /></div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", p.role],
              ["Type", p.kind],
              ["Stack", p.stack],
              ["Results", `${p.testing.total.replace(" passed", "")} automated checks · PSI mobile Performance ${Math.min(...psiMobilePerf)}–${Math.max(...psiMobilePerf)}`],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink/90 p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-2 text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page lg:grid lg:grid-cols-[13rem_1fr] lg:gap-12">
        {/* Contents (highlights the section being read) */}
        <TocNav items={toc} />

        <div className="min-w-0">
          <Section
            id="compare"
            eyebrow="Before / After"
            title="See the redesign"
            intro="Genuine screenshots of both live versions, taken in the same browser window. Choose a page, then drag the handle to compare."
          >
            <ComparisonViewer items={p.comparisons} />

            <h3 className="mt-14 text-2xl font-semibold">On a phone</h3>
            <p className="mt-2 text-muted">Both screenshots of each pair use the same emulated phone: 390 × 844 CSS pixels.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {p.mobileComparisons.map((m) => (
                <figure key={m.id} className="card p-4 sm:p-5">
                  <figcaption className="mb-4 font-semibold">{m.label}</figcaption>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {(["before", "after"] as const).map((side) => (
                      <div key={side}>
                        <p className={`mb-2 font-mono text-xs font-semibold tracking-wider ${side === "before" ? "text-before" : "text-after"}`}>{side.toUpperCase()}</p>
                        <Img shot={m[side].shot} sizes="(min-width: 1024px) 200px, (min-width: 768px) 22vw, 42vw" className="shot rounded-xl" />
                        <p className="mt-2 text-sm text-muted">{m[side].note}</p>
                      </div>
                    ))}
                  </div>
                </figure>
              ))}
            </div>
          </Section>

          <Section id="overview" eyebrow="01 · Overview" title="Project overview" className="border-t border-line">
            <div className="prose-muted max-w-3xl text-lg text-muted">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
          </Section>

          <Section id="audience" eyebrow="02 · Business and audience" title="Who the site is for" intro={p.audience.business} className="border-t border-line">
            <div className="grid gap-4 md:grid-cols-3">
              {p.audience.who.map((w) => (
                <div key={w.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-muted">{w.text}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-xl font-semibold">What these visitors need</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.audience.needs.map((n) => (
                <li key={n} className="flex gap-2 text-muted"><Check className="mt-1 shrink-0 text-accent" />{n}</li>
              ))}
            </ul>
          </Section>

          <Section id="reference" eyebrow="03 · Reference analysis" title="What a real portal gets wrong" intro={p.reference.intro} className="border-t border-line">
            <ul className="mb-8 flex flex-wrap gap-2">
              {p.reference.scope.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}
            </ul>
            <dl className="grid gap-4 md:grid-cols-2">
              {p.reference.findings.map((f) => (
                <div key={f.title} className="card p-5">
                  <dt className="font-semibold">{f.title}</dt>
                  <dd className="mt-2 text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="before" eyebrow="04 · BEFORE website" title="A working, deliberately dated baseline" intro={p.beforeSite.text} className="border-t border-line">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              <Img shot={p.comparisons[0].before.shot} sizes="(min-width: 1024px) 560px, calc(100vw - 2.5rem)" />
              <div>
                <h3 className="text-lg font-semibold">What works on the BEFORE site</h3>
                <ul className="mt-4 space-y-2 text-muted">
                  {p.beforeSite.works.map((w) => <li key={w} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{w}</li>)}
                </ul>
                <a href={p.links.before} className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline" rel="noopener">
                  Explore the BEFORE site <ArrowUpRight />
                </a>
              </div>
            </div>
          </Section>

          <Section id="problems" eyebrow="05 · Problems identified" title="Seven problems to solve" className="border-t border-line">
            <ol className="grid gap-4 md:grid-cols-2">
              {p.problems.map((pr) => (
                <li key={pr.number} className="card p-5">
                  <p className="font-mono text-sm text-before">Problem {pr.number}</p>
                  <h3 className="mt-1 text-lg font-semibold">{pr.title}</h3>
                  <p className="mt-2 text-muted">{pr.why}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="strategy" eyebrow="06 · Design strategy" title="A calm, trustworthy adviser, not a crowded portal" className="border-t border-line">
            <div className="grid gap-4 md:grid-cols-2">
              {p.strategy.map((s) => (
                <div key={s.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <ul className="mt-3 space-y-2 text-muted">{s.points.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="mt-8 card p-5">
              <h3 className="text-lg font-semibold">The AFTER site&apos;s design system</h3>
              <ul className="mt-4 flex flex-wrap gap-4" aria-label="Colour palette">
                {p.palette.map((c) => (
                  <li key={c.hex} className="flex items-center gap-3">
                    <span aria-hidden className="size-10 rounded-lg border border-line-strong" style={{ background: c.hex }} />
                    <span className="text-sm"><span className="block">{c.name}</span><span className="font-mono text-muted">{c.hex}</span></span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted">{p.type} All text colour pairs meet WCAG AA contrast.</p>
            </div>
          </Section>

          <Section id="after" eyebrow="07 · AFTER website" title="The redesign" intro={p.afterSite.text} className="border-t border-line">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              <Img shot={p.comparisons[0].after.shot} sizes="(min-width: 1024px) 560px, calc(100vw - 2.5rem)" />
              <div>
                <h3 className="text-lg font-semibold">Pages</h3>
                <ul className="mt-4 space-y-2 text-muted">
                  {p.afterSite.pages.map((w) => <li key={w} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{w}</li>)}
                </ul>
                <a href={p.links.after} className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline" rel="noopener">
                  Explore the AFTER site <ArrowUpRight />
                </a>
              </div>
            </div>
          </Section>

          <Section id="improvements" eyebrow="08 · Key improvements" title="Problem → solution" intro="Each problem with the screen that shows it and the screen that fixes it." className="border-t border-line">
            <div className="space-y-6">
              {p.problems.map((pr) => (
                <article key={pr.number} className="card p-5 sm:p-6" aria-labelledby={`fix-${pr.number}`}>
                  <p className="font-mono text-sm text-before">Problem {pr.number}</p>
                  <h3 id={`fix-${pr.number}`} className="mt-1 text-xl font-semibold">{pr.title}</h3>
                  <p className="mt-2 text-muted"><span className="font-semibold text-after">Solution: </span>{pr.solution}</p>
                  {pr.seeAlso ? (
                    <p className="mt-4 text-sm text-muted">
                      Shown in the <a href="#compare" className="text-accent underline">{pr.seeAlso.toLowerCase()}</a> above.
                    </p>
                  ) : (
                    <div className="mt-6 space-y-6">
                      <figure>
                        <figcaption className="mb-2 font-mono text-xs font-semibold tracking-wider text-before">BEFORE</figcaption>
                        {pr.before ? (
                          <ShotAtSize shot={pr.before} />
                        ) : (
                          <p className="rounded-lg border-2 border-dashed border-before/40 bg-before/[0.05] p-6 text-center text-[15px] text-fg">{pr.beforeMissing}</p>
                        )}
                      </figure>
                      {pr.after && (
                        <figure>
                          <figcaption className="mb-2 font-mono text-xs font-semibold tracking-wider text-after">AFTER</figcaption>
                          <div className="space-y-4">
                            {pr.afterExtra && <ShotAtSize shot={pr.afterExtra} />}
                            <ShotAtSize shot={pr.after} />
                          </div>
                        </figure>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <h3 className="mt-16 text-2xl font-semibold">Feature highlights</h3>
            <div className="mt-6 space-y-6">
              {p.features.map((f) => (
                <article key={f.title} className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_1.7fr] md:items-start">
                  <div>
                    <h4 className="text-lg font-semibold">{f.title}</h4>
                    <p className="mt-2 text-muted">{f.text}</p>
                    {f.links && (
                      <ul className="mt-5 space-y-2">
                        {f.links.map((l) => (
                          <li key={l.href}>
                            <a href={l.href} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline" rel="noopener">{l.label} <ArrowUpRight /></a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {f.shot && (
                    <Img shot={f.shot} sizes="(min-width: 1024px) 560px, calc(100vw - 5rem)" className={`shot ${f.phone ? "mx-auto max-w-[300px] rounded-xl" : ""}`} />
                  )}
                  {f.verified && (
                    <div className="rounded-lg border border-line bg-panel-2 p-5">
                      <MapPin className="text-accent" />
                      <p className="mt-3 text-[15px] text-muted">{f.verified}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <h3 className="mt-16 text-2xl font-semibold">Behind the scenes</h3>
            <dl className="mt-6 grid gap-4 md:grid-cols-2">
              {p.behindTheScenes.map((b) => (
                <div key={b.title} className="card p-5">
                  <dt className="font-semibold">{b.title}</dt>
                  <dd className="mt-2 text-muted">{b.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="technologies" eyebrow="09 · Technologies" title="Technologies used" intro="No database, paid services or secret keys are needed." className="border-t border-line">
            {/* tabIndex lets keyboard users scroll the table sideways on narrow screens */}
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Technologies table">
              <table className="w-full min-w-[34rem] text-left text-[15px]">
                <caption className="sr-only">Technologies used in the BEFORE and AFTER websites</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Area</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-before">BEFORE</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-after">AFTER</th>
                  </tr>
                </thead>
                <tbody>
                  {p.technologies.map((t) => (
                    <tr key={t.area} className="border-t border-line">
                      <th scope="row" className="p-4 font-medium">{t.area}</th>
                      <td className="p-4 text-muted">{t.before}</td>
                      <td className="p-4">{t.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="testing" eyebrow="10 · Testing results" title="Tested, not assumed" intro={p.testing.date} className="border-t border-line">
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Test results table">
              <table className="w-full min-w-[34rem] text-left text-[15px]">
                <caption className="sr-only">Automated test suites and results</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Suite</th>
                    <th scope="col" className="p-4 text-right font-mono text-xs uppercase tracking-wider text-muted">Checks</th>
                  </tr>
                </thead>
                <tbody>
                  {p.testing.suites.map((s) => (
                    <tr key={s.name} className="border-t border-line">
                      <td className="p-4 text-muted">{s.name}</td>
                      <td className="p-4 text-right font-mono">{s.checks}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-line-strong bg-panel-2">
                    <th scope="row" className="p-4 text-left font-semibold">Total</th>
                    <td className="p-4 text-right font-mono font-semibold text-after">{p.testing.total}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-muted">{p.testing.extra}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Checks on the live AFTER site</h3>
                <ul className="mt-3 space-y-2 text-muted">{p.testing.live.map((l) => <li key={l} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{l}</li>)}</ul>
              </div>
              <div className="card p-5">
                <h3 className="text-lg font-semibold">A bug the live testing caught</h3>
                <p className="mt-3 text-muted">{p.testing.caughtBug}</p>
              </div>
            </div>
            <p className="mt-6 rounded-xl border border-line p-4 text-[15px] text-muted">
              <span className="font-semibold text-fg">Not yet tested: </span>{p.testing.notTested}
            </p>
          </Section>

          <Section id="pagespeed" eyebrow="11 · Performance evidence" title="Google PageSpeed Insights" intro={p.psi.intro} className="border-t border-line">
            <DataKinds fieldData={p.psi.fieldData} />
            <div className="mt-8 space-y-8">
              {p.psi.reports.map((r) => <PsiReportCard key={r.reportUrl} report={r} />)}
            </div>
            <div className="mt-8 rounded-xl border border-field/40 bg-field/[0.06] p-5">
              <h3 className="font-semibold text-field">Disclosures</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] text-fg">
                {p.psi.disclosures.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
            <p className="mt-6 text-muted">{p.psi.beforeComparison}</p>
          </Section>

          <Section id="links" eyebrow="12 · Live demos and code" title="Try it yourself" className="border-t border-line">
            <div className="card p-6 sm:p-8">
              <dl className="grid gap-5 md:grid-cols-3">
                <div><dt className="font-mono text-xs uppercase tracking-wider text-after">AFTER (redesign)</dt><dd className="mt-1 break-all"><a href={p.links.after} className="text-accent underline" rel="noopener">{p.links.after}</a></dd></div>
                <div><dt className="font-mono text-xs uppercase tracking-wider text-before">BEFORE (conceptual baseline)</dt><dd className="mt-1 break-all"><a href={p.links.before} className="text-accent underline" rel="noopener">{p.links.before}</a></dd></div>
                <div><dt className="font-mono text-xs uppercase tracking-wider text-muted">GitHub repository</dt><dd className="mt-1 break-all"><a href={p.links.repo} className="text-accent underline" rel="noopener">{p.links.repo.replace("https://", "")}</a></dd></div>
              </dl>
              <p className="mt-6 text-sm text-muted">Both sites are labelled as fictional on every page. Each site folder in the repository has its own README with setup steps.</p>
            </div>
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-line-strong bg-panel p-6 sm:p-8">
              <div aria-hidden className="cta-glow pointer-events-none absolute inset-0" />
              <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-2xl font-semibold">Want a redesign like this for your own website?</p>
                  <p className="mt-2 text-muted">
                    Tell me about your project
                    {hasUpwork && (
                      <>
                        , or{" "}
                        <a href={site.upworkUrl} className="text-fg underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent" rel="noopener">message me on Upwork</a>
                      </>
                    )}
                    .
                  </p>
                </div>
                <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink hover:opacity-90">
                  Start a project <ArrowRight />
                </Link>
              </div>
            </div>
          </Section>
        </div>
      </div>

      {/* More work: other published projects, or a link to the Work page while there is only one. */}
      <nav aria-labelledby="more-work-title" className="container-page mt-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <h2 id="more-work-title" className="text-xl font-semibold md:text-2xl">{others.length ? "More case studies" : "More work"}</h2>
          <Link href="/work" className="group inline-flex items-center gap-2 font-medium underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-accent">
            View all projects <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>
        {others.length > 0 && (
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={projectPath(o)} className="card group flex items-center gap-5 p-4 transition-colors hover:border-line-strong">
                  <div className="w-36 shrink-0 sm:w-44"><Img shot={o.cover.after} sizes="176px" /></div>
                  <div>
                    <p className="font-mono text-xs text-muted"><span className="text-accent">{o.number}</span> · {o.category}</p>
                    <p className="mt-1 text-lg font-semibold">{o.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </article>
  );
}
