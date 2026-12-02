import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/photo-credits";
import type { Destination } from "@/lib/types";

/** Photo card linking to a destination guide. */
export function DestinationCard({ destination, count, sizes }: { destination: Destination; count: number; sizes: string }) {
  const photo = photos[destination.photo];
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative flex aspect-[4/5] overflow-hidden rounded-card bg-ink text-paper shadow-soft"
    >
      <Image src={photo.src} alt="" fill sizes={sizes} className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden="true" />
      <span className="relative mt-auto p-5">
        <span className="block font-display text-2xl font-semibold">{destination.name}</span>
        <span className="mt-1 block text-sm text-sand">{destination.tagline}</span>
        <span className="mt-3 inline-block text-sm font-bold text-paper underline-offset-4 group-hover:underline">
          {count} {count === 1 ? "home" : "homes"} →
        </span>
      </span>
    </Link>
  );
}
