import type { PhotoKey } from "@/lib/photo-credits";

export type CurrencyCode = "USD" | "MYR" | "THB" | "EUR" | "MXN" | "NZD";
export type CountrySlug = "malaysia" | "thailand" | "portugal" | "mexico" | "new-zealand";
export type ListingStatus = "sale" | "rent";
export type PropertyType = "Condominium" | "Apartment" | "House" | "Villa" | "Townhouse";
export type Tenure = "Freehold" | "Leasehold";

export type Agent = {
  id: string;
  name: string;
  country: CountrySlug;
  role: string;
  languages: string[];
};

export type Destination = {
  slug: CountrySlug;
  name: string;
  currency: CurrencyCode;
  photo: PhotoKey;
  /** One-line summary used on cards. */
  tagline: string;
  /** Short lifestyle introduction (rules for foreign buyers are added in Step 4.5). */
  intro: string;
  /** Approximate centre of the country, used to frame country maps. */
  center: [lat: number, lng: number];
};

export type Listing = {
  id: string;
  slug: string;
  /** Descriptive, buyer-friendly title used as the page H1. */
  headline: string;
  /** One-sentence summary for cards and meta descriptions. */
  summary: string;
  description: string[];
  country: CountrySlug;
  region: string;
  city: string;
  /** Fictional street address (shown on the property page only). */
  address: string;
  status: ListingStatus;
  type: PropertyType;
  /** Price in the listing's local currency. Rents are per month. */
  price: number;
  currency: CurrencyCode;
  beds: number;
  baths: number;
  /** Built-up (internal) area in square feet. */
  builtSqft: number;
  /** Land area in square feet, if the sale includes land. */
  landSqft: number | null;
  tenure: Tenure;
  /** Extra detail for leaseholds, e.g. the remaining lease term. */
  tenureNote?: string;
  yearBuilt: number;
  parking: number;
  furnished: boolean;
  features: string[];
  neighbourhood: string;
  /** Fictional travel times to local amenities. */
  nearby: { place: string; time: string }[];
  /** Approximate area location only, never an exact address. */
  location: [lat: number, lng: number];
  /** Gallery order: exterior first. */
  photos: PhotoKey[];
  agentId: string;
  /** ISO date the fictional listing was added (used for "Newest" sorting). */
  listedOn: string;
  featured?: boolean;
};
