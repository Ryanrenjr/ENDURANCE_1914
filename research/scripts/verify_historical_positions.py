"""Read-only verification layer over 03B. Does not change candidates, dates or positions."""
from collections import Counter
from hashlib import sha256
import json,zipfile
from pathlib import Path
from publication_gate import grade_evidence,publication_status
from inspect_drift_workbook import inspect
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'research/data/processed/phase-03c1'
RAW=ROOT/'research/data/raw/phase-03c1'
PACK_URL='https://cms.canterburymuseum.com/assets/Navigation-of-the-Shackleton-Expedition-on-the-Weddell-Sea-pack-ice.pdf?v=1678156778'
CAIRD_URL='https://cms.canterburymuseum.com/assets/Navigation-of-the-James-Caird-on-the-Shackleton-Expedition.pdf?v=1678156674'

def run():
    OUT.mkdir(parents=True,exist_ok=True)
    source=ROOT/'research/data/processed/phase-03b/candidate-observations.json'
    data=source.read_bytes(); rows=json.loads(data)
    qc=json.loads((source.parent/'quality-control.json').read_text(encoding='utf-8'))
    conflicts=[r for r in qc['cross_source'] if r['conflict_review']]
    conflict_ids={c[k] for c in conflicts for k in ('a','b')}
    workbook=inspect();cells={r['date']:r for r in workbook['rows']}
    records=[]; examined=[]
    for r in rows:
        if r['coordinates_wgs84_assumed'] is None:continue
        e={'original_checked':False,'date_and_coordinate_match':False,'original_locator':None,'independent_support':False,'independence_documented':False}
        issues=[]; checks=[]
        if r['record_id'] in conflict_ids:
            issues.append('cross_source_same_date_conflict_unresolved')
            checks.append({'type':'two_priority_conflicts','date':r['source_date'],'time':r['raw_time'] or 'not recorded in transcription',
                'timezone':'unknown; no UTC or nautical-day shift imposed','same_observation':'unresolved; noon in main table versus no time in drift table',
                'dms':'independently recalculated sexagesimal values; no degree/minute/sign parse discrepancy explains the difference',
                'written_precision':{'latitude_arcsec':r['latitude_parse']['precision_arcsec'],'longitude_arcsec':r['longitude_parse']['precision_arcsec']},
                'entity':'same date-based candidate entity, original event identity unverified',
                'OP_DR':'main observed-column label versus drift mixed/unknown method; labels are not original verification',
                'possible_cause':'transcription, clock revision or non-simultaneous fixes possible; none established',
                'decision':'unresolved; retain both; no trajectory-fit preference'})
        if 'unresolved' in r['entity_id']:issues.append('entity_or_phase_definition_unresolved')
        day=r['source_date']
        if r['source_id']=='ow-endurance' and day=='1915-07-04':
            e.update(original_checked=True,original_locator={'url':PACK_URL,'pdf_page':6,'printed_page':72,'figure':'3','archive':'Canterbury Museum 2001.177.1, log page 146'})
            issues.append('published_original_facsimile_longitude_differs; retrospective_clock_revision_or_transcription_unresolved')
            checks.append('Visual scan confirms date, latitude and double-underlined observed position; primary transcript longitude disagrees. No replacement made.')
        if r['source_id']=='ow-james-caird' and day=='1916-05-13':
            e.update(original_checked=True,original_locator={'url':CAIRD_URL,'pdf_page':30,'printed_page':52,'archive':'Canterbury Museum 2001.177.20, log page 105'})
            issues.append('coordinate_field_definition_mismatch')
            checks.append('Visual facsimile and adjacent transcription p53 place 47 in latitude seconds. TSV longitude 47.00 and converter 37.0 are not verified longitude measurements from this page.')
        if r['source_id'] in ('ow-endurance','ow-drift') and day in ('1916-04-07','1916-04-08','1916-04-09','1916-04-12'):
            issues.append('published_log_transcription_longitude_definition_or_value_differs')
            checks.append({'publication':PACK_URL,'pdf_pages':[25,26,27,28,29],'printed_pages':'91–95','original_checked':False,
                'finding':'Publication transcribes/annotates detached logs. Noon, morning sights, run-to-noon, DR and restored characters are distinct. Candidate does not match the selected published noon definition. No manuscript facsimile for these entries in this appendix; not A or independent B.'})
        grade=grade_evidence(e,issues)
        record={**r,'grade':grade,'quality_grade_not_accuracy':True,'verification_evidence':e,'verification_issues':issues,'checks':checks,
            'evidence_layer':'modern_digital_transcription_of_historical_positions; individual observed/DR/revised status unresolved' if r['source_id']=='ow-drift' else 'traceable_historical_transcription; not original observation verification',
            'source_trace':{'file':r['source_file'],'line':r['source_line'],'sha256':r['source_sha256'],
                'repository_revision':'e0de4d733458a8d055bae1a41397ff3d66ab85a6','landing_page':'https://oldweather.org/Expeditions/voyages/Imperial_trans_antarctic.html',
                'exact_original_page':e['original_locator'],'unavailable_reason':None if e['original_checked'] else 'No candidate-specific primary scan identified/checked; source lineage is not original-page verification'},
            'rights':{'research_use':None,'raw_redistribution':None,'derived_publication':None,'attribution_satisfied':False},'public_release_approved':False}
        record['publication_class']=publication_status(record)
        if r['source_id']=='ow-drift':
            cell=cells.get(day)
            record['workbook_trace']={'file':'Drift in pack ice in Weddell Sea 1916.xlsx','sha256':workbook['sha256'],'cell':cell,
                'same_transcription_value':bool(cell and cell['latitude']==r['raw_latitude'] and cell['longitude']==r['raw_longitude']),
                'independent_evidence':False}
        record['priority_review']=r['phase_id'] in ('passive_ice_drift','ice_camp_drift') or r['source_id']=='ow-drift'
        records.append(record)
        if checks:examined.append({'record_id':r['record_id'],'checks':checks,'evidence':e})
    summary={'input_rows':len(rows),'candidate_records':len(records),'grades':dict(Counter(r['grade'] for r in records)),
        'priority_records':sum(r['priority_review'] for r in records),'priority_grades':dict(Counter(r['grade'] for r in records if r['priority_review'])),
        'candidate_specific_review_records':len(examined),'original_facsimile_checked_records':sum(r['verification_evidence']['original_checked'] for r in records),
        'original_date_and_full_coordinate_match_records':sum(r['verification_evidence']['date_and_coordinate_match'] for r in records),
        'by_source':{s:dict(Counter(r['grade'] for r in records if r['source_id']==s)) for s in sorted({r['source_id'] for r in records})},
        'by_phase':{s:dict(Counter(r['grade'] for r in records if r['phase_id']==s)) for s in sorted({r['phase_id'] for r in records})},
        'publication_classes':dict(Counter(r['publication_class'] for r in records)),'input_sha256':sha256(data).hexdigest(),
        'coordinate_changes':0,'interpolation_performed':False,'original_material_not_obtained_for_two_priority_conflict_dates':True,
        'workbook_rows':len(workbook['rows']),'drift_rows_matching_workbook':sum(r.get('workbook_trace',{}).get('same_transcription_value',False) for r in records)}
    manifest={'pack_ice_2018':{'url':PACK_URL,'sha256':sha256((RAW/'pack-ice-navigation-2018.pdf').read_bytes()).hexdigest(),
        'bytes':(RAW/'pack-ice-navigation-2018.pdf').stat().st_size,'pages':32,'authors':'Lars Bergman and Robin G Stuart','publication':'Records of the Canterbury Museum 32 (2018), 67–98',
        'license':'No blanket republication licence established; individual photographs include all-rights-reserved credits. Local research only.',
        'acquisition':'HTTPS curl download during Phase 03C1; original bytes retained'},
        'caird_2018':{'url':CAIRD_URL,'sha256':sha256((ROOT/'research/data/raw/phase-03a/james-caird-navigation-2018.pdf').read_bytes()).hexdigest(),'acquisition':'03A existing snapshot reused; see acquisition.json'}}
    # Each candidate has its own trace; generic archive references are never substituted for unknown page numbers.
    for name,obj in [('verified-candidates.json',records),('review-ledger.json',examined),('conflict-review.json',conflicts),('summary.json',summary),('evidence-sources.json',manifest),('workbook-inspection.json',workbook)]:
        (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2),encoding='utf-8')
    (ROOT/'research/reports/phase-03c1-summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8')
    assert source.read_bytes()==data
    return records,summary
if __name__=='__main__':print(json.dumps(run()[1],indent=2))
