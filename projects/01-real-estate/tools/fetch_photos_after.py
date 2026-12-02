"""Downloads the AFTER website's Unsplash photos (Unsplash License) into after/public/images,
and writes after/CREDITS.md plus after/lib/photo-credits.ts.
Usage: python3 fetch_photos_after.py <after-folder>"""
import json, pathlib, subprocess, sys

AFTER = pathlib.Path(sys.argv[1])
OUT = AFTER / "public" / "images"

# key: (folder, unsplash image id, photographer, photo page slug, alt text, width, height)
PHOTOS = {
    # Property exteriors (one per listing)
    "c06": ("exterior", "photo-1668362005281-dbcf896e8eb3", "Billy Albert", "a-group-of-tall-buildings-vjWlU6CaF58", "High-rise condominium towers against a blue sky"),
    "c02": ("exterior", "photo-1673843916246-06c46ea3a72a", "Ahmed Saalim Hussain", "a-tall-white-building-with-blue-windows-next-to-trees-uzAdHfOIB44", "White apartment tower framed by trees"),
    "h11": ("exterior", "photo-1686164748506-4311ba437c24", "Salman Saqib", "a-two-story-house-with-a-balcony-and-balconies-GHlwOXqb8SU", "Two-storey modern house with balconies"),
    "c07": ("exterior", "photo-1632400990400-416d5460f337", "Parth Savani", "a-car-parked-in-front-of-a-tall-building-7Cwct-F0Gbs", "Residential tower with a landscaped entrance"),
    "v06": ("exterior", "photo-1596178067639-5c6e68aea6dc", "The Anam", "white-and-brown-wooden-house-near-swimming-pool-during-daytime-jetnF4Xv4h8", "Tropical villa with a long pool and sun loungers"),
    "c08": ("exterior", "photo-1718491539828-476c5e65cc4e", "CGXL MEDIA", "a-tall-building-with-many-windows-on-top-of-it-BY528oEQRrw", "Tall city condominium tower"),
    "v07": ("exterior", "photo-1582610116397-edb318620f90", "Dinuka Lankaloka", "white-and-brown-house-near-swimming-pool-during-daytime-HKr5cn6S0q0", "Single-storey house with a garden pool"),
    "v09": ("exterior", "photo-1721222204238-68a33440fea3", "Sanju Pandita", "a-house-with-a-pool-in-the-middle-of-it-Nz-mHsgMwzg", "Villa with a courtyard pool and tropical plants"),
    "p03": ("exterior", "photo-1627331860778-49baa3861baf", "Yvonne Einerhand", "k-NXLGct8eo", "Apartment building with a tiled facade and balconies"),
    "v04": ("exterior", "photo-1613490493576-7fde63acd811", "Florian Schmidinger", "white-and-brown-concrete-building-hHz4yrvxwlA", "Modern white villa with a large pool"),
    "p01": ("exterior", "photo-1628706131270-0efb70a65876", "Ilse Stokking", "zDGL-re_syo", "Colourful traditional townhouses"),
    "p05": ("exterior", "photo-1590963852640-2714d687c102", "Steve Douglas", "_l-NoSV5oNI", "Coastal town with red roofs beside the sea"),
    "v10": ("exterior", "photo-1613152184920-bc1c4ab7fd1d", "Ferdinand Asakome", "swimming-pool-near-green-trees-during-daytime-oUdt2BJrLJE", "Courtyard pool surrounded by white walls and plants"),
    "m03": ("exterior", "photo-1518105515732-8df2a35c0c56", "Jezael Melgoza", "ttHl0hTil3I", "Colonial-style facades painted red and ochre"),
    "v02": ("exterior", "photo-1600596542815-ffad4c1539a9", "Frames For Your Heart", "white-concrete-building-under-blue-sky-during-daytime-mR1CIDduGLc", "White modern building with a pool terrace"),
    "h06": ("exterior", "photo-1688573156630-950f631f1c38", "Elijah Crouch", "a-large-white-house-with-black-shutters-and-windows-kcNB4_0HRLA", "White character house in a leafy garden"),
    "n03": ("exterior", "photo-1670389314471-9d8596495a34", "Daniel Rickard", "a-house-next-to-a-body-of-water-69Yuho5uzXY", "House beside a lake with mountains behind"),
    "c05": ("exterior", "photo-1656483144786-f9e8d41522f5", "Rui Hao Lim", "a-building-with-a-blue-sky-03ZTA0zdyQg", "Apartment building with balconies under a blue sky"),
    # Living rooms
    "l01": ("interior", "photo-1598928506311-c55ded91a20c", "Lotus Design N Print", "living-room-with-marble-fireplace-WgkA3CSFrjc", "Bright living room with a marble fireplace"),
    "l02": ("interior", "photo-1564078516393-cf04bd966897", "Roberto Nickson", "gray-padded-chaise-couch-beside-window-rEJxpBskj3Q", "Living room with a corner sofa and tall windows"),
    "l03": ("interior", "photo-1724582586529-62622e50c0b3", "Prydumano Design", "a-modern-living-room-with-a-large-window-vIbxvHj9m9g", "Modern living room with a large window"),
    "l04": ("interior", "photo-1600121848594-d8644e57abab", "Lotus Design N Print", "gray-and-white-living-room-set-0sDzRgrN_pI", "Grey and white living room"),
    "l05": ("interior", "photo-1628744876497-eb30460be9f6", "Zac Gudakov", "living-room-with-grey-velvet-sofas-mw_mj-noYHM", "Living room with two grey sofas"),
    "l06": ("interior", "photo-1600210492493-0946911123ea", "Collov Home Design", "living-room-with-brown-sofa-and-glass-window-4_jQL4JCS98", "Living room with a leather sofa and glass walls"),
    "l07": ("interior", "photo-1589834390005-5d4fb9bf3d32", "Michael Oxendine", "living-room-with-brown-leather-sofa-GHCVUtBECuY", "Cosy living room with a leather sofa"),
    "l08": ("interior", "photo-1729086046027-09979ade13fd", "Kam Idris", "a-living-room-with-a-white-couch-and-a-table-AUOuawx5B0M", "Living room with a white sofa and round tables"),
    # Kitchens
    "k01": ("interior", "photo-1600489000022-c2086d79f9d4", "Collov Home Design", "white-and-brown-kitchen-cabinet--aDGbdTsBZg", "Kitchen with dark cabinets and a wooden floor"),
    "k02": ("interior", "photo-1556911220-bff31c812dba", "Jason Briscoe", "modern-white-kitchen-with-marble-island-GliaHAJ3_5A", "White kitchen with a marble worktop"),
    "k03": ("interior", "photo-1617228069096-4638a7ffc906", "Cat Han", "modern-kitchen-with-island-and-large-window-VgyN_CWXQVM", "Kitchen with an island and a garden window"),
    "k04": ("interior", "photo-1484154218962-a197022b5858", "Naomi Hébert", "gray-steel-3-door-refrigerator-near-modular-kitchen-MP0bgaS_d1c", "Open kitchen with bar stools"),
    "k05": ("interior", "photo-1622372738946-62e02505feb3", "Kam Idris", "modern-kitchen-with-wood-cabinet-teal-stool-hYb7kbu4x7E", "Kitchen with wood cabinets and a breakfast bar"),
    "k06": ("interior", "photo-1507089947368-19c1da9775ae", "Aaron Huber", "white-kitchen-room-set-G7sE2S4Lab4", "White kitchen with pendant lights"),
    # Bedrooms
    "b01": ("interior", "photo-1616594039964-ae9021a400a0", "Spacejoy", "modern-bedroom-with-white-upholstered-bed-RUvW1KGD9a4", "Bedroom with an upholstered bed and city view"),
    "b02": ("interior", "photo-1616486029423-aaa4789e8c9a", "Spacejoy", "bedroom-with-bed-and-wall-art-XM-miHibz64", "Sunlit bedroom with wall art"),
    "b03": ("interior", "photo-1600210491305-7396500b5b31", "Collov Home Design", "white-and-blue-bed-linen-MopQfWaJFiw", "Calm bedroom with white and blue linen"),
    "b04": ("interior", "photo-1625334782252-da92af3ad887", "Point3D Commercial Imaging Ltd.", "white-bed-linen-with-2-white-pillows-xON7AlJZemw", "Bedroom with a large window and garden view"),
    "b05": ("interior", "photo-1633948393301-d43e3ec0e5cd", "laura adai", "a-bed-room-with-a-neatly-made-bed-and-a-desk-j67CwQzRLPg", "Bedroom with a platform bed and a desk"),
    "b06": ("interior", "photo-1631048501851-4aa85ffc3be8", "Point3D Commercial Imaging Ltd.", "white-and-gray-bed-linen-JHidVK7VclY", "Bedroom with a built-in wardrobe"),
    # Bathrooms
    "t01": ("interior", "photo-1584622650111-993a426fbf0a", "Lotus Design N Print", "modern-bathroom-with-shower-and-vanity-g51F6-WYzyU", "Bathroom with a glass shower and double vanity"),
    "t02": ("interior", "photo-1631889993959-41b4e9c6e3c5", "Backbone", "a-bathroom-with-a-toilet-sink-and-bathtub-L4iRkKL5dng", "Bathroom with a bathtub and timber panelling"),
    "t03": ("interior", "photo-1771681278369-e2a5480b8c29", "Clay Banks", "modern-bathroom-with-marble-accents-and-a-large-plant-Fuguvv3goCA", "Bright bathroom with marble and a large plant"),
    "t05": ("interior", "photo-1763485956310-55f3c0e822d5", "Peter Muniz", "modern-bathroom-with-stone-tiles-and-wooden-vanity-9OKuf13OidA", "Bathroom with stone tiles and a wooden vanity"),
    "t07": ("interior", "photo-1733426107854-ee00a25d72a7", "Murad Kerimli", "a-bathroom-with-a-tub-sink-and-large-window-N03PjHWOEFA", "Bathroom with a freestanding tub and large window"),
    "t09": ("interior", "photo-1781344334947-60c704bafd51", "Ibrar Tariq", "modern-bathroom-with-double-sinks-freestanding-tub-and-wooden-accents-M6a_MWnHJd4", "Bathroom with double sinks and a freestanding tub"),
    # Destinations and hero
    "dest-malaysia": ("destinations", "photo-1574218732130-6b19257fd9db", "Meriç Dağlı", "aerial-view-of-buildings-during-daytime-HxJvFZGfSHM", "Kuala Lumpur skyline at sunset"),
    "dest-thailand": ("destinations", "photo-1737515994519-37d83e469902", "Max Bvp", "a-view-of-a-tropical-beach-with-a-mountain-in-the-background-NueFr-8knFw", "Tropical bay with green hills in Thailand"),
    "dest-portugal": ("destinations", "photo-1578859651203-c7126a106b59", "Louis Droege", "houses-near-sea-8Nd3GY8z-iU", "Red-roofed houses of Lisbon above the river"),
    "dest-mexico": ("destinations", "photo-1775264049145-4506ce3d17e6", "Jorge L. Valdivia", "t7IXugwbTKk", "Colourful colonial street with a church spire in San Miguel de Allende"),
    "dest-new-zealand": ("destinations", "photo-1765114944969-baa96cefb537", "Donald Wu", "town-nestled-beside-a-large-blue-lake-and-mountains-34IZTH8Ekto", "Queenstown beside a blue lake and mountains"),
    "hero-villa": ("hero", "photo-1759372945658-1e9f56e751bd", "kadek wahyudi", "tropical-villa-with-pool-at-twilight-oVnKC7wiQjA", "Tropical villa with a lit pool at twilight"),
}

SIZES = {"exterior": (1600, 1067), "interior": (1400, 933), "destinations": (1600, 1067), "hero": (2000, 1333)}

credits = {}
for key, (folder, img_id, who, page, alt) in PHOTOS.items():
    w, h = SIZES[folder]
    dest = OUT / folder / f"{key}.jpg"
    dest.parent.mkdir(parents=True, exist_ok=True)
    url = f"https://images.unsplash.com/{img_id}?w={w}&h={h}&fit=crop&crop=entropy&q=75&fm=jpg"
    subprocess.run(["curl", "-sS", "-f", "--max-time", "90", "-o", str(dest), url], check=True)
    credits[key] = {"src": f"/images/{folder}/{key}.jpg", "width": w, "height": h, "alt": alt,
                    "photographer": who, "source": f"https://unsplash.com/photos/{page}"}

# TypeScript module used by the site (image paths, sizes, alt text and credits).
ts = ("// Generated by tools/fetch_photos_after.py. Do not edit by hand.\n"
      "// Photos from Unsplash (https://unsplash.com/license). Illustrative only: they do not show the fictional properties.\n\n"
      "export type Photo = { src: string; width: number; height: number; alt: string; photographer: string; source: string };\n\n"
      f"export const photos = {json.dumps(credits, indent=2, ensure_ascii=False)} as const satisfies Record<string, Photo>;\n\n"
      "export type PhotoKey = keyof typeof photos;\n")
(AFTER / "lib" / "photo-credits.ts").write_text(ts, encoding="utf-8")

rows = ["# Photo Credits", "",
        "All photos are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license), "
        "which allows free commercial and non-commercial use. Credit is not required, but is given here with thanks.", "",
        "Photos are illustrative only. They do not show the fictional properties described on this site.", "",
        "| File | Description | Photographer | Source |", "|---|---|---|---|"]
for key, c in sorted(credits.items(), key=lambda kv: kv[1]["src"]):
    rows.append(f"| `public{c['src']}` | {c['alt']} | {c['photographer']} | {c['source']} |")
(AFTER / "CREDITS.md").write_text("\n".join(rows) + "\n", encoding="utf-8")
print(f"{len(credits)} photos downloaded and credited")
