"""Convert the IGN WCS GeoTIFF to a compact grid in the game's local coordinates."""
import json
import math
import sys
from pathlib import Path
from PIL import Image

LAT, LON = 42.30153, -1.96119
SCALE_X = 111320 * math.cos(math.radians(LAT))
SCALE_Z = 111125

source, output = map(Path, sys.argv[1:])
raster = Image.open(source)
column, row, _, lon, lat, _ = raster.tag_v2[33922]
pixel_x, pixel_z, _ = raster.tag_v2[33550]
width, height = raster.size
if raster.mode not in {"F", "I", "I;16"} or min(raster.getextrema()) < 0:
    raise ValueError("Se esperaba un GeoTIFF numérico con cotas válidas del MDT05.")

# GeoTIFF RasterPixelIsArea stores a tie point at a pixel corner.
keys = raster.tag_v2[34735]
raster_type = next(keys[i+3] for i in range(4,len(keys),4) if keys[i]==1025)
offset = .5 if raster_type == 1 else 0
grid = dict(
    origin=[
        round((lon+(offset-column)*pixel_x-LON)*SCALE_X,5),
        round((LAT-lat+(offset-row)*pixel_z)*SCALE_Z,5),
    ],
    step=[round(pixel_x*SCALE_X,6),round(pixel_z*SCALE_Z,6)],
    size=[width,height],
    metresAboveSeaLevel=345,
    # Preserve the source's metre quantization.
    values=list(raster.get_flattened_data()),
)
output.write_text(json.dumps(grid,separators=(",",":")),encoding="utf-8")
