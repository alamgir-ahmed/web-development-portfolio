import type { Metadata } from "next";
import Link from "next/link";
import { buyerRules, RULES_REVIEWED } from "@/lib/buyer-rules";
import { destinations } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Buyer guide: how to buy a home abroad",
  description: "A plain-English guide to buying property abroad: the steps, the costs to plan for, and how the rules differ by country.",
  alternates: { canonical: "/guide" },
};

const steps = [
  {
    title: "Check what you can buy",
    text: "Before falling for a home, confirm what foreigners can own in that country: some allow freehold only for apartments, some set minimum prices, and some require a trust or a lease.",
  },
  {
    title: "Set a realistic budget",
    text: "Add buying costs to the price: transfer taxes or stamp duty, legal fees, and currency transfer costs. Foreign buyers sometimes pay higher tax rates than locals.",
  },
  {
    title: "Arrange your finance",
    text: "Many buyers pay in cash from savings. If you need a mortgage, ask lenders early: deposits for foreign buyers are often higher, and some lenders don't lend to non-residents at all.",
  },
  {
    title: "View, in person or by video",
    text: "Shortlist homes online, then visit or book a live video viewing. Ask about service charges, building rules and anything the photos don't show.",
  },
  {
    title: "Make an offer, then do the checks",
    text: "Hire an independent local lawyer who works for you, not the seller. They check the title, debts on the property, permits and the contract before you sign.",
  },
  {
    title: "Complete and register",
    text: "Pay the balance and taxes, sign the final deed, and make sure your ownership (or lease or trust) is registered with the right authority.",
  },
];

const faqs = [
  {
    q: "Do I need to visit before buying?",
    a: "It is strongly recommended, but not always required. Many buyers view by video call and then use a lawyer with power of attorney to complete. Always see the home, in person or live on video, before paying a deposit.",
  },
  {
    q: "Can I get a mortgage as a foreigner?",
    a: "Sometimes. Some local banks lend to foreign buyers, usually with a larger deposit and stricter checks. Others only lend to residents. Speak to lenders before you make an offer.",
  },
  {
    q: "Does buying a home give me the right to live there?",
    a: "Usually not on its own. Residency and visas are separate from property ownership, and each country has its own rules. Check the immigration rules separately.",
  },
];

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-site px-5 pt-10 sm:px-8 lg:pt-14">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Buyer guide</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">How to buy a home abroad</h1>
        <p className="mt-4 text-lg text-slate">
          Buying in another country follows the same basic steps everywhere, but the rules for foreigners differ a lot. Here is what to
          expect, in plain English.
        </p>
      </div>

      <section aria-labelledby="steps-heading" className="mt-14">
        <h2 id="steps-heading" className="text-3xl sm:text-4xl">
          Six steps to buying abroad
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line/60">
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta font-display text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl">{step.title}</h3>
              <p className="mt-2 text-slate">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="countries-heading" className="mt-20">
        <h2 id="countries-heading" className="text-3xl sm:text-4xl">
          How the rules differ by country
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {destinations.map((d) => (
            <li key={d.slug} className="rounded-card bg-sand p-6">
              <h3 className="text-xl">{d.name}</h3>
              <p className="mt-2">{buyerRules[d.slug].summary}</p>
              <Link href={`/destinations/${d.slug}`} className="mt-3 inline-block font-semibold text-terracotta underline-offset-4 hover:underline">
                Rules and sources for {d.name} →
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate">
          General information, not legal or financial advice. Last reviewed: {RULES_REVIEWED}.
        </p>
      </section>

      <section aria-labelledby="faq-heading" className="mt-20 max-w-3xl">
        <h2 id="faq-heading" className="text-3xl sm:text-4xl">
          Common questions
        </h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="text-2xl text-terracotta transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
