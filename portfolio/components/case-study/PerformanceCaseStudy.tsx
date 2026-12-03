import Link from "next/link";
import { Img } from "@/components/Img";
import { DataKinds, PsiReportCard } from "@/components/Psi";
import { Section } from "@/components/Section";
import { TocNav } from "@/components/TocNav";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "@/components/icons";
import { projectPath } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";
import { coverShot, type PerformanceProject, type Project } from "@/lib/types";

/**
 * The case study for a redesign benchmarked against a real reference website.
 * The story: measured scoreboard first, then the audit, strategy, the new site, how the speed was achieved,
 * the raw PageSpeed evidence, tests and honest limitations.
 */
export function PerformanceCaseStudy({ p, others }: { p: PerformanceProject; others: Project[] }) {
  const sections = [
    ["overview", "Overview"],
    ["reference", "Reference audit"],
    ["strategy", "Redesign strategy"],
    ["comparison", "Before and after"],
    ["features", "Key improvements"],
    ["performance", "How it is fast"],
    ["pagespeed", "PageSpeed Insights"],
    ["technologies", "Technologies"],
    ["testing", "Testing results"],
    ["limitations", "Limitations"],
    ["links", "Live site and code"],
  ] as const;
  const toc = [["scoreboard", "The result"] as const, ...sections];
  const eyebrow = (id: string) => {
    const i = sections.findIndex(([s]) => s === id);
    return `${String(i + 1).padStart(2, "0")} · ${sections[i][1]}`;
  };
  const host = p.links.reference.replace(/^https:\/\/|\/$/g, "");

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

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={p.links.live} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90" rel="noopener">
              Visit the redesign <ArrowUpRight />
            </a>
            <a href={p.links.repo} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-medium hover:border-accent" rel="noopener">
              <Github /> Source code
            </a>
          </div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", p.role],
              ["Type", p.kind],
              ["Stack", p.stack],
              ["Benchmark", `${host} (real site, not affiliated)`],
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
        <TocNav items={toc} />

        <div className="min-w-0">
          <Section id="scoreboard" eyebrow="The result" title="Same look, measured side by side" intro={p.scoreboard.intro}>
            <ul className="grid gap-4 sm:grid-cols-3">
              {p.highlights.map((h) => (
                <li key={h.label} className="card p-5">
                  <p className="font-display text-3xl font-semibold text-after">{h.value}</p>
                  <p className="mt-2 text-sm text-muted">{h.label}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="PageSpeed scoreboard">
              <table className="w-full min-w-[30rem] text-left text-[15px]">
                <caption className="sr-only">PageSpeed Insights results for the reference home page and the Kitaloop home page</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Measure</th>
                    <th scope="col" className="p-4 text-right font-mono text-xs uppercase tracking-wider text-before">Reference</th>
                    <th scope="col" className="p-4 text-right font-mono text-xs uppercase tracking-wider text-after">Redesign</th>
                  </tr>
                </thead>
                <tbody>
                  {p.scoreboard.rows.map((r) => (
                    <tr key={r.metric} className="border-t border-line">
                      <th scope="row" className="p-4 font-normal text-muted">{r.metric}</th>
                      <td className="p-4 text-right font-mono">{r.reference}</td>
                      <td className="p-4 text-right font-mono font-semibold text-after">{r.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <figure className="card p-4">
                <Img shot={p.cover.reference} sizes="(min-width: 1216px) 400px, (min-width: 768px) 40vw, calc(100vw - 4.5rem)" priority />
                <figcaption className="mt-3 text-sm text-muted"><span className="font-mono text-before">REFERENCE</span> · {host}, captured 3 Dec 2026</figcaption>
              </figure>
              <figure className="card p-4">
                <Img shot={p.cover.after} sizes="(min-width: 1216px) 400px, (min-width: 768px) 40vw, calc(100vw - 4.5rem)" priority />
                <figcaption className="mt-3 text-sm text-muted"><span className="font-mono text-after">REDESIGN</span> · Kitaloop (fictional brand)</figcaption>
              </figure>
            </div>
          </Section>

          <Section id="overview" eyebrow={eyebrow("overview")} title="Project overview" className="border-t border-line">
            <div className="prose-muted max-w-3xl text-lg text-muted">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
          </Section>

          <Section id="reference" eyebrow={eyebrow("reference")} title="What the reference site does well, and where it struggles" intro={p.reference.intro} className="border-t border-line">
            <p className="max-w-3xl text-[15px] text-muted"><span className="font-semibold text-fg">Built with: </span>{p.reference.stack}</p>
            <div className="mt-6 card p-5">
              <h3 className="text-lg font-semibold">Worth keeping</h3>
              <ul className="mt-3 grid gap-2 text-muted sm:grid-cols-2">
                {p.reference.works.map((w) => <li key={w} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{w}</li>)}
              </ul>
            </div>
            <h3 className="mt-10 text-xl font-semibold">Problems found in the audit</h3>
            <ol className="mt-4 space-y-4">
              {p.reference.findings.map((f, i) => (
                <li key={f.title} className={`card p-5 ${f.shot ? "grid gap-5 sm:grid-cols-[1fr_12rem] sm:items-start" : ""}`}>
                  <div>
                    <p className="font-mono text-sm text-before">Problem {i + 1}</p>
                    <h4 className="mt-1 text-lg font-semibold">{f.title}</h4>
                    <p className="mt-2 text-muted">{f.text}</p>
                  </div>
                  {f.shot && <Img shot={f.shot} sizes="192px" className="shot mx-auto max-w-[12rem] rounded-xl" />}
                </li>
              ))}
            </ol>
          </Section>

          <Section id="strategy" eyebrow={eyebrow("strategy")} title="Redesign strategy" className="border-t border-line">
            <div className="grid gap-4 md:grid-cols-3">
              {p.strategy.map((s) => (
                <div key={s.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <ul className="mt-3 space-y-2 text-muted">{s.points.map((pt) => <li key={pt} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{pt}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="mt-6 card p-5">
              <h3 className="text-lg font-semibold">Palette and type</h3>
              <ul className="mt-4 flex flex-wrap gap-4" aria-label="Colour palette">
                {p.palette.map((c) => (
                  <li key={c.hex} className="flex items-center gap-3">
                    <span aria-hidden className="size-10 rounded-lg border border-line-strong" style={{ background: c.hex }} />
                    <span className="text-sm"><span className="block">{c.name}</span><span className="font-mono text-muted">{c.hex}</span></span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted">{p.type} Illustrations and icons are original SVG; photos are licensed from Unsplash.</p>
            </div>
          </Section>

          <Section id="comparison" eyebrow={eyebrow("comparison")} title="Reference vs redesign" intro="Real screenshots. The reference site was captured on 3 December 2026; the redesign from its production build." className="border-t border-line">
            <div className="space-y-8">
              {p.comparisons.map((c) => (
                <article key={c.label} className="card p-5 sm:p-6">
                  <h3 className="text-lg font-semibold">{c.label}</h3>
                  <p className="mt-1 text-muted">{c.note}</p>
                  <div className={`mt-5 grid gap-5 ${c.phone ? "grid-cols-2 sm:mx-auto sm:max-w-xl" : "md:grid-cols-2"}`}>
                    {(["reference", "after"] as const).map((side) => (
                      <figure key={side}>
                        <figcaption className={`mb-2 font-mono text-xs font-semibold tracking-wider ${side === "after" ? "text-after" : "text-before"}`}>{side === "after" ? "REDESIGN" : "REFERENCE"}</figcaption>
                        <Img shot={c[side]} sizes={c.phone ? "(min-width: 640px) 270px, 42vw" : "(min-width: 1216px) 400px, (min-width: 768px) 40vw, calc(100vw - 5rem)"} className={`shot ${c.phone ? "rounded-xl" : ""}`} />
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="features" eyebrow={eyebrow("features")} title="Key improvements" intro="Each feature works on the live site." className="border-t border-line">
            <div className="space-y-6">
              {p.features.map((f) => (
                <article key={f.title} className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_1.7fr] md:items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-muted">{f.text}</p>
                  </div>
                  {f.shot && <Img shot={f.shot} sizes={f.phone ? "300px" : "(min-width: 1024px) 560px, calc(100vw - 5rem)"} className={`shot ${f.phone ? "mx-auto max-w-[300px] rounded-xl" : ""}`} />}
                </article>
              ))}
            </div>
            <a href={p.links.live} className="mt-8 inline-flex items-center gap-2 font-medium text-accent hover:underline" rel="noopener">
              Try the estimator and booking flow <ArrowUpRight />
            </a>
          </Section>

          <Section id="performance" eyebrow={eyebrow("performance")} title="How the redesign stays fast" className="border-t border-line">
            <div className="grid gap-4 md:grid-cols-2">
              {p.techniques.map((t) => (
                <div key={t.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{t.title}</h3>
                  <p className="mt-2 text-muted">{t.text}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-xl font-semibold">Page weight, home page</h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Page weight table">
              <table className="w-full min-w-[30rem] text-left text-[15px]">
                <caption className="sr-only">What each home page loads</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Loaded</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-before">Reference</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-after">Redesign</th>
                  </tr>
                </thead>
                <tbody>
                  {p.scoreboard.weight.map((r) => (
                    <tr key={r.metric} className="border-t border-line">
                      <th scope="row" className="p-4 font-normal text-muted">{r.metric}</th>
                      <td className="p-4">{r.reference}</td>
                      <td className="p-4">{r.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="pagespeed" eyebrow={eyebrow("pagespeed")} title="Google PageSpeed Insights" intro={p.psi.intro} className="border-t border-line">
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
          </Section>

          <Section id="technologies" eyebrow={eyebrow("technologies")} title="Technologies used" intro="No framework, database, paid services or secret keys." className="border-t border-line">
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Technologies table">
              <table className="w-full min-w-[30rem] text-left text-[15px]">
                <caption className="sr-only">Technologies used in the Kitaloop redesign</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Area</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Used</th>
                  </tr>
                </thead>
                <tbody>
                  {p.technologies.map((t) => (
                    <tr key={t.area} className="border-t border-line">
                      <th scope="row" className="p-4 font-medium">{t.area}</th>
                      <td className="p-4 text-muted">{t.used}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="testing" eyebrow={eyebrow("testing")} title="Tested, not assumed" intro={p.testing.date} className="border-t border-line">
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Test results table">
              <table className="w-full min-w-[34rem] text-left text-[15px]">
                <caption className="sr-only">Checks and their results</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Check</th>
                    <th scope="col" className="p-4 text-right font-mono text-xs uppercase tracking-wider text-muted">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {p.testing.rows.map((r) => (
                    <tr key={r.check} className="border-t border-line">
                      <td className="p-4 text-muted">{r.check}</td>
                      <td className="p-4 text-right font-mono">{r.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Checks on the live site</h3>
                <ul className="mt-3 space-y-2 text-muted">{p.testing.live.map((l) => <li key={l} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{l}</li>)}</ul>
              </div>
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Not yet tested</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{p.testing.notTested.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            </div>
          </Section>

          <Section id="limitations" eyebrow={eyebrow("limitations")} title="What this concept does not do" className="border-t border-line">
            <ul className="max-w-3xl space-y-3 rounded-xl border border-field/40 bg-field/[0.06] p-5 text-[15px] text-fg">
              {p.limitations.map((l) => <li key={l} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-field" />{l}</li>)}
            </ul>
          </Section>

          <Section id="links" eyebrow={eyebrow("links")} title="See it yourself" className="border-t border-line">
            <div className="card p-6 sm:p-8">
              <dl className="grid gap-5 md:grid-cols-3">
                <div><dt className="font-mono text-xs uppercase tracking-wider text-after">Live redesign</dt><dd className="mt-1 break-all"><a href={p.links.live} className="text-accent underline" rel="noopener">{p.links.live}</a></dd></div>
                <div><dt className="font-mono text-xs uppercase tracking-wider text-muted">GitHub repository</dt><dd className="mt-1 break-all"><a href={p.links.repo} className="text-accent underline" rel="noopener">{p.links.repo.replace("https://", "")}</a></dd></div>
                <div><dt className="font-mono text-xs uppercase tracking-wider text-before">Reference site</dt><dd className="mt-1 break-all"><a href={p.links.reference} className="text-accent underline" rel="noopener nofollow">{host}</a></dd></div>
              </dl>
              <p className="mt-6 text-sm text-muted">The reference site belongs to a real company and is linked for comparison only.</p>
            </div>
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-line-strong bg-panel p-6 sm:p-8">
              <div aria-hidden className="cta-glow pointer-events-none absolute inset-0" />
              <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-2xl font-semibold">Is your website slower than it looks?</p>
                  <p className="mt-2 text-muted">
                    Tell me about your site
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
                  <div className="w-36 shrink-0 sm:w-44"><Img shot={coverShot(o)} sizes="176px" /></div>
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
