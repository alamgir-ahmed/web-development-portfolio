import type { Metadata } from "next";
import { listings } from "@/lib/listings";
import { SavedList } from "./SavedList";

export const metadata: Metadata = {
  title: "Saved homes",
  description: "Your shortlist of homes abroad, saved privately in this browser so you can compare them later.",
  // A personal page: nothing useful for search engines.
  robots: { index: false, follow: true },
  alternates: { canonical: "/saved" },
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-site px-5 pt-10 sm:px-8 lg:pt-14">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Your shortlist</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Saved homes</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        Homes you save are kept in this browser only. Nothing is sent to us, and they stay private to this device.
      </p>
      <SavedList listings={listings} />
    </div>
  );
}
