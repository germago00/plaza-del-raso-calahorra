"""Pack the integer IGN height grid as little-endian Int16 for faster loading."""
import json
import gzip
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "sol62" / "data"
source = json.loads((DATA / "elevation.json").read_text(encoding="utf-8"))
values = source.pop("values")
if any(value < -32768 or value > 32767 for value in values):
    raise ValueError("El MDT contiene alturas fuera del rango Int16.")
binary = struct.pack("<" + "h" * len(values), *values)
(DATA / "elevation.bin").write_bytes(binary)
(DATA / "elevation.bin.gz").write_bytes(gzip.compress(binary, compresslevel=6, mtime=0))
(DATA / "elevation-meta.json").write_text(
    json.dumps(source, separators=(",", ":")), encoding="utf-8")
print(f"MDT empaquetado: {len(values):,} celdas; "
      f"{len(binary):,} bytes sin comprimir, "
      f"{(DATA / 'elevation.bin.gz').stat().st_size:,} bytes comprimido.")
