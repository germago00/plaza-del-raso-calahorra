"""Convert the public INSPIRE BU and OSM extracts into a local metre grid."""
import json
import math
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

LAT, LON = 42.30153, -1.96119
SCALE_X = 111320 * math.cos(math.radians(LAT))


def local(lat, lon):
    return [round((lon - LON) * SCALE_X, 2), round((LAT - lat) * 111125, 2)]


def ring(element):
    values = list(map(float, element.find('.//{*}posList').text.split()))
    return [local(a, b) for a, b in zip(values[::2], values[1::2])]


buildings = []
for building in ET.parse(sys.argv[1]).findall('.//{*}Building'):
    ref = building.get('{http://www.opengis.net/gml/3.2}id').split('.')[-1]
    floors = building.findtext('.//{*}numberOfFloorsAboveGround')
    polygons = []
    for polygon in building.findall('.//{*}PolygonPatch'):
        exterior = polygon.find('{*}exterior')
        if exterior is not None:
            polygons.append([ring(exterior), *map(ring, polygon.findall('{*}interior'))])
    if polygons:
        buildings.append(dict(ref=ref, floors=int(floors) if floors else None, polygons=polygons))

osm = ET.parse(sys.argv[2])
nodes = {n.get('id'): local(float(n.get('lat')), float(n.get('lon'))) for n in osm.findall('node')}
streets, sites = [], []
for way in osm.findall('way'):
    tags = {t.get('k'): t.get('v') for t in way.findall('tag')}
    points = [nodes[n.get('ref')] for n in way.findall('nd') if n.get('ref') in nodes]
    if len(points) < 2:
        continue
    identity = dict(id=way.get('id'), name=tags.get('name', ''), points=points)
    if 'highway' in tags and tags['highway'] not in ('steps', 'path'):
        streets.append(identity | dict(area=tags.get('area') == 'yes', kind=tags['highway']))
    elif 'building' in tags:
        sites.append(identity)

Path(sys.argv[3]).write_text(json.dumps(dict(origin=[LAT, LON], buildings=buildings, streets=streets, sites=sites),
                                       ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
