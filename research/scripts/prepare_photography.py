"""Resize verified downloaded photographs only: no AI, recoloring or content changes."""
from pathlib import Path
from PIL import Image, ImageOps
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
ORIGINALS = ROOT / 'research/data/photography-originals'
records = {}
for source, folder, name, widths in [
    ('hero-a.jpg', 'cinematic', 'iceberg', [1000, 1600, 2400]),
    ('hero-b.jpg', 'cinematic', 'alternative-b', [1200]),
    ('hero-c.jpg', 'cinematic', 'alternative-c', [1200]),
    ('hero-d.jpg', 'cinematic', 'alternative-d', [1200]),
    ('endurance.jpg', 'historical', 'endurance', [700, 1400, 2200]),
    ('crew.jpg', 'historical', 'elephant-island', [700, 1348]),
    ('radar.jpg', 'satellite', 'weddell-radar', [1000, 2000, 3500]),
]:
    path = ORIGINALS / source
    image = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    outputs = []
    for width in widths:
        width = min(width, image.width)
        resized = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
        output = ROOT / f'public/images/{folder}/{name}-{width}.webp'
        output.parent.mkdir(exist_ok=True, parents=True)
        resized.save(output, 'WEBP', quality=86, method=6)
        outputs.append({'file': str(output.relative_to(ROOT)).replace('\\', '/'), 'dimensions': list(resized.size), 'bytes': output.stat().st_size})
    records[source] = {'originalDimensions': list(image.size), 'originalBytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest(), 'outputs': outputs}
(ROOT / 'public/data/photography-files.json').write_text(json.dumps(records, indent=2), encoding='utf-8')
# Candidate A also needs a review-size image; the selected high-resolution file is the production asset.
review = ImageOps.contain(Image.open(ORIGINALS / 'hero-a.jpg'), (1200, 900))
review.save(ROOT / 'public/images/cinematic/alternative-a.webp', 'WEBP', quality=85)
