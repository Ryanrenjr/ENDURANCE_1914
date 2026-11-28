"""Offline ETL driver. Restricted row-level outputs stay in ignored research/data."""
from collections import Counter
from datetime import date,timedelta
from hashlib import sha256
import json
from pathlib import Path
from parse_historical_records import parse_file,FILES,ROOT,RAW,SOURCE_IDS
from validate_positions import validate

OUT=ROOT/'research/data/processed/phase-03b'
PHASES=[
 ('active_navigation','1914-08-08','1915-01-17','endurance'),
 ('passive_ice_drift','1915-01-20','1915-10-26','endurance'),
 ('ice_camp_drift','1915-10-27','1916-04-08','ice_party'),
 ('lifeboat_voyage','1916-04-09','1916-04-15','lifeboat_party'),
 ('james_caird_voyage','1916-04-24','1916-05-10','james_caird_party'),
 ('south_georgia_overland','1916-05-19','1916-05-20','overland_party'),
 ('rescue_operations','1916-05-21','1916-09-01','rescue_vessel_unresolved'),
 ('elephant_island_wait','1916-04-24','1916-08-30','elephant_island_party'),
]

def assign(r):
    day=r['source_date'] or ''; source=r['source_id']
    choices=PHASES[:4] if source in ('ow-endurance','ow-drift') else [PHASES[4]] if source=='ow-james-caird' else [PHASES[6]]
    for phase,start,end,entity in choices:
        if start<=day<=end:
            r.update(phase_id=phase,entity_id=entity,trajectory_id=f'{entity}:{phase}',phase_assignment='date_based_candidate_not_original_verified');return
    entity='james_caird_party' if source=='ow-james-caird' else 'weddell_party_unresolved'
    r.update(phase_id='landing_or_boundary_unresolved',entity_id=entity,trajectory_id=f'{entity}:unresolved',phase_assignment='unresolved; Jan18/19 excluded from deterministic ship segmentation')

def coverage(rows,start,end):
    all_days=[]; day=date.fromisoformat(start); finish=date.fromisoformat(end)
    while day<=finish: all_days.append(day.isoformat());day+=timedelta(days=1)
    record_days={r['source_date'] for r in rows}; valid_days={r['source_date'] for r in rows if r['coordinates_wgs84_assumed']}
    longest=[]; current=[]
    for day in all_days:
        if day not in valid_days:
            current.append(day)
            if len(current)>len(longest):longest=list(current)
        else: current=[]
    return {'expected_days':len(all_days),'record_days':len(record_days&set(all_days)), 'position_days':len(valid_days&set(all_days)),
            'position_coverage':len(valid_days&set(all_days))/len(all_days), 'longest_missing_days':len(longest),
            'longest_missing_start':longest[0] if longest else None,'longest_missing_end':longest[-1] if longest else None}

def run():
    OUT.mkdir(parents=True,exist_ok=True); rows=[]; exclusions={}; stats={}
    provenance=json.loads((ROOT/'research/sources/acquisition.json').read_text(encoding='utf-8'))
    expected={f['filename']:f['sha256'] for f in provenance['files'] if f['status']=='downloaded'}
    for filename in FILES:
        assert sha256((RAW/filename).read_bytes()).hexdigest()==expected[filename],f'Raw checksum mismatch: {filename}'
        batch,excluded=parse_file(filename);exclusions[filename]=excluded
        for r in batch:assign(r)
        days=sorted({r['source_date'] for r in batch if r['source_date']}); counts=Counter(r['source_date'] for r in batch)
        valid=[r for r in batch if r['coordinates_wgs84_assumed']]; vcounts=Counter(r['source_date'] for r in valid)
        exact=Counter(tuple(r['raw_fields']) for r in batch)
        stats[SOURCE_IDS[filename]]={'filename':filename,'source_url':'https://oldweather.org/Expeditions/voyages/Imperial_trans_antarctic.html',
            'raw_lines':len((RAW/filename).read_bytes().splitlines()),'records':len(batch),'date_start':days[0],'date_end':days[-1],'unique_dates':len(days),
            'valid_pairs':len(valid),'latitude_blank':sum(not r['raw_latitude'] for r in batch),'longitude_blank':sum(not r['raw_longitude'] for r in batch),
            'incomplete_pairs':len(batch)-len(valid),'unparseable_nonempty_coordinates':sum(any(r[a+'_parse']['issue'] not in (None,'missing') for a in ['latitude','longitude']) for r in batch),
            'invalid_dates':sum(r['source_date'] is None for r in batch),'historically_unverified_dates':len(batch),
            'time_unresolved_records':sum(r['local_datetime'] is None for r in batch),'exact_duplicate_excess':sum(n-1 for n in exact.values()),
            'multiple_record_days':sum(n>1 for n in counts.values()),'multiple_valid_position_days':sum(n>1 for n in vcounts.values()),
            'license_status':'unconfirmed; no raw or derived redistribution','original_verified':False,**coverage(batch,days[0],days[-1])}
        rows+=batch
    qc=validate(rows)
    phases={phase:{'start':start,'end':end,'entity_id':entity,**coverage([r for r in rows if r['phase_id']==phase],start,end)} for phase,start,end,entity in PHASES}
    summary={'datasets':stats,'phases':phases,'total_records':len(rows),'valid_pairs':sum(bool(r['coordinates_wgs84_assumed']) for r in rows),
        'cross_source_comparisons':len(qc['cross_source']),'cross_source_conflicts_above_1km':sum(c['conflict_review'] for c in qc['cross_source']),
        'same_day_comparisons':len(qc['same_day']),'anomaly_types':dict(Counter(a['kind'] for a in qc['anomalies'])),
        'publication_approved':False,'coordinate_datum_status':'WGS84 assumed only, historic datum unknown; not a verified transformation'}
    summary['source_overlaps']=[]
    from itertools import combinations
    for a,b in combinations(stats,2):
        left=[r for r in rows if r['source_id']==a];right=[r for r in rows if r['source_id']==b]
        related=[c for c in qc['cross_source'] if {c['a'].split(':')[0],c['b'].split(':')[0]}=={a,b}]
        summary['source_overlaps'].append({'source_a':a,'source_b':b,'overlap_record_dates':len({r['source_date'] for r in left}&{r['source_date'] for r in right}),
            'position_comparisons_same_date_entity':len(related),'zero_separation_pairs':sum(c['distance_km_assumed_wgs84']<1e-8 for c in related),
            'independent_sources_verified':False})
    # Near-date screening is not a date correction and is never merged into same-day matches.
    qc['near_date_candidates']=[]
    for a in [r for r in rows if r['source_id']=='ow-drift' and r['coordinates_wgs84_assumed']]:
        candidates=[r for r in rows if r['source_id']=='ow-endurance' and r['coordinates_wgs84_assumed'] and r['entity_id']==a['entity_id'] and abs((date.fromisoformat(r['source_date'])-date.fromisoformat(a['source_date'])).days)==1]
        from validate_positions import compare_pair
        for b in candidates: qc['near_date_candidates'].append(compare_pair(a,b,'near_date_screen_not_a_match'))
    for name,obj in [('candidate-observations.json',rows),('excluded-lines.json',exclusions),('quality-control.json',qc),('summary.json',summary)]:
        (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2),encoding='utf-8')
    # Only aggregate statistics, no candidate coordinates, are retained outside the ignored directory.
    (ROOT/'research/reports/phase-03b-summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8')
    return rows,qc,summary

if __name__=='__main__':
    _,_,s=run(); print(json.dumps(s,ensure_ascii=False,indent=2))
