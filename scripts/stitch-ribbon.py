import base64
import io
import json
import sys
from pathlib import Path

from PIL import Image

meta = json.loads(Path(sys.argv[1]).read_text())
bufs = [base64.b64decode(b) for b in meta["bufs"]]
w, sh = meta["w"], meta["sh"]
root = Path(meta["root"])
strip = Image.new("RGBA", (w, sh * len(bufs)), (0, 0, 0, 0))
for i, raw in enumerate(bufs):
    strip.paste(Image.open(io.BytesIO(raw)).convert("RGBA"), (0, i * sh))
png = root / "images" / "ribbon-silk.png"
jpg = root / "images" / "ribbon-silk.jpg"
webp = root / "images" / "ribbon-silk.webp"
from PIL import ImageEnhance

strip = ImageEnhance.Brightness(strip).enhance(1.28)
strip = ImageEnhance.Contrast(strip).enhance(1.12)
strip = ImageEnhance.Color(strip).enhance(1.15)
strip.save(png, optimize=True)
strip.convert("RGB").save(jpg, quality=86, optimize=True, progressive=True)
strip.convert("RGB").save(webp, "WEBP", quality=82, method=6)
for f in (png, jpg, webp):
    print(f.name, round(f.stat().st_size / 1024, 1), "KB")