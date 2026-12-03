import { Img } from "./Img";
import { ArrowUpRight } from "./icons";
import type { PsiReport, PsiResult } from "@/lib/types";

const SCORE_LABELS = [
  ["performance", "Performance"],
  ["accessibility", "Accessibility"],
  ["bestPractices", "Best Practices"],
  ["seo", "SEO"],
] as const;

const METRIC_LABELS = [
  ["fcp", "First Contentful Paint"],
  ["lcp", "Largest Contentful Paint"],
  ["tbt", "Total Blocking Time"],
  ["cls", "Cumulative Layout Shift"],
  ["si", "Speed Index"],
] as const;

function DeviceResult({ device, result, page }: { device: "Mobile" | "Desktop"; result: PsiResult; page: string }) {
  return (
    <div className="rounded-xl border border-line bg-panel-2 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-xl font-semibold">{device}</h4>
        <span className="rounded-full bg-lab/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-lab">LAB DATA</span>
      </div>

      <p className="sr-only">{page}, {device.toLowerCase()}: category scores</p>
      <dl className="mt-4 grid grid-cols-4 gap-2">
        {SCORE_LABELS.map(([k, label]) => (
          <div key={k} className="flex flex-col-reverse items-center justify-end rounded-lg border border-line bg-panel p-2 text-center">
            <dt className="mt-1 text-[11px] leading-tight text-muted sm:text-xs">{label}</dt>
            <dd className={`font-display text-2xl font-semibold sm:text-3xl ${result.scores[k] >= 90 ? "text-after" : "text-field"}`}>{result.scores[k]}</dd>
          </div>
        ))}
      </dl>

      <table className="mt-4 w-full text-sm">
        <caption className="sr-only">{page}, {device.toLowerCase()}: lab metrics</caption>
        <tbody>
          {METRIC_LABELS.map(([k, label]) => {
            const amber = result.flags?.[k] === "average";
            const red = result.flags?.[k] === "poor";
            return (
              <tr key={k} className="border-t border-line">
                <th scope="row" className="py-2 pr-3 text-left font-normal text-muted">{label}</th>
                <td className={`py-2 text-right font-mono font-semibold ${amber ? "text-field" : red ? "text-before" : "text-fg"}`}>
                  {result.metrics[k]}
                  {amber && <span className="ml-2 rounded bg-field/15 px-1.5 py-0.5 text-[10px] tracking-wider">NEEDS IMPROVEMENT</span>}
                  {red && <span className="ml-2 rounded bg-before/15 px-1.5 py-0.5 text-[10px] tracking-wider">POOR</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-muted">{result.conditions}</p>

      <figure className="mt-4">
        <figcaption className="mb-2 text-xs text-muted">Google&apos;s report ({device.toLowerCase()}), unedited screenshot</figcaption>
        <Img shot={result.shots.top} sizes="(min-width: 1024px) 420px, calc(100vw - 5rem)" />
      </figure>
      <details className="group mt-3 rounded-lg border border-line bg-panel open:pb-3">
        <summary className="cursor-pointer list-none rounded-lg px-3 py-2.5 text-sm font-medium text-fg marker:hidden hover:bg-panel-2">
          <span className="mr-2 inline-block transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden>›</span>
          Show the metrics screenshot ({device.toLowerCase()})
        </summary>
        <div className="px-3 pt-1">
          <Img shot={result.shots.metrics} sizes="(min-width: 1024px) 420px, calc(100vw - 5rem)" />
        </div>
      </details>
    </div>
  );
}

export function PsiReportCard({ report }: { report: PsiReport }) {
  return (
    <article className="card overflow-hidden">
      <header className="flex flex-col gap-3 border-b border-line p-5 sm:p-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">{report.page}</h3>
          <p className="mt-1 break-all font-mono text-sm text-muted">{report.url}</p>
          <p className="mt-1 text-sm text-muted">
            Tested <time dateTime={report.capturedUtc}>{report.capturedUtc}</time> ({report.capturedLocal})
          </p>
        </div>
        <a href={report.reportUrl} className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg hover:border-accent md:self-auto" rel="noopener">
          Open the Google report <ArrowUpRight />
          <span className="sr-only">for the {report.page.toLowerCase()} (PageSpeed Insights)</span>
        </a>
      </header>
      <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-2">
        <DeviceResult device="Mobile" result={report.mobile} page={report.page} />
        <DeviceResult device="Desktop" result={report.desktop} page={report.page} />
      </div>
    </article>
  );
}

/** Explains the two kinds of PageSpeed data, so they are never confused. */
export function DataKinds({ fieldData }: { fieldData: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-lab/40 bg-lab/[0.06] p-5">
        <p className="font-mono text-xs font-semibold tracking-wider text-lab">LAB DATA · LIGHTHOUSE</p>
        <p className="mt-2 text-[15px] text-fg">
          One simulated page load on Google&apos;s servers, with an emulated phone or desktop and a throttled connection. All the scores and metrics on this page are lab data.
        </p>
      </div>
      <div className="rounded-xl border border-field/40 bg-field/[0.06] p-5">
        <p className="font-mono text-xs font-semibold tracking-wider text-field">FIELD DATA · CHROME UX REPORT</p>
        <p className="mt-2 text-[15px] text-fg">{fieldData}</p>
      </div>
    </div>
  );
}
