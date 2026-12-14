"""Merge the generated OSM/IGN corridor into the original Calahorra data files."""
import json
import math
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "docs" / "sol62" / "data"


def sample(grid, x, z):
    x0, z0 = grid["origin"]
    sx, sz = grid["step"]
    cols, rows = grid["size"]
    u = min(cols - 1.001, max(0.0, (x - x0) / sx))
    v = min(rows - 1.001, max(0.0, (z - z0) / sz))
    ix, iz = int(u), int(v)
    fx, fz = u - ix, v - iz
    i = iz * cols + ix
    a = grid["values"][i] * (1 - fx) + grid["values"][i + 1] * fx
    b = grid["values"][i + cols] * (1 - fx) + grid["values"][i + cols + 1] * fx
    return round(a * (1 - fz) + b * fz)


def merge_elevation(base, extra, bounds):
    sx, sz = base["step"]
    old_x, old_z = base["origin"]
    min_x, max_x, min_z, max_z = bounds
    ix0 = math.floor((min_x - old_x) / sx)
    iz0 = math.floor((min_z - old_z) / sz)
    x0, z0 = old_x + ix0 * sx, old_z + iz0 * sz
    cols = math.ceil((max_x - x0) / sx) + 1
    rows = math.ceil((max_z - z0) / sz) + 1
    old_cols, old_rows = base["size"]
    vals = []
    for iz in range(rows):
        oi_z = iz + iz0
        z = z0 + iz * sz
        for ix in range(cols):
            oi_x = ix + ix0
            x = x0 + ix * sx
            if 0 <= oi_x < old_cols and 0 <= oi_z < old_rows:
                # Preserve the existing Raso height samples exactly.
                vals.append(base["values"][oi_z * old_cols + oi_x])
            else:
                vals.append(sample(extra, x, z))
    return {"origin": [round(x0, 6), round(z0, 6)], "step": base["step"],
            "size": [cols, rows], "metresAboveSeaLevel": base["metresAboveSeaLevel"],
            "values": vals}


def main():
    city_path = DATA / "calahorra.json"
    height_path = DATA / "elevation.json"
    ext_path = DATA / "ampliacion.json"
    ext_height_path = DATA / "ampliacion-elevation.json"
    city = json.loads(city_path.read_text(encoding="utf-8"))
    extra = json.loads(ext_path.read_text(encoding="utf-8"))
    elevation = json.loads(height_path.read_text(encoding="utf-8"))
    extra_elevation = json.loads(ext_height_path.read_text(encoding="utf-8"))

    # Make the operation repeatable: discard only records created by this merge.
    city["buildings"] = [b for b in city["buildings"] if not b.get("ref", "").startswith("osm-ext:")]
    city["streets"] = [s for s in city["streets"] if not s.get("id", "").startswith("osm-ext:")]
    buildings = []
    for b in extra["buildings"]:
        if b.get("source") == "raso-catastro":
            continue
        name = b.get("name", "")
        buildings.append({"ref": "osm-ext:" + b["ref"].removeprefix("osm:"),
                         "floors": b.get("floors"), "polygons": [[b["ring"]]],
                         "source": "OpenStreetMap", "name": name,
                         "landmark": "parador" if "parador" in name.lower() else ""})
    city["buildings"].extend(buildings)

    segment_counts = {}
    streets = []
    for road in extra["roads"]:
        if road.get("area") or len(road.get("points", [])) < 2:
            continue
        osm_id = road["osmId"]
        segment_counts[osm_id] = segment_counts.get(osm_id, 0) + 1
        streets.append({"id": f"osm-ext:{osm_id}:{segment_counts[osm_id]}",
                        "name": road.get("name", ""), "points": road["points"],
                        "area": False, "kind": road.get("highway", "residential"),
                        "surface": road.get("surface", ""), "oneway": road.get("oneway", "")})
    city["streets"].extend(streets)
    city["bounds"] = extra["bounds"]
    city["attribution"] = "OpenStreetMap contributors · ODbL 1.0"

    parador_path = next(p["points"] for p in extra["routes"]["parador"]["paths"]
                        if p["osmId"] == "27611498")
    bebricio_points = []
    for path in extra["routes"]["bebricio"]["paths"]:
        points = list(reversed(path["points"]))
        bebricio_points.extend(points if not bebricio_points else points[1:])
    city["route"]["extendedRoutes"] = [
        {"id": "parador", "label": "Parador · Paseo del Mercadal",
         "at": [-38, -501], "toward": [-34, -517], "points": parador_path},
        {"id": "valvanera-bebricio", "label": "Valvanera · por Bebricio",
         "at": [-687, -484], "toward": [-693, -490],
         "points": bebricio_points},
        {"id": "valvanera-gallarza", "label": "Valvanera · por General Gallarza",
         "at": [-600, -574], "toward": [-604, -579],
         "points": extra["routes"]["gallarza"]["paths"][0]["points"]},
        {"id": "sector-b5", "label": "Barrio B5 · Río Oja",
         "at": [-463, -961], "toward": [-460, -1117],
         "streetIds": list(extra["routes"]["b5"]["paths"][i]["osmId"]
                            for i in range(len(extra["routes"]["b5"]["paths"])))},
    ]

    merged_height = merge_elevation(elevation, extra_elevation, extra["bounds"])
    city_path.write_text(json.dumps(city, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    height_path.write_text(json.dumps(merged_height, separators=(",", ":")), encoding="utf-8")
    print(f"Juego unificado: {len(buildings)} edificios y {len(streets)} tramos de calles nuevos; relieve {merged_height['size'][0]}×{merged_height['size'][1]}.")


if __name__ == "__main__":
    main()
