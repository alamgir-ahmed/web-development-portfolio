/** Site-wide settings shared by the layout, metadata and navigation. */
export const site = {
  name: "Kestrel & Key Global Homes",
  shortName: "Kestrel & Key",
  description:
    "Homes for sale and rent in Malaysia, Thailand, Portugal, Mexico and New Zealand, with prices in your currency and clear guidance for international buyers.",
  email: "hello@kestrelandkey.example",
  author: "Alamgir Ahmed",
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/properties", label: "Properties" },
  { href: "/destinations", label: "Destinations" },
  { href: "/guide", label: "Buyer Guide" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const savedNav: NavItem = { href: "/saved", label: "Saved" };

export const countries = ["Malaysia", "Thailand", "Portugal", "Mexico", "New Zealand"] as const;
