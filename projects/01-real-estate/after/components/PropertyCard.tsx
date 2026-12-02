import Image from "next/image";
import Link from "next/link";
import { Area } from "@/components/Area";
import { AreaIcon, BathIcon, BedIcon, PinIcon } from "@/components/icons";
import { Price } from "@/components/Price";
import { SaveButton } from "@/components/SaveButton";
import { destinationName } from "@/lib/destinations";
import { photos } from "@/lib/photo-credits";
import type { Listing } from "@/lib/types";

type Props = {
  listing: Listing;
  layout?: "grid" | "list";
  /** Load the image eagerly (for the first cards visible on screen). */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
};

/**
 * Listing card. The whole card is clickable through the headline link's
 * stretched hit area; the Save button sits above it so it stays separately clickable.
 */
export function PropertyCard({ listing, layout = "grid", priority = false, headingLevel: Heading = "h3" }: Props) {
  const photo = photos[listing.photos[0]];
  const href = `/properties/${listing.slug}`;
  const isList = layout === "list";

  return (
    <article
      className={`group relative flex overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-line/60 transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-sea ${
        isList ? "flex-col sm:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-sand ${isList ? "aspect-[4/3] sm:aspect-auto sm:w-80" : "aspect-[4/3]"}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={isList ? "(min-width: 640px) 320px, 100vw" : "(min-width: 1280px) 380px, (min-width: 768px) 45vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            listing.status === "rent" ? "bg-sea text-white" : "bg-ink text-paper"
          }`}
        >
          {listing.status === "rent" ? "For rent" : "For sale"}
        </span>
        <div className="absolute right-3 top-3 z-10">
          <SaveButton id={listing.id} label={listing.headline} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-sea">
          <PinIcon size={16} />
          {listing.city}, {destinationName(listing.country)}
        </p>
        <Heading className="mt-2 text-lg leading-snug sm:text-xl">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
            {listing.headline}
          </Link>
        </Heading>
        {isList && <p className="mt-2 hidden text-sm text-slate md:block">{listing.summary}</p>}

        <div className="mt-auto pt-4">
          <Price price={listing.price} currency={listing.currency} status={listing.status} />
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-line/70 pt-3 text-sm text-slate">
            <li className="flex items-center gap-1.5">
              <BedIcon />
              {listing.beds} {listing.beds === 1 ? "bed" : "beds"}
            </li>
            <li className="flex items-center gap-1.5">
              <BathIcon />
              {listing.baths} {listing.baths === 1 ? "bath" : "baths"}
            </li>
            <li className="flex items-center gap-1.5">
              <AreaIcon />
              <Area sqft={listing.builtSqft} />
            </li>
            <li className="text-slate/90">{listing.type}</li>
          </ul>
        </div>
      </div>
    </article>
  );
}
