import type { Metadata } from "next";
import Link from "next/link";
import { DestinationCard } from "@/components/DestinationCard";
import { buyerRules } from "@/lib/buyer-rules";
import { destinations } from "@/lib/destinations";
import { listingsByCountry } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Homes and buying rules in Malaysia, Thailand, Portugal, Mexico and New Zealand, compared side by side.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-site px-5 pt-10 sm:px-8 lg:pt-14">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Destinations</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Five countries, explained</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        Each destination guide covers the lifestyle, what foreigners can buy, and every home we list there.
      </p>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {destinations.map((destination) => (
          <li key={destination.slug}>
            <DestinationCard
              destination={destination}
              count={listingsByCountry(destination.slug).length}
              sizes="(min-width: 1024px) 230px, (min-width: 640px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>

      <section aria-labelledby="compare-heading" className="mt-20">
        <h2 id="compare-heading" className="text-3xl sm:text-4xl">
          Rules for foreign buyers at a glance
        </h2>
        <div className="mt-6 overflow-x-auto rounded-card ring-1 ring-line">
          <table className="w-full min-w-[40rem] border-collapse bg-white text-left">
            <caption className="sr-only">Summary of foreign-buyer rules by country</caption>
            <thead className="bg-sand text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-bold">
                  Country
                </th>
                <th scope="col" className="px-5 py-3 font-bold">
                  In short
                </th>
                <th scope="col" className="px-5 py-3 font-bold">
                  Currency
                </th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((d) => (
                <tr key={d.slug} className="border-t border-line">
                  <th scope="row" className="px-5 py-4 font-semibold">
                    <Link href={`/destinations/${d.slug}`} className="text-terracotta underline-offset-4 hover:underline">
                      {d.name}
                    </Link>
                  </th>
                  <td className="px-5 py-4">{buyerRules[d.slug].summary}</td>
                  <td className="px-5 py-4 text-slate">{d.currency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate">General information only, not legal advice. See each destination for details and sources.</p>
      </section>
    </div>
  );
}
