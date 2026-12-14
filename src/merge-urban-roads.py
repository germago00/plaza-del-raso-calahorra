"""Append missing urban streets from an OSM XML map extract.

Usage: python src/merge-urban-roads.py city.osm

Existing streets, buildings, and their coordinates are left untouched. Only
previously absent, drivable urban highway ways are added inside map bounds.
Rural tracks and footpaths (including large open areas) are intentionally left
out of this pass.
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
STREET_TYPES = {"primary", "secondary", "tertiary", "residential",
                "living_street", "unclassified", "service", "pedestrian"}


def local(lat, lon):
    return [round((lon - LON0) * SCALE_X, 2), round((LAT0 - lat) * SCALE_Z, 2)]


def tags(element):
    return {tag.get("k"): tag.get("v") for tag in element.findall("tag")}


def point_in_ring(point, ring):
    x, z = point
    hit = False
    for i, (a, b) in enumerate(ring):
        c, d = ring[i - 1]
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a:
            hit = not hit
    return hit


def clip(a, b, bounds):
    dx, dz = b[0] - a[0], b[1] - a[1]
    lo, hi = 0.0, 1.0
    for p, q in ((-dx, a[0] - bounds[0]), (dx, bounds[1] - a[0]),
                 (-dz, a[1] - bounds[2]), (dz, bounds[3] - a[1])):
        if abs(p) < 1e-12:
            if q < 0:
                return None
            continue
        t = q / p
        if p < 0:
            lo = max(lo, t)
        else:
            hi = min(hi, t)
        if lo > hi:
            return None
    at = lambda t: [round(a[k] + (b[k] - a[k]) * t, 2) for k in range(2)]
    return lo, hi, at(lo), at(hi)


def clipped_paths(points, bounds):
    paths, current = [], []
    for a, b in zip(points, points[1:]):
        segment = clip(a, b, bounds)
        if segment is None:
            if len(current) > 1:
                paths.append(current)
            current = []
            continue
        lo, hi, start, end = segment
        if current and math.hypot(current[-1][0] - start[0], current[-1][1] - start[1]) < .08:
            current.append(end)
        else:
            if len(current) > 1:
                paths.append(current)
            current = [start, end]
        if hi < 1 - 1e-7:
            if len(current) > 1:
                paths.append(current)
            current = []
    if len(current) > 1:
        paths.append(current)
    return paths


def main(osm_path):
    city = json.loads(DATA.read_text(encoding="utf-8"))
    bounds = city["bounds"]
    root = ET.parse(osm_path).getroot()
    nodes = {node.get("id"): local(float(node.get("lat")), float(node.get("lon")))
             for node in root.findall("node")}
    industrial = []
    for way in root.findall("way"):
        meta = tags(way)
        use = meta.get("landuse")
        refs = [node.get("ref") for node in way.findall("nd")]
        if use not in {"industrial", "retail"} or len(refs) < 4 or refs[0] != refs[-1]:
            continue
        points = [nodes[ref] for ref in refs[:-1] if ref in nodes]
        if len(points) < 3:
            continue
        centre = (sum(p[0] for p in points) / len(points), sum(p[1] for p in points) / len(points))
        if use == "industrial" or (use == "retail" and centre[0] < -1000):
            industrial.append(points)
    existing_ids = set()
    segment_counts = {}
    for street in city["streets"]:
        parts = street.get("id", "").split(":")
        if street.get("id", "").startswith("osm-ext:") and len(parts) >= 3:
            existing_ids.add(parts[1])
            try:
                segment_counts[parts[1]] = max(segment_counts.get(parts[1], 0), int(parts[2]))
            except ValueError:
                pass
        elif street.get("id", "").isdigit():
            existing_ids.add(street["id"])

    appended = []
    for way in root.findall("way"):
        identity = way.get("id")
        if identity in existing_ids:
            continue
        meta = tags(way)
        highway = meta.get("highway")
        if highway not in STREET_TYPES or meta.get("area") == "yes":
            continue
        points = [nodes[node.get("ref")] for node in way.findall("nd")
                  if node.get("ref") in nodes]
        if len(points) < 2:
            continue
        centre_x = sum(point[0] for point in points) / len(points)
        # The far southwest edge of the source rectangle is open land, tracks,
        # and parking approaches; keep this pass on the connected urban fabric.
        if centre_x < -1250:
            continue
        # Unnamed service lines are usually parking aisles or building access,
        # rather than streets between neighbourhoods.
        if highway == "service" and not meta.get("name"):
            continue
        centre = (sum(point[0] for point in points) / len(points),
                  sum(point[1] for point in points) / len(points))
        if any(point_in_ring(centre, ring) for ring in industrial):
            continue
        paths = clipped_paths(points, bounds)
        for path in paths:
            segment_counts[identity] = segment_counts.get(identity, 0) + 1
            appended.append({
                "id": f"osm-ext:{identity}:{segment_counts[identity]}",
                "name": meta.get("name", ""),
                "points": path,
                "area": False,
                "kind": highway,
                "surface": meta.get("surface", ""),
                "oneway": meta.get("oneway", ""),
            })

    city["streets"].extend(appended)
    city["attribution"] = "OpenStreetMap contributors · ODbL 1.0"
    DATA.write_text(json.dumps(city, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Calles añadidas: {len(appended)} segmentos nuevos; {len(city['streets'])} en total.")
    print("Tipos incorporados:", json.dumps({kind: sum(s["kind"] == kind for s in appended)
                                              for kind in sorted(STREET_TYPES)}, ensure_ascii=False))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Uso: python src/merge-urban-roads.py <extracto-osm.xml>")
    main(sys.argv[1])
