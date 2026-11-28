"""Flag only. WGS84 ellipsoid Geod distances; no interpolation or record removal."""
from collections import defaultdict
from datetime import datetime
from itertools import combinations
from pyproj import Geod

GEOD=Geod(ellps='WGS84')
# Review thresholds, deliberately NOT historical physical limits or rejection rules.
SPEED_KMH={'active_navigation':40,'passive_ice_drift':10,'ice_camp_drift':10,'lifeboat_voyage':25,'james_caird_voyage':25,'rescue_operations':40}

def distance_km(a,b):
    return GEOD.inv(a['longitude'],a['latitude'],b['longitude'],b['latitude'])[2]/1000

def compare_pair(a,b,kind):
    km=distance_km(a,b)
    return {'a':a['record_id'],'b':b['record_id'],'kind':kind,'date_a':a['source_date'],'date_b':b['source_date'],
            'date_difference_days':(datetime.fromisoformat(b['source_date'])-datetime.fromisoformat(a['source_date'])).days,
            'distance_km_assumed_wgs84':km,'method_a':a['method_claim'],'method_b':b['method_claim'],
            'same_instant_verified':False,'independence_verified':False,'conflict_review':km>1,
            'recommendation':'retain_both_no_preferred_record; original time, OP/DR, precision and provenance unresolved',
            'reason':'same source date is not proof of simultaneous observations; 1 km is a screening threshold only'}

def validate(rows):
    anomalies=[]; cross=[]; same=[]; edges=[]
    def flag(row,kind,detail): anomalies.append({'record_id':row['record_id'],'source_id':row['source_id'],'date':row['source_date'],'kind':kind,'detail':detail,'action':'retain_and_review'})
    groups=defaultdict(list); dates=defaultdict(list)
    for r in rows:
        for axis in ['latitude','longitude']:
            issue=r[axis+'_parse']['issue']
            if issue and issue!='missing': flag(r,axis+'_'+issue,r['raw_'+axis])
        if r['time_issue']: flag(r,'time_review',r['time_issue'])
        if r['source_date'] is None: flag(r,'date_invalid',r['raw_date'])
        if r['source_id']=='ow-james-caird' and r['source_date']=='1916-05-13': flag(r,'transcript_converter_conflict','Raw 47.00W versus upstream 37.0W correction; raw retained, not adopted')
        groups[r['source_id']].append(r)
        if r['coordinates_wgs84_assumed'] and r['source_date']: dates[r['source_date']].append(r)
    for day, group in dates.items():
        for a,b in combinations(group,2):
            if a['entity_id']!=b['entity_id']: continue
            result=compare_pair(a,b,'within_source_same_day' if a['source_id']==b['source_id'] else 'cross_source_same_day')
            (same if a['source_id']==b['source_id'] else cross).append(result)
    for source, group in groups.items():
        previous=None
        for r in group:
            if previous and r['source_date'] and previous['source_date'] and r['source_date']<previous['source_date']: flag(r,'source_date_out_of_order',previous['record_id'])
            previous=r
        valid=[r for r in group if r['coordinates_wgs84_assumed'] and r['source_date']]
        valid.sort(key=lambda r:(r['source_date'],r['local_datetime'] or '',r['source_line']))
        for a,b in zip(valid,valid[1:]):
            if a['entity_id']!=b['entity_id']: continue
            km=distance_km(a,b); nominal=None; speed=None
            # Floating local clocks only; no UTC assumption. Source consistency remains unverified.
            if a['local_datetime'] and b['local_datetime'] and 'unresolved' not in a['entity_id']:
                nominal=(datetime.fromisoformat(b['local_datetime'])-datetime.fromisoformat(a['local_datetime'])).total_seconds()/3600
                if nominal>0: speed=km/nominal
            edge={'a':a['record_id'],'b':b['record_id'],'source_id':source,'phase':a['phase_id'],'distance_km':km,'nominal_local_hours':nominal,'nominal_speed_kmh':speed,'time_basis_verified':False}
            edges.append(edge)
            if km>250: flag(b,'large_pair_distance',edge)
            if speed is not None and speed>SPEED_KMH.get(a['phase_id'],40): flag(b,'nominal_speed_screen',edge)
            if nominal is not None and nominal<=0 and km>1: flag(b,'nonpositive_time_delta',edge)
    return {'anomalies':anomalies,'cross_source':cross,'same_day':same,'distance_checks':edges}
