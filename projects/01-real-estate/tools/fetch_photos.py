"""Downloads the selected Unsplash photos (Unsplash License) at web size and writes CREDITS.md.
Usage: python3 fetch_photos.py <before-folder>"""
import sys, pathlib, subprocess

OUT = pathlib.Path(sys.argv[1]) / "assets" / "images"

# code: (unsplash image id, photographer, photo page, description)
P = {
 "c06": ("photo-1668362005281-dbcf896e8eb3", "Billy Albert", "a-group-of-tall-buildings-vjWlU6CaF58", "High-rise condominium towers"),
 "c02": ("photo-1673843916246-06c46ea3a72a", "Ahmed Saalim Hussain", "a-tall-white-building-with-blue-windows-next-to-trees-uzAdHfOIB44", "White apartment tower among trees"),
 "h11": ("photo-1686164748506-4311ba437c24", "Salman Saqib", "a-two-story-house-with-a-balcony-and-balconies-GHlwOXqb8SU", "Two-storey modern house"),
 "c07": ("photo-1632400990400-416d5460f337", "Parth Savani", "a-car-parked-in-front-of-a-tall-building-7Cwct-F0Gbs", "Residential tower with car park"),
 "v06": ("photo-1596178067639-5c6e68aea6dc", "The Anam", "white-and-brown-wooden-house-near-swimming-pool-during-daytime-jetnF4Xv4h8", "Tropical villa with lap pool"),
 "c08": ("photo-1718491539828-476c5e65cc4e", "CGXL MEDIA", "a-tall-building-with-many-windows-on-top-of-it-BY528oEQRrw", "Tall city condominium"),
 "v07": ("photo-1582610116397-edb318620f90", "Dinuka Lankaloka", "white-and-brown-house-near-swimming-pool-during-daytime-HKr5cn6S0q0", "House with garden pool"),
 "v09": ("photo-1721222204238-68a33440fea3", "Sanju Pandita", "a-house-with-a-pool-in-the-middle-of-it-Nz-mHsgMwzg", "Villa with courtyard pool"),
 "p03": ("photo-1627331860778-49baa3861baf", "Yvonne Einerhand", "k-NXLGct8eo", "Tiled apartment facades"),
 "v04": ("photo-1613490493576-7fde63acd811", "Florian Schmidinger", "white-and-brown-concrete-building-hHz4yrvxwlA", "Modern villa with pool"),
 "p01": ("photo-1628706131270-0efb70a65876", "Ilse Stokking", "zDGL-re_syo", "Colourful townhouses"),
 "p05": ("photo-1590963852640-2714d687c102", "Steve Douglas", "_l-NoSV5oNI", "Coastal town on an island"),
 "v10": ("photo-1613152184920-bc1c4ab7fd1d", "Ferdinand Asakome", "swimming-pool-near-green-trees-during-daytime-oUdt2BJrLJE", "Courtyard pool"),
 "m03": ("photo-1518105515732-8df2a35c0c56", "Jezael Melgoza", "ttHl0hTil3I", "Colonial-style painted facades"),
 "v02": ("photo-1600596542815-ffad4c1539a9", "Frames For Your Heart", "white-concrete-building-under-blue-sky-during-daytime-mR1CIDduGLc", "White modern building with pool"),
 "h06": ("photo-1688573156630-950f631f1c38", "Elijah Crouch", "a-large-white-house-with-black-shutters-and-windows-kcNB4_0HRLA", "White character house"),
 "n03": ("photo-1670389314471-9d8596495a34", "Daniel Rickard", "a-house-next-to-a-body-of-water-69Yuho5uzXY", "House by a mountain lake"),
 "c05": ("photo-1656483144786-f9e8d41522f5", "Rui Hao Lim", "a-building-with-a-blue-sky-03ZTA0zdyQg", "Apartment building with balconies"),
 "p06": ("photo-1595704313515-e345a1cbdaa2", "K. Mitch Hodge", "Jc4LH4jZsjM", "Riverside city panorama"),
 "l01": ("photo-1598928506311-c55ded91a20c", "Lotus Design N Print", "living-room-with-marble-fireplace-WgkA3CSFrjc", "Living room"),
 "l02": ("photo-1564078516393-cf04bd966897", "Roberto Nickson", "gray-padded-chaise-couch-beside-window-rEJxpBskj3Q", "Living room"),
 "l03": ("photo-1724582586529-62622e50c0b3", "Prydumano Design", "a-modern-living-room-with-a-large-window-vIbxvHj9m9g", "Living room"),
 "l04": ("photo-1600121848594-d8644e57abab", "Lotus Design N Print", "gray-and-white-living-room-set-0sDzRgrN_pI", "Living room"),
 "l05": ("photo-1628744876497-eb30460be9f6", "Zac Gudakov", "living-room-with-grey-velvet-sofas-mw_mj-noYHM", "Living room"),
 "l06": ("photo-1600210492493-0946911123ea", "Collov Home Design", "living-room-with-brown-sofa-and-glass-window-4_jQL4JCS98", "Living room"),
 "l07": ("photo-1589834390005-5d4fb9bf3d32", "Michael Oxendine", "living-room-with-brown-leather-sofa-GHCVUtBECuY", "Living room"),
 "l08": ("photo-1729086046027-09979ade13fd", "Kam Idris", "a-living-room-with-a-white-couch-and-a-table-AUOuawx5B0M", "Living room"),
 "k02": ("photo-1556911220-bff31c812dba", "Jason Briscoe", "modern-white-kitchen-with-marble-island-GliaHAJ3_5A", "Kitchen"),
 "k03": ("photo-1617228069096-4638a7ffc906", "Cat Han", "modern-kitchen-with-island-and-large-window-VgyN_CWXQVM", "Kitchen"),
 "k04": ("photo-1484154218962-a197022b5858", "Naomi Hébert", "gray-steel-3-door-refrigerator-near-modular-kitchen-MP0bgaS_d1c", "Kitchen"),
 "k06": ("photo-1507089947368-19c1da9775ae", "Aaron Huber", "white-kitchen-room-set-G7sE2S4Lab4", "Kitchen"),
 "b01": ("photo-1616594039964-ae9021a400a0", "Spacejoy", "modern-bedroom-with-white-upholstered-bed-RUvW1KGD9a4", "Bedroom"),
 "b02": ("photo-1616486029423-aaa4789e8c9a", "Spacejoy", "bedroom-with-bed-and-wall-art-XM-miHibz64", "Bedroom"),
 "b03": ("photo-1600210491305-7396500b5b31", "Collov Home Design", "white-and-blue-bed-linen-MopQfWaJFiw", "Bedroom"),
 "b04": ("photo-1625334782252-da92af3ad887", "Point3D Commercial Imaging Ltd.", "white-bed-linen-with-2-white-pillows-xON7AlJZemw", "Bedroom"),
 "b05": ("photo-1633948393301-d43e3ec0e5cd", "laura adai", "a-bed-room-with-a-neatly-made-bed-and-a-desk-j67CwQzRLPg", "Bedroom"),
 "b06": ("photo-1631048501851-4aa85ffc3be8", "Point3D Commercial Imaging Ltd.", "white-and-gray-bed-linen-JHidVK7VclY", "Bedroom"),
}

EXTERIOR = {"KK-MY-101": "c06", "KK-MY-102": "c02", "KK-MY-103": "h11", "KK-MY-104": "c07",
            "KK-TH-201": "v06", "KK-TH-202": "c08", "KK-TH-203": "v07", "KK-TH-204": "v09",
            "KK-PT-301": "p03", "KK-PT-302": "v04", "KK-PT-303": "p01", "KK-PT-304": "p05",
            "KK-MX-401": "v10", "KK-MX-402": "m03", "KK-MX-403": "v02",
            "KK-NZ-501": "h06", "KK-NZ-502": "n03", "KK-NZ-503": "c05"}
ROOMS = ["l03", "l05", "k04", "l08", "l06", "l02", "k03", "l07", "l01", "k06", "l04", "k02"]
BEDS = ["b01", "b04", "b02", "b05", "b03", "b06"]


def download(code, folder, w, h):
    img_id = P[code][0]
    dest = OUT / folder / f"{code}.jpg"
    dest.parent.mkdir(parents=True, exist_ok=True)
    url = f"https://images.unsplash.com/{img_id}?w={w}&h={h}&fit=crop&crop=entropy&q=70&fm=jpg"
    subprocess.run(["curl", "-sS", "-f", "--max-time", "60", "-o", str(dest), url], check=True)
    return f"{folder}/{code}.jpg"


photos = {}
for i, (lid, ext) in enumerate(EXTERIOR.items()):
    photos[lid] = [download(ext, "exterior", 960, 720),
                   download(ROOMS[i % len(ROOMS)], "interior", 960, 720),
                   download(BEDS[i % len(BEDS)], "interior", 960, 720)]
download("p06", "", 1400, 360)
(OUT / "p06.jpg").rename(OUT / "banner.jpg")

# Print the photos map for listings.js
for lid, ph in photos.items():
    print(lid, ph)

used = set(EXTERIOR.values()) | set(ROOMS) | set(BEDS) | {"p06"}
lines = ["# Photo Credits", "",
         "All photos are from [Unsplash](https://unsplash.com) and used under the "
         "[Unsplash License](https://unsplash.com/license), which allows free commercial and "
         "non-commercial use. Credit is not required, but is given here with thanks.", "",
         "Photos are illustrative only. They do not show the fictional properties described on this site.", "",
         "| File | Subject | Photographer | Source |", "|---|---|---|---|"]
for code in sorted(used):
    img_id, who, page, desc = P[code]
    folder = "banner.jpg" if code == "p06" else ("exterior/" if code in EXTERIOR.values() else "interior/") + code + ".jpg"
    lines.append(f"| `{folder}` | {desc} | {who} | https://unsplash.com/photos/{page} |")
(OUT.parent.parent / "CREDITS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("credits:", len(used))
