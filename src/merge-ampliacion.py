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


def segment_inside(a, b, bounds):
    dx,dz=b[0]-a[0],b[1]-a[1]
    lo,hi=0.0,1.0
    for p,q in ((-dx,a[0]-bounds[0]),(dx,bounds[1]-a[0]),
                (-dz,a[1]-bounds[2]),(dz,bounds[3]-a[1])):
        if abs(p)<1e-12:
            if q<0:return None
            continue
        t=q/p
        if p<0:lo=max(lo,t)
        else:hi=min(hi,t)
        if lo>hi:return None
    return lo,hi


def outside_parts(points,bounds):
    """Split a new road at the prior map edge so existing routes are untouched."""
    parts=[]; current=[]
    def flush():
        nonlocal current
        if len(current)>=2:parts.append(current)
        current=[]
    for a,b in zip(points,points[1:]):
        inside=segment_inside(a,b,bounds)
        pieces=[]
        if inside is None:
            mid=[(a[0]+b[0])/2,(a[1]+b[1])/2]
            if not(bounds[0]<=mid[0]<=bounds[1] and bounds[2]<=mid[1]<=bounds[3]):pieces=[[a,b]]
        else:
            lo,hi=inside
            at=lambda t:[round(a[k]+(b[k]-a[k])*t,2) for k in range(2)]
            if lo>1e-7:pieces.append([a,at(lo)])
            if hi<1-1e-7:pieces.append([at(hi),b])
        if not pieces:
            flush();continue
        for i,piece in enumerate(pieces):
            if current and math.hypot(current[-1][0]-piece[0][0],current[-1][1]-piece[0][1])<.06:
                current.append(piece[-1])
            else:
                flush();current=piece.copy()
            if i<len(pieces)-1:flush()
    flush()
    return parts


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

    # Keep every earlier OSM feature byte-for-byte; add only geometry beyond the
    # current city bounds, so already tuned streets and buildings never shift.
    previous_bounds=city.get("bounds",[-1150,180,-1350,130])
    existing_building_ids={b.get("ref","").removeprefix("osm-ext:") for b in city["buildings"]}
    buildings = []
    for b in extra["buildings"]:
        if b.get("source") == "raso-catastro":
            continue
        identity=b["ref"].removeprefix("osm:")
        if identity in existing_building_ids:continue
        ring=b["ring"][:-1]
        centre=[sum(p[i] for p in ring)/len(ring) for i in range(2)]
        if previous_bounds[0]<=centre[0]<=previous_bounds[1] and previous_bounds[2]<=centre[1]<=previous_bounds[3]:continue
        name = b.get("name", "")
        buildings.append({"ref": "osm-ext:" + identity,
                         "floors": b.get("floors"), "polygons": [[b["ring"]]],
                         "source": "OpenStreetMap", "name": name,
                         "landmark": "parador" if "parador" in name.lower() else ""})
    city["buildings"].extend(buildings)

    segment_counts = {}
    streets = []
    for s in city["streets"]:
        parts=s.get("id","").split(":")
        if len(parts)>2 and parts[0]=="osm-ext":segment_counts[parts[1]]=max(segment_counts.get(parts[1],0),int(parts[2]))
    for road in extra["roads"]:
        if road.get("area") or len(road.get("points", [])) < 2:
            continue
        osm_id = road["osmId"]
        pieces=outside_parts(road["points"],previous_bounds)
        for points in pieces:
            segment_counts[osm_id]=segment_counts.get(osm_id,0)+1
            streets.append({"id":f"osm-ext:{osm_id}:{segment_counts[osm_id]}",
                            "name":road.get("name",""),"points":points,
                            "area":False,"kind":road.get("highway","residential"),
                            "surface":road.get("surface",""),"oneway":road.get("oneway","")})
    city["streets"].extend(streets)
    areas=city.setdefault("areas",[])
    existing_area_ids={a.get("id") for a in areas}
    for area in extra.get("areas",[]):
        ring=area.get("ring",[])[:-1]
        if not ring:continue
        centre=[sum(p[i] for p in ring)/len(ring) for i in range(2)]
        if any(previous_bounds[0]<=p[0]<=previous_bounds[1] and previous_bounds[2]<=p[1]<=previous_bounds[3] for p in ring):continue
        identity="osm-ext:"+area["osmId"]
        if identity in existing_area_ids:continue
        areas.append({"id":identity,"name":area.get("name",""),"kind":area.get("kind","green"),"ring":area["ring"]})
        existing_area_ids.add(identity)
    city["bounds"] = extra["bounds"]
    city["attribution"] = "OpenStreetMap contributors · ODbL 1.0"

    parador_path = next(p["points"] for p in extra["routes"]["parador"]["paths"]
                        if p["osmId"] == "27611498")
    bebricio_points = []
    for path in extra["routes"]["bebricio"]["paths"]:
        points = list(reversed(path["points"]))
        bebricio_points.extend(points if not bebricio_points else points[1:])
    if not city["route"].get("extendedRoutes"):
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
