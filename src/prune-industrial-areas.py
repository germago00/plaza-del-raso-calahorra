"""Remove mapped industrial compounds and the remote southwest retail lot.

Usage: python src/prune-industrial-areas.py city.osm
Only OpenStreetMap-sourced geometry is filtered; the surveyed Raso and core
Catastro geometry remain intact.
"""
import json
import math
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "sol62" / "data" / "calahorra.json"
LAT0, LON0 = 42.30153, -1.96119
SCALE_X = 111320 * math.cos(math.radians(LAT0))
SCALE_Z = 111125


def point_in_ring(point, ring):
    x, z = point
    hit = False
    for i, (a, b) in enumerate(ring):
        c, d = ring[i - 1]
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a:
            hit = not hit
    return hit


def split_outside(points, compounds):
    result, current = [], []
    def flush():
        nonlocal current
        if len(current) > 1:
            result.append(current)
        current = []
    for a, b in zip(points, points[1:]):
        midpoint = ((a[0] + b[0]) * .5, (a[1] + b[1]) * .5)
        inside = any(point_in_ring(midpoint, ring) for ring in compounds)
        if inside:
            flush()
        elif current and math.hypot(current[-1][0] - a[0], current[-1][1] - a[1]) < .08:
            current.append(b)
        else:
            flush()
            current = [a, b]
    flush()
    return result


def main(osm_path):
    root = ET.parse(osm_path).getroot()
    nodes = {n.get("id"): ((float(n.get("lon")) - LON0) * SCALE_X,
                            (LAT0 - float(n.get("lat"))) * SCALE_Z)
             for n in root.findall("node")}
    compounds = []
    for way in root.findall("way"):
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        use = tags.get("landuse")
        if use not in {"industrial", "retail"}:
            continue
        refs = [n.get("ref") for n in way.findall("nd")]
        if len(refs) < 4 or refs[0] != refs[-1] or any(ref not in nodes for ref in refs):
            continue
        ring = [nodes[ref] for ref in refs[:-1]]
        centre = (sum(x for x, _ in ring) / len(ring), sum(z for _, z in ring) / len(ring))
        # Keep small retail parcels in the built-up centre; omit the remote
        # southwest retail/parking compound alongside the industrial fringe.
        if use == "industrial" or (use == "retail" and centre[0] < -1000):
            compounds.append(ring)

    city = json.loads(DATA.read_text(encoding="utf-8"))
    def inside_compound(point):
        return any(point_in_ring(point, ring) for ring in compounds)

    before_buildings, before_roads = len(city["buildings"]), len(city["streets"])
    kept_buildings = []
    for building in city["buildings"]:
        if not (building.get("ref", "").startswith(("osm:", "osm-ext:")) or
                building.get("source") == "OpenStreetMap"):
            kept_buildings.append(building)
            continue
        pts = [p for polygon in building.get("polygons", []) for p in polygon[0][:-1]]
        centre = (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)) if pts else None
        if centre is None or not inside_compound(centre):
            kept_buildings.append(building)
    city["buildings"] = kept_buildings

    kept_roads = []
    for road in city["streets"]:
        points = road.get("points", [])
        if len(points) < 2:
            kept_roads.append(road)
            continue
        fragments = split_outside(points, compounds)
        for i, fragment in enumerate(fragments):
            if i == 0:
                road["points"] = fragment
                kept_roads.append(road)
            else:
                copy = dict(road)
                copy["id"] = f"{road.get('id', 'street')}:outside-{i+1}"
                copy["points"] = fragment
                kept_roads.append(copy)
    city["streets"] = kept_roads

    for route in city.get("route", {}).get("extendedRoutes", []):
        points = route.get("points", [])
        if len(points) > 1:
            fragments = split_outside(points, compounds)
            route["points"] = max(fragments, key=lambda p: len(p), default=[])

    city["places"] = [place for place in city.get("places", [])
                      if not inside_compound(place.get("point", (math.inf, math.inf)))]
    DATA.write_text(json.dumps(city, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Zonas industriales excluidas: {len(compounds)}; "
          f"edificios retirados: {before_buildings-len(kept_buildings)}; "
          f"tramos retirados/recortados: {before_roads-len(kept_roads)}.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Uso: python src/prune-industrial-areas.py <extracto-osm.xml>")
    main(sys.argv[1])
