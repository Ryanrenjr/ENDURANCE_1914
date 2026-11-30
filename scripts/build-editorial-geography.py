"""Modern place-to-place context only; never a historical voyage reconstruction."""
from pathlib import Path
import json
from pyproj import Geod

ROOT=Path(__file__).resolve().parents[1]
places=json.loads((ROOT/'public/data/narrative/locations.json').read_text('utf8'))
refs={f['properties']['id']:{'lonLat':f['geometry']['coordinates'],'sourceUrl':f['properties']['source'],'rights':f['properties']['rights'],'meaning':'Modern place reference, not an expedition fix'} for f in places['features']}
refs.update({
 'deception-harbour':{'lonLat':[-60-38/60,-62-57/60],'sourceUrl':'https://www.wikidata.org/wiki/Q3398350','rights':'CC0','meaning':'Modern Port Foster reference within Deception Island; not a visited expedition position'},
 'king-haakon-bay':{'lonLat':[-37.32,-54.15],'sourceUrl':'https://www.wikidata.org/wiki/Q1742039','rights':'CC0','meaning':'Modern bay reference, not the May 10 landing or May 15 camp'},
})
items=[];geod=Geod(ellps='WGS84')
for start,end,round_km in [('elephant-island','south-georgia',100),('elephant-island','deception-harbour',10),('king-haakon-bay','stromness',10)]:
 azimuth,_,distance=geod.inv(*refs[start]['lonLat'],*refs[end]['lonLat'])
 items.append({'id':start+'--'+end,'from':start,'to':end,'distanceMetres':distance,'initialBearingDegrees':azimuth%360,'displayKilometres':round(distance/1000/round_km)*round_km,'roundingKilometres':round_km,'meaning':'Shortest ellipsoidal surface distance between modern reference points, not distance sailed or walked','notHistoricalTrack':True})
result={'scope':'Public modern geographical context; independent of research/','method':"pyproj.Geod(ellps='WGS84').inv(lon1, lat1, lon2, lat2)",'coordinateOrder':'longitude, latitude in decimal degrees','notHistoricalDatumConversion':True,'noInterpolation':True,'references':{k:refs[k] for k in sorted({x for item in items for x in [item['from'],item['to']]})},'distances':items}
(ROOT/'public/data/narrative/geography-distances.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n','utf8')
for item in items:print(item['id'],round(item['distanceMetres']/1000,2),'km; rounded',item['displayKilometres'])
