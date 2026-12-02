import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/properties/PropertiesExplorer";
import { ResultsList } from "@/components/properties/ResultsList";
import { defaultFilters, paginate, searchListings } from "@/lib/filters";
import { listings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Properties for sale and rent",
  description:
    "Search homes for sale and rent in Malaysia, Thailand, Portugal, Mexico and New Zealand. Filter by price, size, bedrooms and tenure, in your own currency.",
};

export default function PropertiesPage() {
  // Shown in the initial HTML (good for search engines and slow connections)
  // until the interactive search has loaded in the browser.
  const firstPage = paginate(searchListings(listings, defaultFilters), 1).items;

  return (
    <div className="mx-auto max-w-site px-5 pb-8 pt-10 sm:px-8 lg:pt-14">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Properties</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Homes for sale and rent</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        {listings.length} homes across five countries. Narrow them down by price, size and tenure, and see every price in your own
        currency.
      </p>

      <Suspense
        fallback={
          <div className="mt-8">
            <p className="border-b border-line pb-4 font-semibold">{listings.length} homes found</p>
            <div className="mt-6">
              <ResultsList listings={firstPage} />
            </div>
          </div>
        }
      >
        <PropertiesExplorer listings={listings} />
      </Suspense>
    </div>
  );
}
