/*
 * Kestrel & Key Global Homes — fictional listing data (BEFORE website).
 * All listings, addresses, agents and prices are fictional and created for a
 * portfolio case study. They do not describe real properties for sale.
 *
 * priceLocal is in the listing's local currency. Rent prices are per month.
 * Sizes are in square feet. photos are paths inside assets/images/ (see CREDITS.md);
 * they are illustrative stock photos, not pictures of the fictional properties.
 */
var LISTINGS = [
  {
    id: "KK-MY-101", country: "Malaysia", region: "Kuala Lumpur", city: "Mont Kiara",
    address: "Unit 18-07, Jalan Kiara Hijau 3, Mont Kiara, 50480 Kuala Lumpur",
    type: "Condominium", status: "sale", priceLocal: 1450000, currency: "MYR",
    beds: 3, baths: 3, builtSqft: 1680, landSqft: null, tenure: "Freehold", year: 2019,
    photos: ["exterior/c06.jpg", "interior/l03.jpg", "interior/b01.jpg"], agent: "Farah Idris",
    description: "Corner unit on a high floor with an open-plan living and dining area, a balcony facing the city skyline, and a renovated kitchen. The building has a lap pool, gym, 24-hour security and two covered parking bays. International schools and shopping malls are within a short drive."
  },
  {
    id: "KK-MY-102", country: "Malaysia", region: "Penang", city: "Tanjung Bungah",
    address: "No. 9, Lorong Pantai Indah 2, Tanjung Bungah, 11200 Penang",
    type: "Apartment", status: "sale", priceLocal: 980000, currency: "MYR",
    beds: 3, baths: 2, builtSqft: 1420, landSqft: null, tenure: "Freehold", year: 2016,
    photos: ["exterior/c02.jpg", "interior/l05.jpg", "interior/b04.jpg"], agent: "Farah Idris",
    description: "Sea-view apartment a few minutes from the beach, with a wide living room, a separate dry and wet kitchen and a utility room. Residents share a pool, sauna and landscaped garden. A popular choice for retirees under the long-stay visa programme."
  },
  {
    id: "KK-MY-103", country: "Malaysia", region: "Selangor", city: "Shah Alam",
    address: "No. 27, Jalan Setia Nusantara U13/22, Setia Alam, 40170 Shah Alam",
    type: "House", status: "sale", priceLocal: 1280000, currency: "MYR",
    beds: 5, baths: 4, builtSqft: 2900, landSqft: 2400, tenure: "Freehold", year: 2015,
    photos: ["exterior/h11.jpg", "interior/k04.jpg", "interior/b02.jpg"], agent: "Daniel Tan",
    description: "Double-storey semi-detached home in a gated community, with a covered porch for two cars, a family hall upstairs and a garden at the side. Close to a park, schools and the highway to Kuala Lumpur."
  },
  {
    id: "KK-MY-104", country: "Malaysia", region: "Johor", city: "Iskandar Puteri",
    address: "Block B-12-03, Persiaran Medini Utara, Iskandar Puteri, 79250 Johor",
    type: "Condominium", status: "rent", priceLocal: 3200, currency: "MYR",
    beds: 2, baths: 2, builtSqft: 980, landSqft: null, tenure: "Leasehold", year: 2021,
    photos: ["exterior/c07.jpg", "interior/l08.jpg", "interior/b05.jpg"], agent: "Daniel Tan",
    description: "Fully furnished two-bedroom unit with a marina view, suited to professionals working across the border in Singapore. Includes washing machine, fridge and air-conditioning in every room. Minimum one-year lease."
  },
  {
    id: "KK-TH-201", country: "Thailand", region: "Phuket", city: "Rawai",
    address: "88/14 Moo 6, Soi Saiyuan, Rawai, Mueang Phuket 83130",
    type: "Villa", status: "sale", priceLocal: 18500000, currency: "THB",
    beds: 3, baths: 3, builtSqft: 2600, landSqft: 5400, tenure: "Leasehold", year: 2020,
    photos: ["exterior/v06.jpg", "interior/l06.jpg", "interior/b03.jpg"], agent: "Narin Somchai",
    description: "Single-storey pool villa with a tropical garden, an outdoor sala and an open kitchen that opens onto the pool deck. Offered on a 30-year renewable lease. Beaches, international schools and restaurants are nearby."
  },
  {
    id: "KK-TH-202", country: "Thailand", region: "Bangkok", city: "Sukhumvit",
    address: "Room 2405, Sukhumvit Soi 39, Khlong Tan Nuea, Watthana, Bangkok 10110",
    type: "Condominium", status: "sale", priceLocal: 9800000, currency: "THB",
    beds: 2, baths: 2, builtSqft: 850, landSqft: null, tenure: "Freehold", year: 2018,
    photos: ["exterior/c08.jpg", "interior/l02.jpg", "interior/b06.jpg"], agent: "Narin Somchai",
    description: "High-floor condominium a short walk from the BTS skytrain, with floor-to-ceiling windows and a city view. Foreign freehold quota is available for this unit. The building offers an infinity pool, co-working lounge and gym."
  },
  {
    id: "KK-TH-203", country: "Thailand", region: "Chiang Mai", city: "Hang Dong",
    address: "123/5 Moo 2, Ban Waen, Hang Dong, Chiang Mai 50230",
    type: "House", status: "rent", priceLocal: 45000, currency: "THB",
    beds: 4, baths: 3, builtSqft: 2350, landSqft: 4300, tenure: "Leasehold", year: 2017,
    photos: ["exterior/v07.jpg", "interior/k03.jpg", "interior/b01.jpg"], agent: "Ploy Wattana",
    description: "Furnished family home in a quiet village near international schools, with mountain views, a private garden and a covered terrace. Pets considered. Available for a minimum lease of twelve months."
  },
  {
    id: "KK-TH-204", country: "Thailand", region: "Prachuap Khiri Khan", city: "Hua Hin",
    address: "55/8 Soi Hua Hin 112, Nong Kae, Hua Hin, Prachuap Khiri Khan 77110",
    type: "Villa", status: "sale", priceLocal: 12900000, currency: "THB",
    beds: 3, baths: 2, builtSqft: 1950, landSqft: 3800, tenure: "Leasehold", year: 2019,
    photos: ["exterior/v09.jpg", "interior/l07.jpg", "interior/b04.jpg"], agent: "Ploy Wattana",
    description: "Modern villa in a small gated development, with a private pool, a large open living area and a modern kitchen. About ten minutes from the beach and golf courses."
  },
  {
    id: "KK-PT-301", country: "Portugal", region: "Lisbon", city: "Cascais",
    address: "Rua Afonso Sanches 14, 2750-281 Cascais",
    type: "Apartment", status: "sale", priceLocal: 685000, currency: "EUR",
    beds: 2, baths: 2, builtSqft: 1180, landSqft: null, tenure: "Freehold", year: 2012,
    photos: ["exterior/p03.jpg", "interior/l01.jpg", "interior/b02.jpg"], agent: "Inês Carvalho",
    description: "Bright apartment a short walk from the marina and the old town, with a south-facing balcony, an equipped kitchen and a storage room. The building has a lift and an underground parking space."
  },
  {
    id: "KK-PT-302", country: "Portugal", region: "Faro", city: "Lagos",
    address: "Urbanização Vale da Lama, Lote 22, 8600-115 Lagos",
    type: "Villa", status: "sale", priceLocal: 1150000, currency: "EUR",
    beds: 4, baths: 3, builtSqft: 2700, landSqft: 9700, tenure: "Freehold", year: 2008,
    photos: ["exterior/v04.jpg", "interior/k06.jpg", "interior/b05.jpg"], agent: "Inês Carvalho",
    description: "Detached villa with a heated pool, a mature garden and views towards the ocean. The ground floor has an open living room with a fireplace, and the bedrooms are spread across two floors. The beach is about five minutes away by car."
  },
  {
    id: "KK-PT-303", country: "Portugal", region: "Porto", city: "Foz do Douro",
    address: "Rua do Passeio Alegre 210, 4150-570 Porto",
    type: "Townhouse", status: "sale", priceLocal: 890000, currency: "EUR",
    beds: 3, baths: 3, builtSqft: 1940, landSqft: 1100, tenure: "Freehold", year: 1935,
    photos: ["exterior/p01.jpg", "interior/l04.jpg", "interior/b03.jpg"], agent: "Miguel Sousa",
    description: "Restored townhouse near the river mouth, keeping its original tiled facade and high ceilings, with a modern kitchen and a small rear garden. Cafés, the riverside promenade and the beach are a short walk away."
  },
  {
    id: "KK-PT-304", country: "Portugal", region: "Madeira", city: "Funchal",
    address: "Caminho do Amparo 41, 9000-248 Funchal",
    type: "Apartment", status: "rent", priceLocal: 1650, currency: "EUR",
    beds: 2, baths: 1, builtSqft: 900, landSqft: null, tenure: "Freehold", year: 2014,
    photos: ["exterior/p05.jpg", "interior/k02.jpg", "interior/b06.jpg"], agent: "Miguel Sousa",
    description: "Furnished apartment with a large terrace and sea views, in a quiet residential area above the city centre. Suitable for remote workers. Includes one parking space and access to a shared pool."
  },
  {
    id: "KK-MX-401", country: "Mexico", region: "Quintana Roo", city: "Tulum",
    address: "Calle Orión Sur 18, Región 15, Tulum, Q.R. 77760",
    type: "Condominium", status: "sale", priceLocal: 6900000, currency: "MXN",
    beds: 2, baths: 2, builtSqft: 1100, landSqft: null, tenure: "Freehold", year: 2022,
    photos: ["exterior/v10.jpg", "interior/l03.jpg", "interior/b01.jpg"], agent: "Lucía Herrera",
    description: "Contemporary condominium with a private rooftop plunge pool, polished concrete finishes and a jungle view. The development has a shared pool, a gym and on-site rental management."
  },
  {
    id: "KK-MX-402", country: "Mexico", region: "Guanajuato", city: "San Miguel de Allende",
    address: "Calle Hospicio 37, Centro, San Miguel de Allende, Gto. 37700",
    type: "House", status: "sale", priceLocal: 11500000, currency: "MXN",
    beds: 3, baths: 3, builtSqft: 2500, landSqft: 3000, tenure: "Freehold", year: 1960,
    photos: ["exterior/m03.jpg", "interior/l05.jpg", "interior/b04.jpg"], agent: "Lucía Herrera",
    description: "Colonial-style house with a central courtyard, a rooftop terrace with town views, and a guest suite. Restored with care, keeping its stone walls and wooden beams. Walking distance to the main square."
  },
  {
    id: "KK-MX-403", country: "Mexico", region: "Jalisco", city: "Puerto Vallarta",
    address: "Calle Púlpito 120, Zona Romántica, Puerto Vallarta, Jal. 48380",
    type: "Apartment", status: "rent", priceLocal: 32000, currency: "MXN",
    beds: 2, baths: 2, builtSqft: 1050, landSqft: null, tenure: "Freehold", year: 2016,
    photos: ["exterior/v02.jpg", "interior/k04.jpg", "interior/b02.jpg"], agent: "Carlos Mendoza",
    description: "Furnished ocean-view apartment two blocks from the beach, with a wide terrace, a modern kitchen and a shared rooftop pool. Minimum six-month lease."
  },
  {
    id: "KK-NZ-501", country: "New Zealand", region: "Auckland", city: "Devonport",
    address: "14 Victoria Road, Devonport, Auckland 0624",
    type: "House", status: "sale", priceLocal: 2350000, currency: "NZD",
    beds: 4, baths: 2, builtSqft: 2150, landSqft: 6500, tenure: "Freehold", year: 1910,
    photos: ["exterior/h06.jpg", "interior/l08.jpg", "interior/b05.jpg"], agent: "Hannah Clarke",
    description: "Character villa with a renovated kitchen, polished timber floors and a sunny deck facing a private garden. The ferry to the city centre, local shops and beaches are a short walk away. Foreign buyer rules apply; please ask our team about eligibility."
  },
  {
    id: "KK-NZ-502", country: "New Zealand", region: "Otago", city: "Queenstown",
    address: "7 Kerry Drive, Queenstown Hill, Queenstown 9300",
    type: "House", status: "sale", priceLocal: 3100000, currency: "NZD",
    beds: 4, baths: 3, builtSqft: 2600, landSqft: 7300, tenure: "Freehold", year: 2018,
    photos: ["exterior/n03.jpg", "interior/l06.jpg", "interior/b03.jpg"], agent: "Hannah Clarke",
    description: "Architect-designed home with lake and mountain views from every living area, double glazing, underfloor heating and a double garage. Ski fields and the town centre are a short drive away. Foreign buyer rules apply; please ask our team about eligibility."
  },
  {
    id: "KK-NZ-503", country: "New Zealand", region: "Wellington", city: "Oriental Bay",
    address: "Apartment 6C, 280 Oriental Parade, Oriental Bay, Wellington 6011",
    type: "Apartment", status: "rent", priceLocal: 3900, currency: "NZD",
    beds: 2, baths: 2, builtSqft: 1000, landSqft: null, tenure: "Freehold", year: 2005,
    photos: ["exterior/c05.jpg", "interior/l02.jpg", "interior/b06.jpg"], agent: "James Walker",
    description: "Harbour-view apartment on the waterfront promenade, with a sunny balcony, a modern kitchen and one secure car park. Walking distance to the city centre. Available furnished or unfurnished."
  }
];

/*
 * Indicative conversion rates (1 USD = x). These are fixed demo values for the
 * portfolio project, not live market rates.
 */
var RATES_AS_OF = "1 December 2026 (demo values, not live)";
var USD_RATES = { USD: 1, MYR: 4.45, THB: 34.5, EUR: 0.92, MXN: 18.5, NZD: 1.68 };
