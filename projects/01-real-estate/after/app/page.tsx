import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DestinationCard } from "@/components/DestinationCard";
import { HeroSearch } from "@/components/home/HeroSearch";
import { PropertyCard } from "@/components/PropertyCard";
import { destinations } from "@/lib/destinations";
import { featuredListings, listings, listingsByCountry } from "@/lib/listings";
import { photos } from "@/lib/photo-credits";

const steps = [
  { title: "Choose a destination", text: "Compare five countries, their lifestyles and what foreigners can own." },
  { title: "Shortlist homes", text: "Filter by price in your currency, size, tenure and more. Save the ones you like." },
  { title: "View in person or by video", text: "Our local agents arrange viewings and answer questions in plain English." },
  { title: "Buy with independent advice", text: "We introduce you to independent local lawyers who check the title and contract for you." },
];

const faqs = [
  {
    q: "Why are some prices marked with ≈?",
    a: "When you choose a different currency, we convert each price at indicative rates so homes are easy to compare. The original listing price is always shown underneath.",
  },
  {
    q: "Can foreigners buy property in all five countries?",
    a: "Yes, but the rules differ. Thailand allows freehold condominiums but not land; Mexico uses a bank trust near coasts and borders; New Zealand restricts most overseas buyers. Each destination page explains the rules and links to the sources.",
  },
  {
    q: "How do I arrange a viewing from abroad?",
    a: "Use the enquiry form on any property. A local agent can show you the home on a live video call, or meet you there in person.",
  },
];

// Each page declares its own canonical URL (the layout sets none, so nothing inherits the wrong one).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const hero = photos["hero-villa"];
  const featured = featuredListings().slice(0, 6);

  return (
    <>
      <section className="mx-auto grid max-w-site items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">International homes, made simple</p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">Find your home abroad, with every cost and rule made clear.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
            Browse {listings.length} homes for sale and rent in five countries. Compare prices in your own currency and know what
            foreign buyers can own before you enquire.
          </p>
          <div className="mt-8">
            <HeroSearch />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft lg:aspect-[4/5]">
          <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="destinations-heading" className="bg-sand">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="destinations-heading" className="text-3xl sm:text-4xl">
              Explore by destination
            </h2>
            <Link href="/destinations" className="font-semibold text-terracotta underline-offset-4 hover:underline">
              Compare all destinations →
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
            {destinations.map((destination, i) => (
              <li key={destination.slug} className={i === 4 ? "col-span-2 lg:col-span-1" : undefined}>
                <DestinationCard
                  destination={destination}
                  count={listingsByCountry(destination.slug).length}
                  sizes="(min-width: 1024px) 230px, 50vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-3xl sm:text-4xl">
            Featured homes
          </h2>
          <Link href="/properties" className="font-semibold text-terracotta underline-offset-4 hover:underline">
            See all {listings.length} homes →
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <li key={listing.id} className="flex">
              <PropertyCard listing={listing} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-heading" className="bg-ink text-paper">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-20">
          <h2 id="how-heading" className="text-3xl sm:text-4xl">
            How buying abroad works
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true" className="font-display text-4xl font-semibold text-terracotta-light">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-xl text-paper">{step.title}</h3>
                <p className="mt-2 text-sand">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/guide" className="mt-10 inline-block rounded-full bg-paper px-6 py-3 font-semibold text-ink hover:bg-sand">
            Read the full buyer guide
          </Link>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl">
              Questions buyers ask us
            </h2>
            <p className="mt-4 text-slate">Can&rsquo;t find your answer? Our team replies within one working day.</p>
            <Link href="/contact" className="mt-6 inline-block rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark">
              Contact us
            </Link>
          </div>
          <div className="divide-y divide-line border-y border-line">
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
        </div>
      </section>
    </>
  );
}
