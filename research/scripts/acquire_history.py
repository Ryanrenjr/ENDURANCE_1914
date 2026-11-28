"""Pinned, bounded research downloads. No authentication, redistribution or route output."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
import json
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'research/data/raw/phase-03a'
CATALOG = ROOT / 'research/sources/acquisition.json'
REVISION = 'e0de4d733458a8d055bae1a41397ff3d66ab85a6'
BASE = f'https://raw.githubusercontent.com/oldweather/Expeditions/{REVISION}/'
PATHS = [
    'voyages/endurance_1914-6/as_digitised/Endurance_positions.txt',
    'voyages/endurance_1914-6/as_digitised/ENDURANCE_1914-1915.txt',
    'voyages/endurance_1914-6/as_digitised/JAMES_CAIRD_LOG-APRIL-MAY_1916.txt',
    'voyages/endurance_1914-6/as_digitised/SHACKLETON_RELIEF_EXPEDITION-JULY_TO_AUGUST_1916.txt',
    'voyages/endurance_1914-6/as_digitised/Drift in pack ice in Weddell Sea 1916.xlsx',
    'voyages/endurance_1914-6/scripts/Endurance_to_imma.perl',
    'voyages/endurance_1914-6/scripts/James_Caird_to_imma.perl',
    'voyages/endurance_1914-6/scripts/Emma+Yelcho_to_imma.perl',
    'imma/Endurance_1914-16.imma', 'imma/James_Caird_1916.imma', 'imma/Emma+Yelcho_1916.imma',
    'docs/instructions.rst', 'docs/credits.rst',
]
TARGETS = [(Path(p).name, BASE + quote(p, safe='/')) for p in PATHS] + [
    ('south-5199.txt', 'https://www.gutenberg.org/ebooks/5199.txt.utf-8'),
    ('south-catalog.html', 'https://www.gutenberg.org/ebooks/5199'),
    ('south-original.html', 'https://www.gutenberg.org/files/5199/5199-h/5199-h.htm'),
    ('south-cornell-metadata.json', 'https://archive.org/metadata/cu31924032382529'),
    ('south-cornell-ocr.txt', 'https://archive.org/download/cu31924032382529/cu31924032382529_djvu.txt'),
    ('seasonal-pressure-collection.json', 'https://api.figshare.com/v2/collections/6765447'),
    ('sea-ice-collection.json', 'https://api.figshare.com/v2/collections/5709767'),
    ('seasonal-pressure-items.json', 'https://api.figshare.com/v2/collections/6765447/articles?page_size=100'),
    ('sea-ice-items.json', 'https://api.figshare.com/v2/collections/5709767/articles?page_size=100'),
    ('sofi-bas.html', 'https://data.bas.ac.uk/full-record.php?id=GB/NERC/BAS/PDC/00802'),
    ('oldweather-itae.html', 'https://oldweather.org/Expeditions/voyages/Imperial_trans_antarctic.html'),
    ('hgss-2023.html', 'https://hgss.copernicus.org/articles/14/1/2023/'),
    ('bams-2025.html', 'https://journals.ametsoc.org/view/journals/bams/106/9/BAMS-D-24-0208.1.xml'),
    ('bams-accepted-repository.html', 'https://eprints.whiterose.ac.uk/id/eprint/232643/'),
    ('bams-accepted.pdf', 'https://eprints.whiterose.ac.uk/id/eprint/232643/8/fogt_etal_2025_endurance_BAMS_revised2_clean.pdf'),
    ('james-caird-navigation-2018.pdf', 'https://cms.canterburymuseum.com/assets/Navigation-of-the-James-Caird-on-the-Shackleton-Expedition.pdf?v=1678156674'),
    ('worsley-nz-catalog.html', 'https://natlib.govt.nz/records/23126252'),
    ('noon-nls-catalog.html', 'https://manuscripts.nls.uk/repositories/2/archival_objects/77083'),
    ('bas-add.html', 'https://www.bas.ac.uk/project/add/'),
    ('bas-coastline-v712-verified.html', 'https://data.bas.ac.uk/records/dbaf29f5-c8dc-4e79-aeb1-1df316e951ec.html'),
    ('endurance22-discovery.html', 'https://endurance22.org/endurance-is-found'),
    ('bas-coastline-v712.zip', 'https://ramadda.data.bas.ac.uk/repository/entry/get/add_coastline_high_res_line_v7_12.shp.zip?entryid=synth%3Adbaf29f5-c8dc-4e79-aeb1-1df316e951ec%3AL2FkZF9jb2FzdGxpbmVfaGlnaF9yZXNfbGluZV92N18xMi5zaHAuemlw'),
]

def acquire(target):
    name, url = target
    path = RAW / name
    result = {'filename': name, 'url': url, 'upstream_revision': REVISION if url.startswith(BASE) else None,
              'retrieved_at_utc': datetime.now(timezone.utc).isoformat(), 'local_path': str(path.relative_to(ROOT)).replace('\\', '/')}
    try:
        if path.exists():
            data = path.read_bytes()
            result['method'] = 'local cache; original retrieval timestamp retained where available'
        else:
            with urlopen(Request(url, headers={'User-Agent': 'ENDURANCE1914 research provenance/1.0'}), timeout=25) as response:
                limit = 64_000_000 if name.endswith(('.zip', '.pdf')) else 8_000_000
                data = response.read(limit + 1)
                if len(data) > limit:
                    raise ValueError('Research download limit exceeded')
                result.update(final_url=response.url, content_type=response.headers.get('Content-Type'), http_status=response.status)
            path.write_bytes(data)
            result['method'] = 'HTTPS GET; original bytes unmodified'
        result.update(status='downloaded', bytes=len(data), sha256=sha256(data).hexdigest())
        if b'_Incapsula_Resource' in data and len(data) < 3000:
            result.update(status='blocked', reason='HTTP 200 returned an anti-bot challenge, not catalogue content')
        if name.endswith('.pdf') and not data.startswith(b'%PDF'):
            result.update(status='blocked', reason='Response is not a PDF')
        if name.endswith('.zip') and not data.startswith(b'PK'):
            result.update(status='blocked', reason='Response is not a ZIP archive')
    except Exception as error:
        result.update(status='blocked', reason=str(error))
    return result

if __name__ == '__main__':
    RAW.mkdir(parents=True, exist_ok=True)
    CATALOG.parent.mkdir(parents=True, exist_ok=True)
    previous = {r['filename']: r for r in json.loads(CATALOG.read_text())['files']} if CATALOG.exists() else {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(acquire, TARGETS))
    for i, row in enumerate(records):
        if row.get('method', '').startswith('local cache') and row['filename'] in previous:
            records[i]['retrieved_at_utc'] = previous[row['filename']]['retrieved_at_utc']
    CATALOG.write_text(json.dumps({'revision': REVISION, 'raw_data_git_ignored': True, 'files': records}, indent=2), encoding='utf-8')
    for row in records:
        print(row['status'], row['filename'], row.get('bytes', row.get('reason')))
