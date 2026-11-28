import sys
from pathlib import Path
import unittest
sys.path.insert(0,str(Path(__file__).parents[1]/'scripts'))
from parse_historical_records import parse_angle,parse_time
from validate_positions import distance_km,validate
from build_observation_dataset import coverage,assign

class ProcessingTests(unittest.TestCase):
    def test_dms_and_signs(self):
        self.assertEqual(parse_angle('12.30','S',True)['value'],-12.5)
        self.assertAlmostEqual(parse_angle('12.30.30','W',False)['value'],-12.5083333333)
        self.assertEqual(parse_angle('12°30\x2730"S','S',True)['precision_arcsec'],1)
        for text,hemi,lat in [('91.00','S',True),('12.60','S',True),('-12.30','N',True),('12.30E','W',False),('12.30','',True),('port','S',True)]:
            self.assertIsNone(parse_angle(text,hemi,lat)['value'])
    def test_times_never_invent_utc(self):
        self.assertIsNone(parse_time('1916-04-30','')['local_datetime'])
        t=parse_time('1916-04-30','2400')
        self.assertEqual(t['local_datetime'],'1916-05-01T00:00')
        self.assertEqual(t['date_normalized'],'1916-04-30')
        self.assertIsNone(t['utc_datetime'])
        self.assertEqual(parse_time('1916-04-30','1260')['time_issue'],'invalid_time')
    def test_geodesic_antimeridian(self):
        a={'longitude':179,'latitude':0}; b={'longitude':-179,'latitude':0}
        self.assertAlmostEqual(distance_km(a,b),222.63898,places=3)
    def test_coverage_includes_leading_and_trailing_gaps(self):
        result=coverage([{'source_date':'1916-01-03','coordinates_wgs84_assumed':[0,0]}],'1916-01-01','1916-01-05')
        self.assertEqual(result['longest_missing_days'],2)
        self.assertEqual(result['position_coverage'],.2)
    def test_entities_are_not_conflated(self):
        a={'source_id':'ow-james-caird','source_date':'1916-04-25'};assign(a)
        self.assertEqual(a['entity_id'],'james_caird_party')
        b={'source_id':'ow-endurance','source_date':'1915-01-18'};assign(b)
        self.assertEqual(b['phase_id'],'landing_or_boundary_unresolved')
    def test_same_day_positions_retained_and_compared(self):
        def row(i,lon):
            return {'record_id':i,'source_id':'s','source_date':'1916-01-01','entity_id':'e','trajectory_id':'e:p','phase_id':'active_navigation',
                'latitude':0,'longitude':lon,'coordinates_wgs84_assumed':[lon,0],'latitude_parse':{'issue':None},'longitude_parse':{'issue':None},
                'raw_latitude':'0.00','raw_longitude':'0.00','time_issue':None,'method_claim':'unverified','local_datetime':None,'source_line':int(i)}
        rows=[row('1',0),row('2',1)]
        result=validate(rows)
        self.assertEqual(len(rows),2)
        self.assertEqual(len(result['same_day']),1)
        self.assertTrue(result['same_day'][0]['conflict_review'])
        self.assertIsNone(result['distance_checks'][0]['nominal_speed_kmh'])
