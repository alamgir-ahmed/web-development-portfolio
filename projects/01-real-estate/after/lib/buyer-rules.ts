/*
 * Summary of the rules for foreign buyers in each destination.
 * General information for a portfolio project, not legal advice. Rules change,
 * so every page shows the review date and links to the sources used.
 */
import type { CountrySlug } from "./types.ts";

export type BuyerRules = {
  /** One-line answer to "can foreigners buy here?" */
  summary: string;
  points: string[];
  sources: { label: string; url: string }[];
};

export const RULES_REVIEWED = "December 2026";

export const buyerRules: Record<CountrySlug, BuyerRules> = {
  malaysia: {
    summary: "Foreigners can buy, subject to a state minimum price and state consent.",
    points: [
      "Each state sets its own minimum purchase price for foreign buyers. In Kuala Lumpur it is RM1 million; parts of Selangor, Penang and Johor set higher limits.",
      "Foreigners cannot buy low- or medium-cost housing, Malay Reserved Land, or units allocated to Bumiputera buyers.",
      "State Authority consent is required before the transfer can be completed.",
      "From 1 January 2026, foreign buyers pay a flat 8% stamp duty on the property transfer.",
    ],
    sources: [
      { label: "iProperty: Foreigners buying property in Malaysia (2026)", url: "https://www.iproperty.com.my/guides/foreigners-buying-property-malaysia-complete-guide-12332" },
      { label: "Emerhub: Buying property in Malaysia", url: "https://emerhub.com/malaysia/buying-property-in-malaysia/" },
    ],
  },
  thailand: {
    summary: "Foreigners can own condominium units outright, but not land.",
    points: [
      "A foreigner can own a condominium unit freehold, as long as foreign ownership in the building stays within 49% of its total unit area.",
      "Foreigners generally cannot own land, so houses and villas are usually held through a registered lease.",
      "A registered lease can run for up to 30 years. Promised renewals depend on the landowner and are not automatically enforceable.",
    ],
    sources: [
      { label: "Thailand.go.th: Foreign property ownership in Thailand", url: "https://thailand.go.th/useful-information-detail/010_012" },
      { label: "Luther Law Firm: Buying property in Thailand", url: "https://www.luther-lawfirm.com/en/newsroom/blog/detail/buying-property-in-thailand" },
    ],
  },
  portugal: {
    summary: "No nationality-based restrictions: foreigners buy on the same terms as locals.",
    points: [
      "Foreign buyers have the same property ownership rights as Portuguese citizens.",
      "You need a Portuguese tax number (NIF) before you buy; non-EU buyers usually appoint a fiscal representative to get one.",
      "Property transfer tax (IMT) and stamp duty are paid on purchase. The way IMT applies to non-resident buyers changed in 2026, so check the current rate before you budget.",
      "Buying property no longer qualifies for Portugal's Golden Visa.",
    ],
    sources: [
      { label: "Kiplinger: Buying property in Portugal", url: "https://www.kiplinger.com/real-estate/buying-a-home/buying-property-in-portugal" },
      { label: "idealista: IMT for foreigners", url: "https://www.idealista.pt/en/news/node/75891" },
      { label: "Harris Sliwoski: Buying property in Portugal in 2026", url: "https://harris-sliwoski.com/blog/buying-property-in-portugal-in-2026/" },
    ],
  },
  mexico: {
    summary: "Foreigners can buy, but near coasts and borders homes are held through a bank trust.",
    points: [
      "In the restricted zone (within 50 km of a coast or 100 km of a land border), foreigners hold homes through a bank trust called a fideicomiso.",
      "In a fideicomiso the bank holds the title and you hold the rights to the property for up to 50 years, which can be extended.",
      "Outside the restricted zone, such as San Miguel de Allende, foreigners can hold title directly in their own name.",
    ],
    sources: [
      { label: "Consulate General of Mexico: Acquisition of real estate by foreigners", url: "https://consulmex.sre.gob.mx/toronto/index.php/en/inmueblesextr" },
      { label: "Embassy of Mexico in Canada: Real estate acquisition by foreigners", url: "https://embamex.sre.gob.mx/canada/index.php/en/servicesforeigners/11444-restateforeignersacquisition" },
    ],
  },
  "new-zealand": {
    summary: "Most overseas buyers cannot buy existing homes; there are important exceptions.",
    points: [
      "Since 2018, most overseas people have not been allowed to buy existing homes in New Zealand.",
      "Citizens and permanent residents who are ordinarily resident in New Zealand can buy freely, and Australian and Singaporean citizens are exempt from the ban.",
      "Since March 2026, holders of certain investor visas can buy a home worth NZ$5 million or more, with consent from the Overseas Investment Office.",
    ],
    sources: [
      { label: "Toitū Te Whenua LINZ: Buying or building a home to live in", url: "https://www.linz.govt.nz/oio/live" },
      { label: "Bell Gully: Investor visa holders buying residential land", url: "https://www.bellgully.com/insights/overseas-investment-act-update-door-opens-for-investor-visa-holders-buying-residential-land/" },
    ],
  },
};
