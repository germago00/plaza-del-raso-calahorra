"""Build the integrated Calahorra urban blockout from OSM and IGN.

Usage:
  python src/generate-ampliacion.py work_osm.xml extension_dem.tif

The inputs are OpenStreetMap XML for the corridor and the IGN MDT05 WCS GeoTIFF.
With --urban, include the complete built-up area inside BOUNDS. Geometry and
elevation are merged into the existing map while its established core remains.
"""
import json
import math
import struct
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "sol62" / "data"
LAT0, LON0 = 42.30153, -1.96119
SCALE_X = 111320 * math.cos(math.radians(LAT0))
SCALE_Z = 111125

# These form the two urban approaches to Avenida de Valvanera, plus the
# Mercadal promenade north from the town hall to the Parador.
ROUTE_WAYS = {
    "parador": ("24369900", "27611498"),
    "bebricio": ("23578019", "1305953478", "1453535338"),
    "gallarza": ("4306617",),
    "valvanera": ("4333454", "8139686", "117065302"),
    "avenida_pilar": ("4306619",),
    # Residential grid of Sector B5 and its adjoining approach streets.
    "b5": ("22977220", "22977221", "24285171", "25535656", "25560946",
           "25560976", "25560977", "25561116", "25561117", "25561136",
           "25561137", "25561138", "25561139", "248604094", "248604095",
           "361070749", "361070750", "843142085", "843142087", "23615589",
           "41856357", "24285170", "4357436", "539114760", "4333409",
           "500325110", "1305953477"),
}
ROUTE_LABELS = {
    "parador": "Paseo del Mercadal → Parador",
    "bebricio": "Ayuntamiento → Bebricio → Valvanera",
    "gallarza": "Ayuntamiento → General Gallarza → Valvanera",
    "valvanera": "Avenida de Valvanera · ambos márgenes",
    "avenida_pilar": "Avenida del Pilar · conexión de barrio",
    "b5": "Sector B5 · malla residencial y calles de conexión",
}
BOUNDS = (-2450.0, 1665.0, -1390.0, 2065.0)  # Calahorra's continuous urban area
URBAN_HIGHWAYS = {"primary", "secondary", "tertiary", "residential", "living_street",
                  "service", "unclassified", "pedestrian", "footway", "path",
                  "cycleway", "steps"}


def local(lat, lon):
    return [round((lon - LON0) * SCALE_X, 2), round((LAT0 - lat) * SCALE_Z, 2)]


def tags(element):
    return {t.get("k"): t.get("v") for t in element.findall("tag")}


def distance(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    u = max(0.0, min(1.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz or 1)))
    return math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dz)


def in_bounds(p):
    return BOUNDS[0] <= p[0] <= BOUNDS[1] and BOUNDS[2] <= p[1] <= BOUNDS[3]


def point_in_ring(point, ring):
    x, z = point
    hit = False
    for i, (a, b) in enumerate(ring):
        c, d = ring[i - 1]
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a:
            hit = not hit
    return hit


def clip_segment(a, b, bounds):
    """Return the t range of a line segment inside a rectangle, if any."""
    dx, dz = b[0] - a[0], b[1] - a[1]
    lo, hi = 0.0, 1.0
    for p, q in ((-dx, a[0]-bounds[0]), (dx, bounds[1]-a[0]),
                 (-dz, a[1]-bounds[2]),
                 (dz, bounds[3]-a[1])):
        if abs(p) < 1e-12:
            if q < 0:return None
            continue
        t=q/p
        if p<0:lo=max(lo,t)
        else:hi=min(hi,t)
        if lo>hi:return None
    return lo,hi


def parse_tiff(path):
    """Read the uncompressed single-band Int16 GeoTIFF returned by IGN WCS."""
    raw = Path(path).read_bytes()
    endian = "<" if raw[:2] == b"II" else ">"
    if struct.unpack_from(endian + "H", raw, 2)[0] != 42:
        raise ValueError("El MDT del IGN no parece un TIFF clásico.")
    ifd = struct.unpack_from(endian + "I", raw, 4)[0]
    count = struct.unpack_from(endian + "H", raw, ifd)[0]
    type_size = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 11: 4, 12: 8}
    fields = {}
    for i in range(count):
        base = ifd + 2 + i * 12
        key, kind, n = struct.unpack_from(endian + "HHI", raw, base)
        size = type_size[kind] * n
        address = base + 8
        value = struct.unpack_from(endian + "I", raw, address)[0] if size > 4 else address
        if kind in (3, 4):
            fmt = "H" if kind == 3 else "I"
            vals = struct.unpack_from(endian + fmt * n, raw, value) if size > 4 else (struct.unpack_from(endian + fmt, raw, value)[0],)
        elif kind == 12:
            vals = struct.unpack_from(endian + "d" * n, raw, value) if size > 4 else (struct.unpack_from(endian + "d", raw, address)[0],)
        else:
            vals = (struct.unpack_from(endian + "I", raw, address)[0],) if size <= 4 else (value,)
        fields[key] = vals

    width, height = fields[256][0], fields[257][0]
    bits, compression = fields[258][0], fields[259][0]
    sample_format, rows_per_strip = fields.get(339, (1,))[0], fields.get(278, (height,))[0]
    if bits != 16 or compression != 1 or sample_format != 2:
        raise ValueError("El MDT recibido debe ser TIFF Int16 sin compresión.")
    offsets, sizes = fields[273], fields[279]
    values = []
    for offset, size in zip(offsets, sizes):
        values.extend(struct.unpack_from(endian + "h" * (size // 2), raw, offset))
    if len(values) != width * height:
        raise ValueError(f"El MDT está incompleto: {len(values)} de {width * height} muestras.")

    # GeoTIFF model tie point (pixel 0,0) and pixel scale; IGN returns EPSG:4326
    # with latitude in the second pixel axis and longitude decreasing in rows.
    scale = fields[33550]
    tie = fields[33922]
    pixel_area = True  # GeoKeyDirectory raster type 1025 = PixelIsArea.
    offset = 0.5 if pixel_area else 0.0
    lon = tie[3] - offset * scale[0]
    lat = tie[4] + offset * scale[1]
    origin = [round((lon - LON0) * SCALE_X, 5), round((LAT0 - lat) * SCALE_Z, 5)]
    step = [round(scale[0] * SCALE_X, 6), round(scale[1] * SCALE_Z, 6)]
    return dict(origin=origin, step=step, size=[width, height], metresAboveSeaLevel=345, values=values)


def main(osm_path, dem_path, urban=False):
    root = ET.parse(osm_path).getroot()
    nodes = {n.get("id"): local(float(n.get("lat")), float(n.get("lon"))) for n in root.findall("node")}
    ways = {}
    for way in root.findall("way"):
        meta = tags(way)
        points = [nodes[n.get("ref")] for n in way.findall("nd") if n.get("ref") in nodes]
        if len(points) >= 2:
            ways[way.get("id")] = (meta, points)

    excluded_areas = []
    for meta, points in ways.values():
        use = meta.get("landuse")
        if use not in {"industrial", "retail"} or points[0] != points[-1] or len(points) < 4:
            continue
        ring = points[:-1]
        centre = [sum(p[i] for p in ring) / len(ring) for i in range(2)]
        if use == "industrial" or (use == "retail" and centre[0] < -1000):
            excluded_areas.append(ring)

    def excluded(point):
        return any(point_in_ring(point, ring) for ring in excluded_areas)

    route_groups = {}
    for group, ids in ROUTE_WAYS.items():
        route_groups[group] = []
        for identity in ids:
            if identity not in ways:
                raise ValueError(f"Falta la vía OSM {identity} del tramo {group}.")
            meta, pts = ways[identity]
            route_groups[group].append(dict(osmId=identity, name=meta.get("name", ""), points=pts))
    route_segments = []
    for paths in route_groups.values():
        for path in paths:
            route_segments.extend(zip(path["points"], path["points"][1:]))

    def route_distance(point):
        return min((distance(point, a, b) for a, b in route_segments), default=1e9)

    roads, areas, buildings = [], [], []
    legacy = json.loads((OUT / "calahorra.json").read_text(encoding="utf-8"))
    old_xy = []
    for building in legacy["buildings"]:
        if building.get("ref", "").startswith("osm-ext:"):
            continue
        for polygon in building.get("polygons", []):
            if polygon:
                old_xy.extend(polygon[0])
    old_bounds = (min(p[0] for p in old_xy)-12, max(p[0] for p in old_xy)+12,
                  min(p[1] for p in old_xy)-12, max(p[1] for p in old_xy)+12)
    hall = next((b for b in legacy["buildings"] if b.get("landmark") == "hall"), None)
    hall_ref = hall.get("ref") if hall else None
    for identity, (meta, pts) in ways.items():
        way_centre = [sum(p[i] for p in pts) / len(pts) for i in range(2)]
        if excluded(way_centre):
            continue
        highway = meta.get("highway")
        closed = len(pts) >= 4 and pts[0] == pts[-1]
        if highway and (not closed or meta.get("area") == "yes") and (not urban or highway in URBAN_HIGHWAYS):
            clipped = []
            if not closed:
                for a, b in zip(pts, pts[1:]):
                    if urban:
                        limits=clip_segment(a,b,BOUNDS)
                        if limits:
                            lo,hi=limits
                            start=[round(a[k]+(b[k]-a[k])*lo,2) for k in range(2)]
                            end=[round(a[k]+(b[k]-a[k])*hi,2) for k in range(2)]
                            if not clipped or math.hypot(clipped[-1][0]-start[0],clipped[-1][1]-start[1])>.06:
                                if len(clipped)>=2: roads.append(dict(osmId=identity,name=meta.get("name",""),highway=highway,surface=meta.get("surface",""),oneway=meta.get("oneway",""),area=False,points=clipped))
                                clipped=[start]
                            clipped.append(end)
                        elif len(clipped)>=2:
                            roads.append(dict(osmId=identity,name=meta.get("name",""),highway=highway,surface=meta.get("surface",""),oneway=meta.get("oneway",""),area=False,points=clipped))
                            clipped=[]
                    else:
                        middle=[(a[0]+b[0])/2,(a[1]+b[1])/2]
                        keep=in_bounds(middle) and min(route_distance(a),route_distance(middle),route_distance(b))<105
                        if keep:
                            if not clipped or clipped[-1]!=a: clipped.append(a)
                            clipped.append(b)
                        elif len(clipped)>=2:
                            roads.append(dict(osmId=identity,name=meta.get("name",""),highway=highway,surface=meta.get("surface",""),oneway=meta.get("oneway",""),area=False,points=clipped))
                            clipped=[]
                if len(clipped)>=2:
                    roads.append(dict(osmId=identity,name=meta.get("name",""),highway=highway,surface=meta.get("surface",""),oneway=meta.get("oneway",""),area=False,points=clipped))
            elif any(in_bounds(p) for p in pts) and (urban or min((route_distance(p) for p in pts), default=1e9) < 105):
                roads.append(dict(
                    osmId=identity, name=meta.get("name", ""), highway=highway,
                    surface=meta.get("surface", ""), oneway=meta.get("oneway", ""),
                    area=True, points=pts,
                ))

        if meta.get("building") and closed and any(in_bounds(p) for p in pts):
            ring = pts[:-1]
            centre = [sum(p[i] for p in ring) / len(ring) for i in range(2)]
            # The Raso's Catastro footprints are kept verbatim below.
            in_old_scene = old_bounds[0] <= centre[0] <= old_bounds[1] and old_bounds[2] <= centre[1] <= old_bounds[3]
            if (urban or route_distance(centre) < 145) and not in_old_scene and (not urban or in_bounds(centre)) and not excluded(centre):
                floors = meta.get("building:levels", "")
                buildings.append(dict(
                    ref="osm:" + identity, name=meta.get("name", ""),
                    type=meta.get("building", "yes"), floors=int(floors) if floors.isdigit() else None,
                    tags={k: v for k, v in meta.items() if k.startswith("addr:") or k in {"shop", "tourism", "amenity", "historic"}},
                    ring=pts,
                ))

        if (meta.get("leisure") or meta.get("landuse") in {"grass", "meadow", "recreation_ground", "park"}) and closed and any(in_bounds(p) for p in pts):
            ring = pts[:-1]
            centre = [sum(p[i] for p in ring) / len(ring) for i in range(2)]
            if urban or route_distance(centre) < 100:
                areas.append(dict(osmId=identity, name=meta.get("name", ""), kind=meta.get("leisure", meta.get("landuse", "green")), ring=pts))

    places = []
    for node in root.findall("node"):
        meta = tags(node)
        if not (meta.get("name") or meta.get("shop") or meta.get("amenity") or meta.get("tourism")):
            continue
        point = nodes.get(node.get("id"))
        if point and in_bounds(point) and (urban or route_distance(point) < 100) and not excluded(point):
            places.append(dict(osmId=node.get("id"), name=meta.get("name", ""), point=point,
                               kind=meta.get("shop", meta.get("amenity", meta.get("tourism", "place")))))

    result = dict(
        origin=[LAT0, LON0], bounds=list(BOUNDS),
        destinations=[
            dict(id="ayuntamiento", name="Ayuntamiento", point=[-305, -208], route="start"),
            dict(id="parador", name="Parador · Paseo del Mercadal", point=[0, -493], route="parador"),
            dict(id="valvanera-bebricio", name="Valvanera · llegada por Bebricio", point=[-693, -490], route="bebricio"),
            dict(id="valvanera-gallarza", name="Valvanera · llegada por General Gallarza", point=[-604, -575], route="gallarza"),
        ],
        routes={key: dict(label=ROUTE_LABELS[key], paths=value) for key, value in route_groups.items()},
        coverage="urban" if urban else "corridor",
        roads=roads, areas=areas, buildings=buildings, places=places,
        attribution="OpenStreetMap contributors · ODbL 1.0",
    )
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "ampliacion.json").write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (OUT / "ampliacion-elevation.json").write_text(json.dumps(parse_tiff(dem_path), separators=(",", ":")), encoding="utf-8")
    print(f"Ampliación preparada: {len(roads)} vías, {len(buildings)} edificios, {len(areas)} zonas verdes, {len(places)} lugares.")


if __name__ == "__main__":
    if len(sys.argv) not in (3,4) or (len(sys.argv)==4 and sys.argv[3]!="--urban"):
        raise SystemExit("Uso: python src/generate-ampliacion.py <mapa-osm.xml> <mdt05-ign.tif> [--urban]")
    main(sys.argv[1], sys.argv[2], len(sys.argv)==4)
