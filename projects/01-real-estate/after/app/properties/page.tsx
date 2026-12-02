import type { Metadata } from "next";
import { PropertiesExplorer } from "@/components/properties/PropertiesExplorer";
import { listings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Properties for sale and rent",
  description:
    "Search homes for sale and rent in Malaysia, Thailand, Portugal, Mexico and New Zealand. Filter by price, size, bedrooms and tenure, in your own currency.",
  // Filtered and sorted URLs (?country=..., ?sort=...) are variations of this page.
  alternates: { canonical: "/properties" },
};

/*
 * Rendered on the server for each request (it reads the URL's search parameters),
 * so the HTML already contains the filtered results. The browser then takes over
 * without replacing that HTML, which keeps the first photos fast to appear.
 */
export default async function PropertiesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await searchParams;

  return (
    <div className="mx-auto max-w-site px-5 pb-8 pt-10 sm:px-8 lg:pt-14">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Properties</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Homes for sale and rent</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        {listings.length} homes across five countries. Narrow them down by price, size and tenure, and see every price in your own
        currency.
      </p>

      <PropertiesExplorer listings={listings} />
    </div>
  );
}
