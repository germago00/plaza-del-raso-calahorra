"""Merge missing OSM footprints and Cidacos river geometry into the city map.

Only fills two user-requested corridors. Existing map geometry is never moved
or replaced. Usage: python src/merge-numancia-cidacos.py extract.osm
"""
import json
import math
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "sol62" / "data" / "calahorra.json"
LAT0, LON0 = 42.30153, -1.96119
SCALE_X, SCALE_Z = 111320 * math.cos(math.radians(LAT0)), 111125
# Local X/Z bounds: south of Numancia through La Planilla/Torres/Santander;
# then Cidacos north bank to the Cathedral, including Mediavilla.
ZONES = [(-1550, -250, -850, 370), (-1050, 700, 250, 1150)]


def local(lat, lon):
    return [(lon - LON0) * SCALE_X, (LAT0 - lat) * SCALE_Z]


def in_zone(point):
    x, z = point
    return any(x0 <= x <= x1 and z0 <= z <= z1 for x0, x1, z0, z1 in ZONES)


def inside(point, ring):
    x, z = point
    hit = False
    for i, (a, b) in enumerate(ring):
        c, d = ring[i - 1]
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a:
            hit = not hit
    return hit


def main(path):
    city = json.loads(DATA.read_text(encoding="utf-8"))
    root = ET.parse(path).getroot()
    nodes = {n.get("id"): local(float(n.get("lat")), float(n.get("lon")))
             for n in root.findall("node")}
    known_ids = {str(b.get("ref", "")).split(":")[-1] for b in city["buildings"]}
    existing_polygons = [rings[0] for b in city["buildings"]
                         for rings in b.get("polygons", []) if rings]
    added = []
    for way in root.findall("way"):
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        if not tags.get("building") or way.get("id") in known_ids:
            continue
        refs = [nd.get("ref") for nd in way.findall("nd")]
        if len(refs) < 4 or refs[0] != refs[-1] or any(ref not in nodes for ref in refs):
            continue
        ring = [nodes[ref] for ref in refs[:-1]]
        centre = [sum(p[i] for p in ring) / len(ring) for i in range(2)]
        if not in_zone(centre):
            continue
        # A centroid inside an existing Catastro/OSM footprint is a duplicate.
        if any(inside(centre, existing) for existing in existing_polygons):
            continue
        levels = tags.get("building:levels", "")
        floors = int(levels) if levels.isdigit() else (
            4 if tags.get("building") == "apartments" else
            2 if tags.get("building") in {"school", "civic", "public", "semidetached_house"} else 2)
        added.append({"ref": "osm-ext:" + way.get("id"), "floors": floors,
                      "polygons": [[ring + [ring[0]]]], "source": "OpenStreetMap",
                      "name": tags.get("name", "")})
        existing_polygons.append(ring)
    city["buildings"].extend(added)

    waterways = city.setdefault("waterways", [])
    known_water = {item.get("id") for item in waterways}
    for way in root.findall("way"):
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        if tags.get("waterway") != "river" or "cidacos" not in tags.get("name", "").casefold():
            continue
        if way.get("id") in known_water:
            continue
        points = [nodes[nd.get("ref")] for nd in way.findall("nd") if nd.get("ref") in nodes]
        points = [p for p in points if city["bounds"][0] - 25 <= p[0] <= city["bounds"][1] + 25
                  and city["bounds"][2] - 25 <= p[1] <= city["bounds"][3] + 25]
        points = [p for p in points if -1800 <= p[0] <= 1050 and 150 <= p[1] <= 900]
        if len(points) > 1:
            waterways.append({"id": way.get("id"), "name": tags.get("name", "Río Cidacos"),
                              "width": 24, "points": [[round(p[0], 2), round(p[1], 2)] for p in points]})

    # Preserve the OSM bridge attribute on roads already in the project.
    bridge_ids = set()
    for way in root.findall("way"):
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        if tags.get("bridge") == "yes" and tags.get("highway") and tags.get("layer", "0") != "0":
            bridge_ids.add(way.get("id"))
    marked = 0
    for street in city["streets"]:
        identity = street.get("id", "").split(":")
        osm_id = identity[1] if identity[0] == "osm-ext" and len(identity) > 1 else identity[0]
        if osm_id in bridge_ids:
            street["bridge"] = True
            marked += 1

    city["attribution"] = "OpenStreetMap contributors · ODbL 1.0"
    DATA.write_text(json.dumps(city, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Huellas nuevas sin solape: {len(added)}; cauces: {len(waterways)}; tramos de puente marcados: {marked}.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Uso: python src/merge-numancia-cidacos.py <extracto-osm.xml>")
    main(sys.argv[1])
