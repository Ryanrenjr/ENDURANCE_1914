"""Audit transcribed historical records. No interpolation, WGS84 claim or route generation."""
from collections import Counter
from datetime import date, timedelta
from hashlib import sha256
import csv
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'research/data/raw/phase-03a'
OUT = ROOT / 'research/data/processed/phase-03a'
REPORT = ROOT / 'research/reports/phase-03a-quality.json'
FILES = ['ENDURANCE_1914-1915.txt', 'Endurance_positions.txt',
         'JAMES_CAIRD_LOG-APRIL-MAY_1916.txt', 'SHACKLETON_RELIEF_EXPEDITION-JULY_TO_AUGUST_1916.txt']

def angle(raw, hemisphere, latitude):
    """Source D.MM[.SS] notation is sexagesimal, never decimal degrees."""
    if not raw.strip():
        return None, 'missing'
    match = re.fullmatch(r'(\d{1,3})[.° :](\d{1,2})(?:[.\x27 :](\d{1,2}))?', raw.strip())
    if not match:
        return None, 'non_numeric_or_ambiguous'
    degrees, minutes, seconds = (int(n or 0) for n in match.groups())
    limit = 90 if latitude else 180
    if minutes >= 60 or seconds >= 60 or degrees > limit or (degrees == limit and (minutes or seconds)):
        return None, 'out_of_range'
    allowed = ('N', 'S') if latitude else ('E', 'W')
    if hemisphere not in allowed:
        return None, 'hemisphere_missing'
    value = degrees + minutes / 60 + seconds / 3600
    return (-value if hemisphere in ('S', 'W') else value), None

def phase(day, filename):
    if filename.startswith('JAMES'):
        return 'james_caird_voyage_or_landing'
    if filename.startswith('SHACKLETON'):
        return 'rescue_voyages_vessel_unresolved'
    if day <= '1915-01-17':
        return 'endurance_sailing'
    if day <= '1915-01-19':
        return 'beset_boundary_review'
    if day < '1915-10-27':
        return 'ship_ice_drift'
    if day < '1916-04-09':
        return 'post_abandonment_ice_drift'
    return 'lifeboats_or_elephant_island'

def read_transcript(filename):
    rows, notices = [], []
    content = (RAW / filename).read_bytes()
    # These upstream TSVs use Latin-1 degree marks in some cells. Preserve exact bytes separately.
    text = content.decode('utf-8') if is_utf8(content) else content.decode('latin-1')
    for line, fields in enumerate(csv.reader(text.splitlines(), delimiter='\t'), 1):
        fields = [cell.strip() for cell in fields]
        if not fields or not re.fullmatch(r'\d{4}', fields[0]):
            if fields and any(fields) and line > 5:
                notices.append({'line': line, 'type': 'undated_note_or_header'})
            continue
        fields += [''] * max(0, 21 - len(fields))
        try:
            day = date(*map(int, fields[:3])).isoformat()
        except ValueError:
            notices.append({'line': line, 'type': 'invalid_date', 'raw': fields[:3]})
            continue
        if filename == 'Endurance_positions.txt':
            lat, lon, hlat, hlon, time, drlat, drlon = fields[3], fields[4], 'S', 'W', '', '', ''
        elif filename.startswith('ENDURANCE'):
            time, lat, drlat, hlat, lon, drlon, hlon = fields[3:10]
        else:
            time, lat, lon, hlat, hlon, drlat, drlon = fields[3], fields[4], fields[5], 'S', 'W', '', ''
        latitude, lat_issue = angle(lat, hlat, True)
        longitude, lon_issue = angle(lon, hlon, False)
        dr_latitude, _ = angle(drlat, hlat, True)
        dr_longitude, _ = angle(drlon, hlon, False)
        issues = [f'latitude:{lat_issue}' if lat_issue else '', f'longitude:{lon_issue}' if lon_issue else '']
        if filename.startswith('JAMES') and day == '1916-05-13':
            issues.append('upstream_correction_conflict:raw_longitude_47_vs_converter_37;retain_raw')
        normalized_time = None
        if re.fullmatch(r'\d{1,4}', time):
            hh, mm = divmod(int(time), 100)
            if hh < 24 and mm < 60:
                normalized_time = f'{hh:02}:{mm:02}'
            elif hh == 24 and mm == 0:
                issues.append('24:00_next_day_not_silently_converted')
            else:
                issues.append('invalid_time')
        elif time:
            issues.append('text_time_unresolved')
        rows.append({'source_file': filename, 'source_line': line, 'date': day, 'raw_date': fields[:3],
                     'time_raw': time, 'time_local_unverified': normalized_time, 'time_basis': 'source clock; UTC offset unverified',
                     'latitude_raw': lat, 'longitude_raw': lon, 'latitude_hemisphere': hlat, 'longitude_hemisphere': hlon,
                     'latitude': latitude, 'longitude': longitude, 'dead_reckoning_latitude': dr_latitude, 'dead_reckoning_longitude': dr_longitude,
                     'raw_fields': fields, 'phase_candidate': phase(day, filename), 'evidence': 'historical_record',
                     'coordinate_kind': 'source_observed_columns_claim_unchecked' if filename.startswith('ENDURANCE') else 'mixed_or_unknown_observed_vs_dead_reckoning',
                     'verification': 'transcript_only_original_not_checked', 'datum': 'unknown_historical; decimal conversion only',
                     'issues': list(filter(None, issues)), 'publishable': False})
    return rows, notices

def is_utf8(data):
    try:
        data.decode('utf-8')
        return True
    except UnicodeDecodeError:
        return False

def summarize(rows, notices):
    days = sorted({row['date'] for row in rows})
    positions = [row for row in rows if row['latitude'] is not None and row['longitude'] is not None]
    posdays = sorted({row['date'] for row in positions})
    exact = Counter(tuple(row['raw_fields']) for row in rows)
    keys = Counter((row['date'], row['time_raw']) for row in rows)
    start, end = date.fromisoformat(days[0]), date.fromisoformat(days[-1])
    gaps = []
    for before, after in zip(posdays, posdays[1:]):
        delta = (date.fromisoformat(after) - date.fromisoformat(before)).days
        if delta > 1:
            gaps.append({'from': before, 'to': after, 'missing_days': delta - 1})
    return {'rows': len(rows), 'date_start': days[0], 'date_end': days[-1], 'distinct_record_days': len(days),
            'record_days_absent_within_extent': (end-start).days + 1-len(days),
            'complete_coordinate_pairs': len(positions), 'partial_or_missing_pairs': len(rows)-len(positions),
            'distinct_position_days': len(posdays), 'position_start': posdays[0] if posdays else None, 'position_end': posdays[-1] if posdays else None,
            'position_days_absent_within_record_extent': (end-start).days + 1-len(posdays),
            'exact_duplicate_excess_rows': sum(n-1 for n in exact.values()),
            'duplicate_date_time_excess_rows': sum(n-1 for n in keys.values()),
            'bbox_lon_lat': [min(r['longitude'] for r in positions), min(r['latitude'] for r in positions), max(r['longitude'] for r in positions), max(r['latitude'] for r in positions)] if positions else None,
            'issues': dict(Counter(issue for row in rows for issue in row['issues'])),
            'phase_candidates': dict(Counter(row['phase_candidate'] for row in rows)),
            'position_gaps': sorted(gaps, key=lambda g: g['missing_days'], reverse=True),
            'undated_notes_or_invalid_headers': notices,
            'original_scan_checked': False, 'redistribution_cleared': False}

def run():
    OUT.mkdir(parents=True, exist_ok=True)
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    report = {'scope': 'Phase 03A exploratory audit; no route or interpolation', 'files': {}, 'imma': {}}
    for filename in FILES:
        rows, notices = read_transcript(filename)
        (OUT / (filename + '.json')).write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding='utf-8')
        report['files'][filename] = summarize(rows, notices)
        report['files'][filename]['sha256'] = sha256((RAW / filename).read_bytes()).hexdigest()
    for filename in ['Endurance_1914-16.imma', 'James_Caird_1916.imma', 'Emma+Yelcho_1916.imma']:
        report['imma'][filename] = {'lines': len((RAW / filename).read_bytes().splitlines()), 'use': 'conversion artifact only; not parsed as independent original observations'}
    REPORT.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
    return report

if __name__ == '__main__':
    result = run()
    for name, data in result['files'].items():
        print(name, {k: data[k] for k in ['rows', 'date_start', 'date_end', 'complete_coordinate_pairs', 'exact_duplicate_excess_rows', 'bbox_lon_lat']})
