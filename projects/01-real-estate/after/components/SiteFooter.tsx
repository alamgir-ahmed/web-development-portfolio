import Link from "next/link";
import { Logo } from "@/components/Logo";
import { countries, mainNav, savedNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-sand">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/85">
            Homes abroad, explained clearly. Prices in your currency, sizes in your units, and plain-English guidance on
            buying as a foreigner.
          </p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${site.email}`} className="font-semibold text-paper underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-sand/70">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[...mainNav, savedNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/90 hover:text-paper hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-sand/70">Destinations</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {countries.map((country) => (
              <li key={country}>
                <Link
                  href={`/destinations/${country.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-paper/90 hover:text-paper hover:underline underline-offset-4"
                >
                  {country}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-site px-5 py-5 text-xs leading-relaxed text-sand/80 sm:px-8">
          <strong className="font-semibold text-paper">Conceptual redesign — fictional business.</strong> {site.name} is not a
          real company. All listings, prices and agents are fictional. Designed and developed by {site.author} as a portfolio
          case study. Photos from Unsplash.
        </p>
      </div>
    </footer>
  );
}
