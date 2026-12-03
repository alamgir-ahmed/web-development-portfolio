import Link from "next/link";
import { Img } from "@/components/Img";
import { DataKinds, PsiReportCard } from "@/components/Psi";
import { Section } from "@/components/Section";
import { TocNav } from "@/components/TocNav";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "@/components/icons";
import { projectPath } from "@/lib/projects";
import { hasUpwork, site } from "@/lib/site";
import { coverShot, type ProductProject, type Project } from "@/lib/types";

/**
 * The case study for an original product (no BEFORE/AFTER). It tells the story from idea to tested release:
 * problem, research, scope, design, product tour, architecture, fixes, tests, limitations and links.
 */
export function ProductCaseStudy({ p, others }: { p: ProductProject; others: Project[] }) {
  // Numbered sections; the PageSpeed section only exists once live reports have been recorded.
  const sections = [
    ["overview", "Overview"],
    ["problem", "Problem and audience"],
    ["research", "Market research"],
    ["scope", "Scope and journey"],
    ["design", "Design system"],
    ["tour", "Product tour"],
    ["architecture", "Architecture"],
    ["fixes", "Found and fixed"],
    ["technologies", "Technologies"],
    ["testing", "Testing results"],
    ...(p.psi ? [["pagespeed", "PageSpeed Insights"] as const] : []),
    ["limitations", "Limitations"],
    ["links", "Live app and code"],
  ] as const;
  const toc = [["product", "The product"] as const, ...sections];
  const eyebrow = (id: string) => {
    const i = sections.findIndex(([s]) => s === id);
    return `${String(i + 1).padStart(2, "0")} · ${sections[i][1]}`;
  };
  const e2e = p.testing.rows.find((r) => r.check.startsWith("End-to-end"))?.result.replace(" passed", "");
  // Template wording. Projects can override any of it with `copy`; the defaults are Morrow's original text.
  const c = {
    demoLabel: "Browser-only demo. ",
    results: `${e2e} automated browser checks · local Lighthouse 100 in all four categories`,
    productTitle: "One calm loop: create, share, review",
    mainCaption: "Landing page, desktop",
    mobileCaption: "Inline validation on a phone",
    designTitle: "An original, quietly optimistic identity",
    fixesTitle: "Tested in a real browser, then fixed",
    technologiesIntro: "No framework, database, paid services or secret keys are needed.",
    linksNote: "Everything you create in the live app stays in your own browser. Use example data only.",
    ...p.copy,
  };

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
          <p className="mt-3 max-w-3xl rounded-xl border border-line-strong bg-panel/60 p-4 text-[15px] text-fg">
            <span className="font-semibold">{c.demoLabel}</span>
            {p.demoNotice.replace(/^Morrow is a browser-only demo\.\s*/, "")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={p.links.live} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-accent-ink hover:opacity-90" rel="noopener">
              Try the live app <ArrowUpRight />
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
              ["Results", c.results],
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
          <Section
            id="product"
            eyebrow="The product"
            title={c.productTitle}
            intro="Genuine screenshots of the running app on a desktop browser and an emulated phone (390 × 844 CSS pixels)."
          >
            <div className="grid gap-6 md:grid-cols-[1fr_15rem] md:items-start">
              <figure className="card p-4 sm:p-5">
                <Img shot={p.cover.main} sizes="(min-width: 1216px) 640px, (min-width: 768px) calc(100vw - 24rem), calc(100vw - 4.5rem)" priority />
                <figcaption className="mt-3 text-sm text-muted">{c.mainCaption}</figcaption>
              </figure>
              <figure className="card mx-auto w-full max-w-[15rem] p-4">
                <Img shot={p.cover.mobile} sizes="(min-width: 768px) 208px, 60vw" className="shot rounded-xl" />
                <figcaption className="mt-3 text-sm text-muted">{c.mobileCaption}</figcaption>
              </figure>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {p.highlights.map((h) => (
                <li key={h.label} className="card p-5">
                  <p className="font-display text-3xl font-semibold">{h.value}</p>
                  <p className="mt-2 text-sm text-muted">{h.label}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="overview" eyebrow={eyebrow("overview")} title="Project overview" className="border-t border-line">
            <div className="prose-muted max-w-3xl text-lg text-muted">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
          </Section>

          <Section id="problem" eyebrow={eyebrow("problem")} title="The problem and who it is for" intro={p.problem.statement} className="border-t border-line">
            <div className="grid gap-4 md:grid-cols-3">
              {p.problem.audience.map((w) => (
                <div key={w.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-muted">{w.text}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-xl font-semibold">What these users need</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.problem.needs.map((n) => (
                <li key={n} className="flex gap-2 text-muted"><Check className="mt-1 shrink-0 text-accent" />{n}</li>
              ))}
            </ul>
          </Section>

          <Section id="research" eyebrow={eyebrow("research")} title="What the category already does well" intro={p.research.intro} className="border-t border-line">
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Competitor research table">
              <table className="w-full min-w-[38rem] text-left text-[15px]">
                <caption className="sr-only">Publicly described strengths of three form builders, and the opportunity for Morrow</caption>
                <thead className="bg-panel-2">
                  <tr>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Product</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-muted">Publicly described strengths</th>
                    <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-after">Opportunity for Morrow</th>
                  </tr>
                </thead>
                <tbody>
                  {p.research.competitors.map((c) => (
                    <tr key={c.name} className="border-t border-line align-top">
                      <th scope="row" className="p-4 font-medium">{c.name}</th>
                      <td className="p-4 text-muted">{c.strengths}</td>
                      <td className="p-4">{c.opportunity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-3xl text-muted"><span className="font-semibold text-fg">Takeaway: </span>{p.research.takeaway}</p>
            <p className="mt-4 text-sm text-muted">
              Sources:{" "}
              {p.research.sources.map((s, i) => (
                <span key={s.href}>
                  {i > 0 && " · "}
                  <a href={s.href} className="underline hover:text-fg" rel="noopener">{s.label}</a>
                </span>
              ))}
            </p>
          </Section>

          <Section id="scope" eyebrow={eyebrow("scope")} title="A small product, complete end to end" className="border-t border-line">
            <h3 className="text-xl font-semibold">Main user journey</h3>
            <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              {p.scope.journey.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="rounded-full border border-line-strong px-3 py-1">{s}</span>
                  {i < p.scope.journey.length - 1 && <ArrowRight className="text-muted" />}
                </li>
              ))}
            </ol>
            <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="card p-5">
                <h3 className="text-lg font-semibold">In scope (built and tested)</h3>
                <ul className="mt-3 space-y-2 text-muted">
                  {p.scope.inScope.map((s) => <li key={s} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{s}</li>)}
                </ul>
              </div>
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Deliberately out of scope</h3>
                <p className="mt-3 text-muted">{p.scope.outOfScope}</p>
              </div>
            </div>
          </Section>

          <Section id="design" eyebrow={eyebrow("design")} title={c.designTitle} intro={p.design.voice} className="border-t border-line">
            <div className="card p-5">
              <h3 className="text-lg font-semibold">Colour palette</h3>
              <ul className="mt-4 flex flex-wrap gap-4" aria-label="Colour palette">
                {p.design.palette.map((c) => (
                  <li key={c.hex} className="flex items-center gap-3">
                    <span aria-hidden className="size-10 rounded-lg border border-line-strong" style={{ background: c.hex }} />
                    <span className="text-sm"><span className="block">{c.name}</span><span className="font-mono text-muted">{c.hex}</span></span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted">{p.design.type} Text colours were tuned to meet WCAG AA contrast.</p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.design.layout.map((l) => <li key={l} className="flex gap-2 text-muted"><Check className="mt-1 shrink-0 text-accent" />{l}</li>)}
            </ul>
          </Section>

          <Section id="tour" eyebrow={eyebrow("tour")} title="What you can do in the app" intro="Each feature below works in the live app. The screenshots were taken from the running build." className="border-t border-line">
            <div className="space-y-6">
              {p.tour.map((f) => (
                <article key={f.title} className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_1.7fr] md:items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-muted">{f.text}</p>
                  </div>
                  {f.shot && (
                    <Img shot={f.shot} sizes={f.phone ? "300px" : "(min-width: 1024px) 560px, calc(100vw - 5rem)"} className={`shot ${f.phone ? "mx-auto max-w-[300px] rounded-xl" : ""}`} />
                  )}
                </article>
              ))}
            </div>
            <a href={p.links.live} className="mt-8 inline-flex items-center gap-2 font-medium text-accent hover:underline" rel="noopener">
              Try it in the live app <ArrowUpRight />
            </a>
          </Section>

          <Section id="architecture" eyebrow={eyebrow("architecture")} title="How it is built" intro={p.architecture.intro} className="border-t border-line">
            <dl className="grid gap-4 md:grid-cols-2">
              {p.architecture.modules.map((m) => (
                <div key={m.name} className="card p-5">
                  <dt className="font-mono text-sm text-accent">{m.name}</dt>
                  <dd className="mt-2 text-muted">{m.role}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Data model</h3>
                <p className="mt-3 text-muted">{p.architecture.dataModel}</p>
              </div>
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Security basics</h3>
                <ul className="mt-3 space-y-2 text-muted">
                  {p.architecture.security.map((s) => <li key={s} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{s}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-6 rounded-xl border border-line p-4 text-[15px] text-muted">
              <span className="font-semibold text-fg">Path to a real product: </span>{p.architecture.productionPath}
            </p>
          </Section>

          <Section id="fixes" eyebrow={eyebrow("fixes")} title={c.fixesTitle} intro={p.continuation.intro} className="border-t border-line">
            <ol className="grid gap-4 md:grid-cols-2">
              {p.continuation.found.map((f, i) => (
                <li key={f.title} className="card p-5">
                  <p className="font-mono text-sm text-before">Bug {i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted"><span className="font-semibold text-after">Fix: </span>{f.fix}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-12 text-xl font-semibold">Found during my own QA</h3>
            <ul className="mt-4 space-y-2 text-muted">
              {p.continuation.ownQa.map((q) => <li key={q} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{q}</li>)}
            </ul>
          </Section>

          <Section id="technologies" eyebrow={eyebrow("technologies")} title="Technologies used" intro={c.technologiesIntro} className="border-t border-line">
            <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Technologies table">
              <table className="w-full min-w-[30rem] text-left text-[15px]">
                <caption className="sr-only">{`Technologies used in ${p.title}`}</caption>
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
                <h3 className="text-lg font-semibold">Checks on the live app</h3>
                <ul className="mt-3 space-y-2 text-muted">{p.testing.live.map((l) => <li key={l} className="flex gap-2"><Check className="mt-1 shrink-0 text-accent" />{l}</li>)}</ul>
              </div>
              <div className="card p-5">
                <h3 className="text-lg font-semibold">Not yet tested</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{p.testing.notTested.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            </div>
          </Section>

          {p.psi && (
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
          )}

          <Section id="limitations" eyebrow={eyebrow("limitations")} title="What this demo does not do" className="border-t border-line">
            <ul className="max-w-3xl space-y-3 rounded-xl border border-field/40 bg-field/[0.06] p-5 text-[15px] text-fg">
              {p.limitations.map((l) => <li key={l} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-field" />{l}</li>)}
            </ul>
          </Section>

          <Section id="links" eyebrow={eyebrow("links")} title="Try it yourself" className="border-t border-line">
            <div className="card p-6 sm:p-8">
              <dl className="grid gap-5 md:grid-cols-2">
                <div><dt className="font-mono text-xs uppercase tracking-wider text-after">Live app</dt><dd className="mt-1 break-all"><a href={p.links.live} className="text-accent underline" rel="noopener">{p.links.live}</a></dd></div>
                <div><dt className="font-mono text-xs uppercase tracking-wider text-muted">GitHub repository</dt><dd className="mt-1 break-all"><a href={p.links.repo} className="text-accent underline" rel="noopener">{p.links.repo.replace("https://", "")}</a></dd></div>
              </dl>
              <p className="mt-6 text-sm text-muted">{c.linksNote}</p>
            </div>
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-line-strong bg-panel p-6 sm:p-8">
              <div aria-hidden className="cta-glow pointer-events-none absolute inset-0" />
              <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-2xl font-semibold">Need a web app like this for your business?</p>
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

      {/* More work: other published case studies. */}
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
