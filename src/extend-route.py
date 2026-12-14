"""Extend the documented Raso extract along the mapped route to Quintiliano."""
import json
import math
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

base, osm, output, *cadastral = map(Path, sys.argv[1:])
data = json.loads(base.read_text(encoding="utf-8"))
lat, lon = data["origin"]
scale = 111320 * math.cos(math.radians(lat))


def local(a, b):
    return [round((b-lon)*scale, 2), round((lat-a)*111125, 2)]


def tags(element):
    return {t.get("k"): t.get("v") for t in element.findall("tag")}


def distance(p, a, b):
    dx, dz = b[0]-a[0], b[1]-a[1]
    u = max(0, min(1, ((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz or 1)))
    return math.hypot(p[0]-a[0]-u*dx, p[1]-a[1]-u*dz)


def inside(p, ring):
    x, z = p
    return sum((a[1]>z)!=(b[1]>z) and x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]
               for a, b in zip(ring, ring[1:]+ring[:1])) % 2


root = ET.parse(osm)
nodes = {n.get("id"): local(float(n.get("lat")), float(n.get("lon"))) for n in root.findall("node")}
ways = {w.get("id"): (tags(w), [nodes[n.get("ref")] for n in w.findall("nd")]) for w in root.findall("way")}
route_ids = ("4306270", "539114763", "4498152", "146233005")
route = [ways[i][1] for i in route_ids]
segments = [(a,b) for line in route for a,b in zip(line,line[1:])]


def close(p, radius):
    return any(distance(p,a,b)<radius for a,b in segments)


streets = {s["id"]: s for s in data["streets"]}
for ident, (meta, ring) in ways.items():
    if "highway" not in meta or meta["highway"] in {"steps","path","service"}:
        continue
    selected = [k for k,(a,b) in enumerate(zip(ring,ring[1:]))
                if close(a,55) or close(b,55) or close([(a[0]+b[0])/2,(a[1]+b[1])/2],55)]
    if not selected:
        continue
    pts = ring if meta.get("area")=="yes" else ring[min(selected):max(selected)+2]
    streets[ident] = dict(id=ident, name=meta.get("name",""), points=pts,
                         area=meta.get("area")=="yes", kind=meta["highway"])
data["streets"] = list(streets.values())


def unpack(element):
    coords = list(map(float,element.find(".//{*}posList").text.split()))
    return [local(a,b) for a,b in zip(coords[::2],coords[1::2])]


buildings = {b["ref"]: b for b in data["buildings"]}
hall = ways["95686486"][1]
courtyard = ways["1342493850"][1]
hall_centre = [-318,-232]
for path in cadastral:
    for b in ET.parse(path).findall(".//{*}Building"):
        ref = b.get("{http://www.opengis.net/gml/3.2}id").split(".")[-1]
        polygons = [[unpack(p.find("{*}exterior")),*map(unpack,p.findall("{*}interior"))]
                    for p in b.findall(".//{*}PolygonPatch") if p.find("{*}exterior") is not None]
        if polygons and any(close(point,52) for r in polygons for point in r[0]):
            floors = b.findtext(".//{*}numberOfFloorsAboveGround")
            buildings.setdefault(ref,dict(ref=ref, floors=int(floors) if floors else None, polygons=polygons))

hall_ref = next((b["ref"] for b in buildings.values()
                 if any(inside(hall_centre,r[0]) or inside([-313,-224],r[0]) for r in b["polygons"])),None)
if hall_ref:
    buildings[hall_ref]["landmark"] = "hall"
else:
    buildings["osm:18418911"] = dict(ref="osm:18418911",floors=3,polygons=[[hall,courtyard]],landmark="hall")

coverage = [r[0] for b in buildings.values() for r in b["polygons"]]
for ident,(meta,ring) in ways.items():
    if "building" not in meta or ident in {"95686486","1342493850"} or len(ring)<4 or ring[0]!=ring[-1]:
        continue
    middle = [sum(p[i] for p in ring[:-1])/(len(ring)-1) for i in range(2)]
    if close(middle,48) and not any(inside(middle,r) for r in coverage):
        levels = meta.get("building:levels","")
        ref = "osm:"+ident
        buildings[ref] = dict(ref=ref,floors=int(levels) if levels.isdigit() else None,polygons=[[ring]])
data["buildings"] = list(buildings.values())
data["route"] = dict(ids=list(route_ids),hall=hall,fountain=ways["1341605236"][1],
                     mercadal=ways["24369900"][1],monuments=[
                         dict(id=n.get("id"), name=tags(n).get("name",""), point=nodes[n.get("id")])
                         for n in root.findall("node") if tags(n).get("historic") in {"monument","memorial"}
                         and close(nodes[n.get("id")],27)])
output.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
