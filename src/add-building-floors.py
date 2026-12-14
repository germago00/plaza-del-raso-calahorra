import argparse
import json
import math
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path


def area(ring):
    return abs(sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(ring, ring[1:] + ring[:1])))/2


def main():
    parser = argparse.ArgumentParser(description="Associate Cadastre building part floor counts with the existing footprints.")
    parser.add_argument("map", type=Path)
    parser.add_argument("parts", type=Path, nargs="+")
    args = parser.parse_args()
    data = json.loads(args.map.read_text(encoding="utf-8"))
    lat, lon = data["origin"]
    k = 111320 * math.cos(math.radians(lat))
    areas = defaultdict(lambda: defaultdict(float))
    seen = set()
    for path in args.parts:
        for part in ET.parse(path).findall(".//{*}BuildingPart"):
            identifier = part.findtext(".//{*}localId")
            floors = part.findtext("./{*}numberOfFloorsAboveGround")
            if not identifier or identifier in seen or not floors or int(floors) < 1:
                continue
            seen.add(identifier)
            size = 0
            for polygon in part.findall(".//{*}PolygonPatch") + part.findall(".//{*}Polygon"):
                for ring in polygon:
                    coords = list(map(float, ring.findtext(".//{*}posList", "").split()))
                    points = [((b-lon)*k, (lat-a)*111125) for a, b in zip(coords[::2], coords[1::2])]
                    size += area(points) * (1 if ring.tag.endswith("}exterior") else -1)
            areas[identifier.split("_")[0]][int(floors)] += max(0, size)
    updated = 0
    for building in data["buildings"]:
        weights = areas.get(building["ref"])
        if not weights or not sum(weights.values()):
            continue
        # The dominant storey count avoids extending the stairwell or attic over the whole plot.
        building["floors"] = max(weights, key=weights.get)
        building["floorSource"] = "catastro-building-parts"
        updated += 1
    args.map.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + '\n', encoding="utf-8")
    print(f"{updated} edificios con número de plantas de Catastro")


if __name__ == "__main__":
    main()
