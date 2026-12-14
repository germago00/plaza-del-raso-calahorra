"""Add the missing footways and pedestrian square from Santiago to Planillo.

Usage: python src/merge-santiago-planillo.py extract.osm
Existing buildings, streets and relief are preserved.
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
WALKWAY_IDS = {"28405989", "1298891105", "1298891106", "1298891107",
               "1565329901", "1565334917"}
PLANILLO_AREA_ID = "28406090"


def local(lat, lon):
    return [round((lon - LON0) * SCALE_X, 2), round((LAT0 - lat) * SCALE_Z, 2)]


def main(path):
    city = json.loads(DATA.read_text(encoding="utf-8"))
    root = ET.parse(path).getroot()
    nodes = {n.get("id"): local(float(n.get("lat")), float(n.get("lon")))
             for n in root.findall("node")}
    known_streets = {s.get("id", "").split(":")[1] if s.get("id", "").startswith("osm-ext:")
                     else s.get("id") for s in city["streets"]}
    added_roads = 0
    for way in root.findall("way"):
        identity = way.get("id")
        if identity not in WALKWAY_IDS or identity in known_streets:
            continue
        tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
        points = [nodes[nd.get("ref")] for nd in way.findall("nd") if nd.get("ref") in nodes]
        if len(points) < 2:
            continue
        city["streets"].append({"id": "osm-ext:" + identity + ":1",
                                "name": tags.get("name", ""), "points": points,
                                "area": False, "kind": tags.get("highway", "footway"),
                                "surface": tags.get("surface", "")})
        known_streets.add(identity)
        added_roads += 1

    areas = city.setdefault("areas", [])
    if not any(a.get("id", "").split(":")[-1] == PLANILLO_AREA_ID for a in areas):
        way = next((w for w in root.findall("way") if w.get("id") == PLANILLO_AREA_ID), None)
        if way is not None:
            points = [nodes[nd.get("ref")] for nd in way.findall("nd") if nd.get("ref") in nodes]
            if len(points) >= 4:
                tags = {t.get("k"): t.get("v") for t in way.findall("tag")}
                areas.append({"id": "osm-ext:" + PLANILLO_AREA_ID,
                              "name": tags.get("name", "Planillo de San Andrés"),
                              "kind": "pedestrian", "ring": points})
    city["attribution"] = "OpenStreetMap contributors · ODbL 1.0"
    DATA.write_text(json.dumps(city, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Tramos peatonales añadidos: {added_roads}; plazas: {len(areas)}.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Uso: python src/merge-santiago-planillo.py <extracto-osm.xml>")
    main(sys.argv[1])
