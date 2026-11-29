"""Prepare verified NASA imagery; no historical data processing or synthesized imagery."""
from pathlib import Path
from PIL import Image
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]
original = ROOT / 'research/data/photography-originals/phase-05/blue-marble-200407.jpg'
original_hash = hashlib.sha256(original.read_bytes()).hexdigest()
if original_hash != 'f55226d46d27e05511f2118dc6aa24f5dbf9b6b2cddc87cc6e0e7dd067c00b11':
    raise ValueError('NASA source bytes differ from the reviewed original; re-verify before publishing')
image = Image.open(original).convert('RGB')
if image.size != (5400, 2700):
    raise ValueError('Unexpected NASA source dimensions')
output = ROOT / 'public/images/earth/blue-marble-2048.webp'
output.parent.mkdir(parents=True, exist_ok=True)
image.resize((2048, 1024), Image.Resampling.LANCZOS).save(output, 'WEBP', quality=86, method=6)
manifest = {
    'id': 'blue-marble-200407', 'category': 'satellite',
    'author': 'Reto Stöckli / NASA Earth Observatory',
    'sourceUrl': 'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/',
    'downloadUrl': 'https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/july/world.200407.3x5400x2700.jpg',
    'observedPeriod': '2004-07', 'kind': 'Modern Observation',
    'description': 'Cloud-free monthly land-surface composite, not a single photograph or 1915 sea ice',
    'license': 'NASA media usage guidelines: educational/informational use, no endorsement; source credit retained',
    'licenseUrl': 'https://www.nasa.gov/nasa-brand-center/images-and-media/', 'verification': 'verified',
    'originalDimensions': list(image.size), 'originalSha256': original_hash,
    'originalFile': original.relative_to(ROOT).as_posix(), 'retrievedAt': '2026-11-29',
    'outputs': [{'file': output.relative_to(ROOT).as_posix(), 'dimensions': [2048, 1024], 'bytes': output.stat().st_size}],
    'processing': 'Proportional reduction and WebP encoding; no content synthesis',
}
(ROOT / 'public/data/experience-assets.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('NASA original:', image.size, 'optimized bytes:', output.stat().st_size)
