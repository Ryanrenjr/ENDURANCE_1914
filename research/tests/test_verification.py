import sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parents[1]/'scripts'))
from publication_gate import grade_evidence,publication_status

class VerificationTests(unittest.TestCase):
    def test_scan_disagreement_is_not_a(self):
        e={'original_checked':True,'date_and_coordinate_match':True,'original_locator':'page'}
        self.assertEqual(grade_evidence(e,['disagrees']),'D')
        self.assertEqual(grade_evidence({**e,'date_and_coordinate_match':False},[]),'C')
        self.assertEqual(grade_evidence(e,[]),'A')
    def test_same_lineage_is_not_independent(self):
        self.assertEqual(grade_evidence({'independent_support':True,'independence_documented':False},[]),'C')
        self.assertEqual(grade_evidence({'independent_support':True,'independence_documented':True},[]),'B')
    def test_grade_does_not_grant_rights(self):
        self.assertEqual(publication_status({'grade':'A'}),'license_unconfirmed_local_only')
    def test_rights_and_manual_release_are_both_required(self):
        r={'grade':'A','rights':{'derived_publication':True,'attribution_satisfied':True}}
        self.assertEqual(publication_status(r),'licensed_but_not_approved')
        self.assertEqual(publication_status({**r,'public_release_approved':True}),'eligible_for_manual_public_release')
        self.assertEqual(publication_status({**r,'grade':'D','public_release_approved':True}),'licensed_but_not_approved')
