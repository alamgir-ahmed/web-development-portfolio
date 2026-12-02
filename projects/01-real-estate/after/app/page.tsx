import Link from "next/link";
import { countries } from "@/lib/site";

const promises = [
  {
    title: "Five countries, one team",
    text: "Malaysia, Thailand, Portugal, Mexico and New Zealand, with local agents who answer in plain English.",
  },
  {
    title: "Prices in your currency",
    text: "See every price in US dollars, euros or the local currency, and switch between square feet and square metres.",
  },
  {
    title: "Rules explained up front",
    text: "Tenure, foreign-ownership limits and buying costs are shown on each listing, not buried in small print.",
  },
];

/*
 * Step 4.1 home page: the hero and value section. Featured destinations, featured
 * listings, the buying-process steps and the FAQ are added in Step 4.5.
 */
export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-site px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-28">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">International homes, made simple</p>
        <h1 className="mt-4 max-w-3xl text-4xl text-ink sm:text-5xl lg:text-6xl">
          Find your home abroad, with every cost and rule made clear.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
          Browse homes for sale and rent in {countries.slice(0, -1).join(", ")} and {countries.at(-1)}. Compare prices in your
          own currency and know what foreign buyers can own before you enquire.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/properties"
            className="inline-flex items-center rounded-full bg-terracotta px-6 py-3 font-semibold text-white shadow-soft transition-colors hover:bg-terracotta-dark"
          >
            Browse properties
          </Link>
          <Link
            href="/guide"
            className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            Read the buyer guide
          </Link>
        </div>
      </section>

      <section aria-labelledby="why-heading" className="bg-sand">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-20">
          <h2 id="why-heading" className="text-3xl sm:text-4xl">
            Why buyers choose Kestrel &amp; Key
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {promises.map((item) => (
              <li key={item.title} className="rounded-card bg-paper p-7 shadow-soft">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-3 text-slate">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
