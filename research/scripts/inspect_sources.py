"""Local source inspection: PDF text with page boundaries and ZIP metadata, no coordinate extraction."""
import json
from pathlib import Path
import struct
import zipfile
import pymupdf
from pyproj import CRS

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'research/data/raw/phase-03a'
OUT = ROOT / 'research/data/processed/phase-03a'

def run():
    OUT.mkdir(parents=True, exist_ok=True)
    pdfs = {}
    for filename in ['bams-accepted.pdf', 'james-caird-navigation-2018.pdf']:
        doc = pymupdf.open(RAW / filename)
        pages = [page.get_text() for page in doc]
        (OUT / (filename + '.txt')).write_text('\n'.join(f'\n--- PDF PAGE {i+1} ---\n{text}' for i, text in enumerate(pages)), encoding='utf-8')
        pdfs[filename] = {'pages': len(doc), 'metadata': doc.metadata,
                          'note': 'Text extraction for research; verify scans visually before transcribing coordinates.'}
        for i in ([0, 16, 17, 18] if filename.startswith('james') else [0, 19]):
            if i < len(doc):
                doc[i].get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2)).save(OUT / f'{filename}-page-{i+1}.png')
        doc.close()
    with zipfile.ZipFile(RAW / 'bas-coastline-v712.zip') as archive:
        prj = next(n for n in archive.namelist() if n.endswith('.prj'))
        crs = CRS.from_wkt(archive.read(prj).decode())
        shp = next(n for n in archive.namelist() if n.endswith('.shp'))
        shx = next(n for n in archive.namelist() if n.endswith('.shx'))
        with archive.open(shp) as stream:
            header = stream.read(100)
        geo = {'members': [{'name': i.filename, 'bytes': i.file_size} for i in archive.infolist()],
               'epsg': crs.to_epsg(), 'shape_type': struct.unpack('<i', header[32:36])[0],
               'bbox_projected_metres': list(struct.unpack('<4d', header[36:68])),
               'indexed_feature_count': (archive.getinfo(shx).file_size - 100) // 8,
               'validation': 'ZIP CRC and CRS/header/index inspection only; topology and attributes not fully audited'}
        geo['zip_crc_error_member'] = archive.testzip()
    result = {'pdfs': pdfs, 'bas_coastline': geo}
    path = ROOT / 'research/reports/source-inspection.json'
    path.write_text(json.dumps(result, indent=2), encoding='utf-8')
    return result

if __name__ == '__main__':
    print(json.dumps(run(), indent=2))
