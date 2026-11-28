"""Fetch article metadata only; never treat a reconstructed field as observed 1915 sea ice."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
import json
from pathlib import Path
from urllib.request import Request, urlopen
ROOT=Path(__file__).resolve().parents[2]
RAW=ROOT/'research/data/raw/phase-03a'

def fetch(item):
    url=f"https://api.figshare.com/v2/articles/{item['id']}"
    path=RAW/f"figshare-{item['id']}.json"
    if not path.exists():
        with urlopen(Request(url,headers={'User-Agent':'ENDURANCE1914 research/1.0'}),timeout=25) as response:
            path.write_bytes(response.read())
    data=path.read_bytes()
    record=json.loads(data)
    return {'id':record['id'], 'version':record['version'], 'title':record['title'], 'doi':record.get('doi'),
            'source_url':url, 'retrieved_at_utc':datetime.now(timezone.utc).isoformat(),
            'metadata_sha256':sha256(data).hexdigest(), 'license':record.get('license'),
            'evidence':'unclassified; separate reconstruction, observation and code per item before use',
            'files':[{'name':f['name'],'bytes':f['size'],'download_url':f['download_url']} for f in record.get('files',[])],
            'data_downloaded':False}

if __name__=='__main__':
    items=[]
    for name in ['seasonal-pressure-items.json','sea-ice-items.json']:
        items.extend(json.loads((RAW/name).read_text(encoding='utf-8')))
    with ThreadPoolExecutor(max_workers=4) as pool:
        records=list(pool.map(fetch,items))
    dest=ROOT/'research/sources/reconstruction-catalog.json'
    dest.write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
    print(len(records),'article metadata records; no gridded files downloaded')
