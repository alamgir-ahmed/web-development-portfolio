import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyerRulesPanel } from "@/components/BuyerRulesPanel";
import { LeafletMap } from "@/components/map/LeafletMap";
import { ResultsList } from "@/components/properties/ResultsList";
import { destinations, getDestination } from "@/lib/destinations";
import { sortListings } from "@/lib/filters";
import { listingsByCountry } from "@/lib/listings";
import { photos } from "@/lib/photo-credits";

type Params = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return destinations.map((d) => ({ country: d.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const destination = getDestination((await params).country);
  if (!destination) return {};
  const photo = photos[destination.photo];
  return {
    title: `Homes in ${destination.name} and rules for foreign buyers`,
    description: `${destination.tagline}. What foreigners can buy in ${destination.name}, and every home we list there.`,
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: { images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }] },
  };
}

export default async function DestinationPage({ params }: Params) {
  const destination = getDestination((await params).country);
  if (!destination) notFound();

  const homes = sortListings(listingsByCountry(destination.slug), "newest");
  const photo = photos[destination.photo];
  const forSale = homes.filter((h) => h.status === "sale").length;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/50 to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 lg:py-28">
          <div className="[&_a]:text-sand [&_a:hover]:text-paper [&_li]:text-sand [&_span[aria-current]]:text-paper">
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/destinations", label: "Destinations" },
                { label: destination.name },
              ]}
            />
          </div>
          <h1 className="mt-6 max-w-2xl text-5xl sm:text-6xl">{destination.name}</h1>
          <p className="mt-4 max-w-xl text-lg text-sand">{destination.intro}</p>
          <p className="mt-6 text-sm font-semibold text-paper">
            {homes.length} homes · {forSale} for sale · {homes.length - forSale} for rent
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-site px-5 pt-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <BuyerRulesPanel country={destination.slug} name={destination.name} />
          <div>
            <h2 className="text-2xl sm:text-3xl">Where our homes are</h2>
            <p className="mt-2 text-slate">Each dot marks the general area of a listing. Select a dot to open it.</p>
            <div className="mt-5">
              <LeafletMap
                mode="markers"
                className="h-96"
                points={homes.map((h) => ({ lat: h.location[0], lng: h.location[1], label: h.headline, href: `/properties/${h.slug}` }))}
                label={`Map of ${homes.length} listings in ${destination.name}: ${homes.map((h) => h.city).join(", ")}`}
              />
            </div>
          </div>
        </div>

        <section aria-labelledby="homes-heading" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="homes-heading" className="text-3xl sm:text-4xl">
              Homes in {destination.name}
            </h2>
            <Link
              href={`/properties?country=${destination.slug}`}
              className="font-semibold text-terracotta underline-offset-4 hover:underline"
            >
              Filter these homes →
            </Link>
          </div>
          <div className="mt-8">
            <ResultsList listings={homes} />
          </div>
        </section>
      </div>
    </>
  );
}
