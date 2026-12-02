import type { CountrySlug, Destination } from "@/lib/types";

export const destinations: Destination[] = [
  {
    slug: "malaysia",
    name: "Malaysia",
    currency: "MYR",
    photo: "dest-malaysia",
    tagline: "City condos, island apartments and family homes",
    intro:
      "From high-rise living in Kuala Lumpur to sea-view apartments in Penang, Malaysia combines modern infrastructure, English-speaking communities and a warm climate all year.",
    center: [4.2, 101.97],
  },
  {
    slug: "thailand",
    name: "Thailand",
    currency: "THB",
    photo: "dest-thailand",
    tagline: "Island villas, Bangkok condos and mountain homes",
    intro:
      "Thailand offers pool villas on Phuket, walkable condominiums in central Bangkok and quieter living in Chiang Mai and Hua Hin, with a relaxed pace and a large international community.",
    center: [13.75, 100.5],
  },
  {
    slug: "portugal",
    name: "Portugal",
    currency: "EUR",
    photo: "dest-portugal",
    tagline: "Coastal apartments, Algarve villas and historic townhouses",
    intro:
      "Portugal pairs Atlantic beaches and historic cities with a mild climate. Choose a seaside apartment near Lisbon, a villa in the Algarve, a restored townhouse in Porto or island life in Madeira.",
    center: [39.5, -8.2],
  },
  {
    slug: "mexico",
    name: "Mexico",
    currency: "MXN",
    photo: "dest-mexico",
    tagline: "Caribbean condos, colonial houses and Pacific views",
    intro:
      "Mexico ranges from modern condominiums near the Caribbean in Tulum to colonial homes in San Miguel de Allende and ocean-view apartments in Puerto Vallarta.",
    center: [21.0, -101.5],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    currency: "NZD",
    photo: "dest-new-zealand",
    tagline: "Character villas, lake views and harbour apartments",
    intro:
      "New Zealand offers character villas in Auckland, architect-designed homes in Queenstown and harbour-side apartments in Wellington, surrounded by some of the world's most striking scenery.",
    center: [-41.0, 174.0],
  },
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function destinationName(slug: CountrySlug): string {
  return getDestination(slug)?.name ?? slug;
}
