"""Original illustrative landscape and Natural Earth polar overview; no sea ice inference."""
import json
import math
from pathlib import Path
from pyproj import Transformer

ROOT = Path(__file__).resolve().parents[2]
images = ROOT / 'public/images'
sky = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1100"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0b1520"/><stop offset="1" stop-color="#68818e"/></linearGradient><linearGradient id="ice" x2=".2" y2="1"><stop stop-color="#bccbd0"/><stop offset="1" stop-color="#244458"/></linearGradient></defs><path fill="url(#sky)" d="M0 0H1800V1100H0Z"/><path fill="#758e9c" d="M0 610L150 555 260 582 420 410 560 525 720 470 850 560 1040 320 1240 535 1360 450 1510 555 1650 400 1800 540V1100H0Z"/><path fill="#c0cdd0" d="M420 410L350 540 410 510 438 550 460 505 560 525Z M1040 320L960 490 1025 455 1085 490 1100 440 1240 535Z M1650 400L1560 535 1620 500 1670 535 1690 485 1800 540Z"/><path fill="#365264" d="M0 690L280 585 430 640 630 550 850 690 1090 540 1280 650 1450 570 1800 660V1100H0Z"/><path fill="url(#ice)" d="M0 760L400 700 700 755 1100 680 1420 725 1800 670V1100H0Z"/>'''
for i in range(22):
    x = i * 93
    sky += f'<path d="M{x} 1100L{800+(x-800)*.2:.1f} 750" stroke="#0b1520" opacity=".25" fill="none" stroke-width="{1+i%3}"/>'
sky += '<path d="M0 900L460 846 900 895 1400 810 1800 850" stroke="#d2d9d6" fill="none" opacity=".4"/></svg>'
(images / 'polar-landscape.svg').write_text(sky, encoding='utf-8')
geo = json.loads((ROOT / 'public/data/land-110m.geojson').read_text())
transform = Transformer.from_crs(4326, 3031, always_xy=True)
paths = []
antarctic_features = []
for feature in geo['features']:
    geom = feature['geometry']
    polygons = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    for polygon in polygons:
        if not all(p[1] < -60 for p in polygon[0]):
            continue
        antarctic_features.append({'type': 'Feature', 'properties': {}, 'geometry': {'type': 'Polygon', 'coordinates': polygon}})
        for ring in polygon:
            points = [transform.transform(*p[:2]) for p in ring]
            paths.append('M' + 'L'.join(f'{500+x/8500:.2f},{500-y/8500:.2f}' for x,y in points) + 'Z')
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><g fill="none" stroke="#a5bec9" opacity=".25">'
for r in [100,200,300,400,480]: svg += f'<circle cx="500" cy="500" r="{r}"/>'
for a in range(0,360,15):
    svg += f'<path d="M500 500L{500+480*math.cos(math.radians(a)):.2f} {500+480*math.sin(math.radians(a)):.2f}"/>'
svg += '</g><path d="' + ''.join(paths) + '" fill="#a5bec9" fill-opacity=".2" stroke="#a5bec9" stroke-width="1.5"/><circle cx="500" cy="500" r="3" fill="#c5a16a"/></svg>'
(images / 'antarctica-overview.svg').write_text(svg, encoding='utf-8')
(ROOT / 'public/data/antarctica-110m.geojson').write_text(json.dumps({'type': 'FeatureCollection', 'features': antarctic_features}, separators=(',', ':')), encoding='utf-8')
