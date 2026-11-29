"""Reproducible public visual preparation, separate from historical research ETL.

Inputs live in ignored .tools/media-originals/phase-06. No historical coordinates.
"""
from pathlib import Path
import hashlib
import json
import re
import zipfile
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from pyproj import Transformer
import shapefile
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
ORIGINAL = ROOT / '.tools/media-originals/phase-06'
OUT = ROOT / 'public/images/geography'
OUT.mkdir(parents=True, exist_ok=True)
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()

def prepare_terrain():
    source = ORIGINAL / 'gray-earth/GRAY_50M_SR_OB.tif'
    gray = Image.open(source)
    width, height = gray.size
    with zipfile.ZipFile(ORIGINAL/'land50.zip') as z: z.extractall(ORIGINAL/'land50')
    reader = shapefile.Reader(str(ORIGINAL/'land50/ne_50m_land.shp'))
    features = [{'type':'Feature','geometry':shape.__geo_interface__,'properties':{}} for shape in reader.shapes()]
    # Use the matching real coastline for the land/ocean tint; never derive a coastline from grey values.
    mask = Image.new('L', gray.size); draw = ImageDraw.Draw(mask)
    def ring(points, value): draw.polygon([((lon+180)/360*width,(90-lat)/180*height) for lon,lat in points],fill=value)
    for feature in features:
        geom=feature['geometry']; polygons=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
        for polygon in polygons:
            ring(polygon[0],255)
            for hole in polygon[1:]: ring(hole,0)
    # Tone-map the published shaded-relief artwork; these colours are not measurements.
    g=np.asarray(gray,dtype=np.float32)/255
    land=np.asarray(mask)>0
    rgb=np.empty((height,width,3),np.uint8)
    for channel,(sea0,sea1,land0,land1) in enumerate([(7,45,47,211),(23,80,75,220),(36,105,91,218)]):
        ocean=np.clip((g-.10)/.58,0,1); terrain=np.clip((g-.25)/.72,0,1)
        rgb[:,:,channel]=np.where(land,land0+(land1-land0)*terrain,sea0+(sea1-sea0)*ocean).astype(np.uint8)
    # Static, explicitly georeferenced outputs: inverse project each destination pixel centre.
    def warp(code,extent,size,name):
        transform=Transformer.from_crs(code,'EPSG:4326',always_xy=True)
        w,h=size; output=np.zeros((h,w,3),np.uint8)
        for row in range(h):
            x=extent[0]+(np.arange(w)+.5)*(extent[2]-extent[0])/w
            y=np.full(w,extent[3]-(row+.5)*(extent[3]-extent[1])/h)
            lon,lat=transform.transform(x,y); sx=np.clip((np.asarray(lon)+180)/360*width-.5,0,width-1); sy=np.clip((90-np.asarray(lat))/180*height-.5,0,height-1)
            x0=np.floor(sx).astype(int);y0=np.floor(sy).astype(int);x1=np.minimum(x0+1,width-1);y1=np.minimum(y0+1,height-1)
            fx=(sx-x0)[:,None];fy=(sy-y0)[:,None]
            output[row]=((1-fx)*(1-fy)*rgb[y0,x0]+fx*(1-fy)*rgb[y0,x1]+(1-fx)*fy*rgb[y1,x0]+fx*fy*rgb[y1,x1]).astype(np.uint8)
        path=OUT/name;Image.fromarray(output).save(path,'WEBP',quality=87,method=6)
        return {'src':'/images/geography/'+name,'projection':code,'extent':extent,'dimensions':list(size),'bytes':path.stat().st_size,'sha256':digest(path)}
    outputs=[warp('EPSG:3031',[-6000000,-6000000,6000000,6000000],(2048,2048),'polar-relief-2048.webp'),warp('EPSG:3857',[-20037508.342789244]*2+[20037508.342789244]*2,(2048,2048),'world-relief-2048.webp')]
    collection={'type':'FeatureCollection','features':features}
    (ROOT/'public/data/land-50m.geojson').write_text(json.dumps(collection,separators=(',',':')),encoding='utf-8')
    polar=[]
    for feature in features:
        geom=feature['geometry']; polygons=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
        south=[polygon for polygon in polygons if all(lat<=-48 for ring in polygon for lon,lat in ring)]
        if south: polar.append({'type':'Feature','geometry':{'type':'MultiPolygon','coordinates':south},'properties':{}})
    # Whole southern polygons only: no artificial coast along a latitude clipping boundary.
    (ROOT/'public/data/polar-land-50m.geojson').write_text(json.dumps({'type':'FeatureCollection','features':polar},separators=(',',':')),encoding='utf-8')
    manifest={'id':'natural-earth-gray-relief','category':'geography','author':'Tom Patterson / Nathaniel Vaughn Kelso / Natural Earth contributors','sourceUrl':'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/','downloadUrl':'https://naciscdn.org/naturalearth/50m/raster/GRAY_50M_SR_OB.zip','coastDownloadUrl':'https://naciscdn.org/naturalearth/50m/physical/ne_50m_land.zip','license':'Public domain; redistribution and modification permitted','licenseUrl':'https://www.naturalearthdata.com/about/terms-of-use/','authenticity':'Modern generalized shaded relief and CleanTOPO2 ocean-bottom portrayal; not satellite photography, 1915 ice or navigational bathymetry','observationDate':None,'version':'3.2.0 raster; 50m land version from archive README','verification':'verified','originalSha256':digest(source),'archiveSha256':digest(ORIGINAL/'gray-earth.zip'),'coastSha256':digest(ORIGINAL/'land50.zip'),'processing':'Modern cartographic tint by real land mask; inverse projection with bilinear resampling. No synthesis of historical conditions.','retrievedAt':'2026-11-29','outputs':outputs}
    (ROOT/'public/data/terrain-assets.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
    print('Terrain outputs',[(o['src'],o['bytes']) for o in outputs])

def prepare_fonts():
    fontout=ROOT/'public/fonts';fontout.mkdir(exist_ok=True)
    licenses=ROOT/'public/licenses/fonts';licenses.mkdir(parents=True,exist_ok=True)
    text=''
    for directory in ['src','content','public/data']:
        for p in (ROOT/directory).rglob('*'):
            if p.suffix in ['.tsx','.ts','.json','.md']: text+=p.read_text(encoding='utf-8-sig')
    unicode_set=set(range(0x20,0x100))|set(range(0x2000,0x2070))|{ord(c) for c in text if 0x3000<=ord(c)<=0x9fff}
    records=[]
    for family,alias,filename,chinese in [('cormorantgaramond','EarthNotesSerif','serif-latin',False),('inter','EarthNotesSans','sans-latin',False),('notoserifsc','EarthNotesSC','serif-sc',True),('ibmplexmono','EarthNotesMono','mono-latin',False)]:
        original=ORIGINAL/'fonts'/f'{family}.ttf';font=TTFont(original);font.recalcTimestamp=False
        opt=subset.Options();opt.flavor='woff2';opt.name_IDs=['*'];opt.name_legacy=True;opt.recommended_glyphs=True
        sub=subset.Subsetter(options=opt);sub.populate(unicodes=unicode_set if chinese else set(range(0x20,0x100))|set(range(0x2000,0x2070)));sub.subset(font)
        # Rename modified subsets; retain copyright and OFL records, honour reserved font names.
        for record in font['name'].names:
            if record.nameID in [1,3,4,6,16,17]: record.string=(alias if record.nameID!=17 else 'Regular').encode(record.getEncoding(),errors='replace')
        font.flavor='woff2';path=fontout/f'{filename}.woff2';font.save(path)
        lic=ORIGINAL/'fonts'/f'{family}-OFL.txt';(licenses/f'{family}-OFL.txt').write_bytes(lic.read_bytes())
        records.append({'family':family,'subsetFamily':alias,'src':f'/fonts/{filename}.woff2','sourceUrl':f'https://github.com/google/fonts/tree/main/ofl/{family}','license':'SIL Open Font License 1.1','licenseFile':f'/licenses/fonts/{family}-OFL.txt','originalSha256':digest(original),'sha256':digest(path),'bytes':path.stat().st_size,'glyphScope':'Current bilingual public content and punctuation; fallback for unlisted characters' if chinese else 'Latin and punctuation','modification':'WOFF2 subset with renamed internal family; no external runtime font requests'})
    (ROOT/'public/data/font-assets.json').write_text(json.dumps(records,indent=2)+'\n',encoding='utf-8')
    print('Fonts',[(r['src'],r['bytes']) for r in records])

if __name__=='__main__':
    import sys
    if '--fonts-only' not in sys.argv: prepare_terrain()
    prepare_fonts()
