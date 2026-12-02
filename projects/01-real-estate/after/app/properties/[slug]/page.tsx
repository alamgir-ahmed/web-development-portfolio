import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Area } from "@/components/Area";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LeafletMap } from "@/components/map/LeafletMap";
import { Price } from "@/components/Price";
import { PropertyCard } from "@/components/PropertyCard";
import { CostEstimator } from "@/components/property/CostEstimator";
import { Gallery } from "@/components/property/Gallery";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { getAgent } from "@/lib/agents";
import { destinationName } from "@/lib/destinations";
import { getListing, listings, similarListings } from "@/lib/listings";
import { photos } from "@/lib/photo-credits";

type Params = { params: Promise<{ slug: string }> };

/** Pre-build every listing page at build time (fast, static pages). */
export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const listing = getListing((await params).slug);
  if (!listing) return {};
  const cover = photos[listing.photos[0]];
  return {
    title: listing.headline,
    description: listing.summary,
    alternates: { canonical: `/properties/${listing.slug}` },
    openGraph: {
      title: listing.headline,
      description: listing.summary,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
  };
}

export default async function PropertyPage({ params }: Params) {
  const listing = getListing((await params).slug);
  if (!listing) notFound();

  const agent = getAgent(listing.agentId);
  const country = destinationName(listing.country);
  const gallery = listing.photos.map((key) => photos[key]);
  const similar = similarListings(listing);
  const isSale = listing.status === "sale";

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Property type", value: listing.type },
    { label: "Bedrooms", value: listing.beds },
    { label: "Bathrooms", value: listing.baths },
    { label: "Built-up size", value: <Area sqft={listing.builtSqft} /> },
    ...(listing.landSqft ? [{ label: "Land size", value: <Area sqft={listing.landSqft} /> }] : []),
    ...(isSale ? [{ label: "Tenure", value: listing.tenureNote ? `${listing.tenure} (${listing.tenureNote})` : listing.tenure }] : []),
    { label: "Year built", value: listing.yearBuilt },
    { label: "Parking", value: listing.parking === 0 ? "None" : `${listing.parking} ${listing.parking === 1 ? "space" : "spaces"}` },
    { label: "Furnished", value: listing.furnished ? "Yes" : "No" },
    { label: "Reference", value: listing.id },
  ];

  return (
    <article className="mx-auto max-w-site px-5 pb-8 pt-8 sm:px-8 lg:pt-10">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/properties", label: "Properties" },
          { href: `/destinations/${listing.country}`, label: country },
          { label: listing.city },
        ]}
      />

      <header className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${isSale ? "bg-ink text-paper" : "bg-sea text-white"}`}>
              {isSale ? "For sale" : "For rent"}
            </span>
            <span className="text-sea">
              {listing.city}, {listing.region}, {country}
            </span>
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">{listing.headline}</h1>
        </div>
        <div className="shrink-0 lg:text-right">
          <Price price={listing.price} currency={listing.currency} status={listing.status} size="lg" />
        </div>
      </header>

      <div className="mt-5 flex flex-wrap gap-3">
        <SaveButton id={listing.id} label={listing.headline} variant="full" />
        <ShareButton title={listing.headline} />
        {/* On small screens the enquiry form sits far down the page, so offer a shortcut. */}
        <a
          href="#enquire"
          className="inline-flex items-center rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark lg:hidden"
        >
          Enquire
        </a>
      </div>

      <div className="mt-8">
        <Gallery photos={gallery} title={listing.headline} />
        <p className="mt-2 text-xs text-slate">Photos are illustrative stock images and do not show this fictional property.</p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="facts-heading">
            <h2 id="facts-heading" className="text-2xl sm:text-3xl">
              Key facts
            </h2>
            {/* Cell outlines come from a thin box-shadow, so an incomplete last row has no grey gap. */}
            <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-card bg-white ring-1 ring-line sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="p-4 shadow-[0_0_0_0.5px_var(--color-line)]">
                  <dt className="text-sm text-slate">{fact.label}</dt>
                  <dd className="mt-1 font-semibold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-2xl sm:text-3xl">
              About this home
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/90">
              {listing.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-8 text-xl">Highlights</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {listing.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="mt-0.5 shrink-0 text-sea" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 4.5 4.5L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {isSale && <CostEstimator price={listing.price} currency={listing.currency} />}

          <section aria-labelledby="area-heading">
            <h2 id="area-heading" className="text-2xl sm:text-3xl">
              The neighbourhood
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/90">{listing.neighbourhood}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {listing.nearby.map((item) => (
                <li key={item.place} className="rounded-xl bg-sand px-4 py-3">
                  <span className="block text-sm text-slate">{item.place}</span>
                  <span className="font-semibold">{item.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <LeafletMap
                mode="area"
                points={[{ lat: listing.location[0], lng: listing.location[1], label: `${listing.city} (approximate area)` }]}
                label={`Map showing the approximate area of ${listing.city}, ${country}`}
              />
              <p className="mt-2 text-xs text-slate">
                The shaded circle shows the general neighbourhood, not the exact address. Travel times are approximate.
              </p>
            </div>
          </section>
        </div>

        <aside id="enquire" aria-labelledby="enquire-heading" className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line/60">
            <h2 id="enquire-heading" className="text-2xl">
              Enquire about this home
            </h2>
            {agent && (
              <div className="mt-5 flex items-center gap-4 border-b border-line pb-5">
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg text-paper">
                  {agent.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div>
                  <p className="font-semibold">{agent.name}</p>
                  <p className="text-sm text-slate">{agent.role}</p>
                  <p className="text-sm text-slate">Speaks {agent.languages.join(", ")}</p>
                </div>
              </div>
            )}
            <div className="mt-5">
              <EnquiryForm listing={{ id: listing.id, headline: listing.headline }} defaultTopic={isSale ? "viewing" : "rental"} />
            </div>
          </div>
          <p className="mt-4 text-sm text-slate">
            Buying from abroad?{" "}
            <Link href={`/destinations/${listing.country}`} className="font-semibold text-terracotta underline-offset-4 hover:underline">
              Read the rules for foreign buyers in {country}
            </Link>
            .
          </p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section aria-labelledby="similar-heading" className="mt-20">
          <h2 id="similar-heading" className="text-2xl sm:text-3xl">
            Similar homes
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <li key={item.id} className="flex">
                <PropertyCard listing={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
