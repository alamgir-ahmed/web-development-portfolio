import { PropertyCard } from "@/components/PropertyCard";
import type { ViewMode } from "@/lib/filters";
import type { Listing } from "@/lib/types";

/** Grid or list of property cards. Works on the server and in the browser. */
export function ResultsList({ listings, view = "grid" }: { listings: Listing[]; view?: ViewMode }) {
  return (
    <ul className={view === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-5"}>
      {listings.map((listing, index) => (
        <li key={listing.id} className="flex">
          <div className="flex w-full">
            <PropertyCard listing={listing} layout={view} priority={index < 3} headingLevel="h2" />
          </div>
        </li>
      ))}
    </ul>
  );
}
