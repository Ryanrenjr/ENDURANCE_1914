"""Lossless source parsing and explicitly assumed geographic normalization, offline."""
import csv
from datetime import date, timedelta
from hashlib import sha256
import json
from pathlib import Path
import re
from explore_history import FILES, ROOT, RAW, is_utf8

SOURCE_IDS = dict(zip(FILES, ['ow-endurance','ow-drift','ow-james-caird','ow-rescue']))

def parse_angle(raw, hemisphere, latitude):
    text = raw.strip().upper().replace('′', "'").replace('″', '"').replace('−', '-')
    if not text: return {'value': None, 'issue':'missing', 'precision_arcsec':None}
    found = re.findall('[NSEW]', text)
    explicit = found[-1] if found and re.match(r'^[+-]?\d',text) and re.search(r'[NSEW]$',text) else None
    if explicit: text=text[:-1].strip()
    hemi=explicit or hemisphere
    if explicit and hemisphere and explicit != hemisphere:
        return {'value':None,'issue':'hemisphere_conflict','precision_arcsec':None}
    match=re.fullmatch(r'([+-]?\d{1,3})[.° :](\d{1,2})(?:[.\x27 :](\d{1,2})(?:["\x27])?)?[\x27"]?',text)
    if not match: return {'value':None,'issue':'unparseable','precision_arcsec':None}
    d,m,s=match.groups(); degrees=abs(int(d)); minutes=int(m); seconds=int(s or 0)
    limit=90 if latitude else 180
    issue=None
    if minutes>=60 or seconds>=60 or degrees>limit or (degrees==limit and (minutes or seconds)): issue='out_of_range'
    elif hemi not in (('N','S') if latitude else ('E','W')): issue='hemisphere_missing'
    elif d.startswith('-') and hemi in ('N','E') or d.startswith('+') and hemi in ('S','W'): issue='sign_conflict'
    value=None if issue else (degrees+minutes/60+seconds/3600)*(-1 if hemi in ('S','W') else 1)
    return {'value':value,'issue':issue,'precision_arcsec':1 if s is not None else 60,
            'method':'source sexagesimal D.MM[.SS]/DMS; explicit sign and hemisphere checked', 'hemisphere':hemi}

def parse_time(day, raw):
    result={'date_normalized':day,'local_datetime':None,'utc_datetime':None,'time_precision':'day', 'time_issue':None}
    if not raw: return result
    if not re.fullmatch(r'\d{1,4}',raw):
        result.update(time_precision='text_unresolved',time_issue='text_time'); return result
    hh,mm=divmod(int(raw),100)
    if hh==24 and mm==0:
        day=(date.fromisoformat(day)+timedelta(days=1)).isoformat(); hh=0
        result['time_issue']='24:00_carried_to_next_local_day'
    elif hh>23 or mm>59:
        result['time_issue']='invalid_time'; return result
    result.update(local_datetime=f'{day}T{hh:02}:{mm:02}',time_precision='source_hour' if mm==0 else 'source_minute')
    return result

def parse_file(filename):
    data=(RAW/filename).read_bytes(); digest=sha256(data).hexdigest()
    text=data.decode('utf-8' if is_utf8(data) else 'latin-1')
    rows=[]; excluded=[]
    for line, fields in enumerate(csv.reader(text.splitlines(),delimiter='\t'),1):
        if not fields or not re.fullmatch(r'\d{4}',fields[0].strip()):
            excluded.append({'line':line,'reason':'header_or_undated_note','fields':fields}); continue
        original=list(fields); f=[v.strip() for v in fields]+['']*21
        try: day=date(*map(int,f[:3])).isoformat()
        except ValueError: day=None
        if filename=='Endurance_positions.txt': lat,lon,ns,ew,h,dr_lat,dr_lon=f[3],f[4],'S','W','','',''
        elif filename.startswith('ENDURANCE'): h,lat,dr_lat,ns,lon,dr_lon,ew=f[3:10]
        else: h,lat,lon,ns,ew,dr_lat,dr_lon=f[3],f[4],f[5],'S','W','',''
        la=parse_angle(lat,ns,True); lo=parse_angle(lon,ew,False)
        rid=f'{SOURCE_IDS[filename]}:{digest[:12]}:L{line}'
        clock=parse_time(day,h) if day else {'date_normalized':None,'local_datetime':None,'utc_datetime':None,'time_precision':'unknown','time_issue':'invalid_date'}
        rows.append({'record_id':rid,'source_id':SOURCE_IDS[filename],'source_file':filename,'source_sha256':digest,'source_line':line,
            'raw_fields':original,'raw_date':f[:3],'raw_time':h,'source_date':day,**clock,
            'date_certainty':'syntactically_valid_original_unverified' if day else 'invalid',
            'raw_latitude':lat,'raw_longitude':lon,'latitude_parse':la,'longitude_parse':lo,
            'longitude':lo['value'],'latitude':la['value'],'coordinate_order':['longitude','latitude'],
            'coordinates_wgs84_assumed':[lo['value'],la['value']] if la['value'] is not None and lo['value'] is not None else None,
            'target_crs':'EPSG:4326','source_datum':'unknown_historical','datum_transform_verified':False,
            'normalization':'sexagesimal to decimal only; WGS84 equivalence assumed for exploratory Geod/scatter; not geodetically validated',
            'dead_reckoning':{'raw_latitude':dr_lat,'raw_longitude':dr_lon,'latitude':parse_angle(dr_lat,ns,True)['value'],'longitude':parse_angle(dr_lon,ew,False)['value']},
            'evidence_category':'historical_record','method_claim':'source_observed_columns' if filename.startswith('ENDURANCE') else 'observed_or_dead_reckoning_unresolved',
            'original_verified':False,'license_status':'unconfirmed_research_only_no_distribution','publishable':False})
    return rows,excluded

if __name__=='__main__':
    for filename in FILES: print(filename,len(parse_file(filename)[0]))
