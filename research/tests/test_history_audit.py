"""Meaningful notation and source-preservation checks; no downloads required."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('history', Path(__file__).parents[1] / 'scripts/explore_history.py')
history = importlib.util.module_from_spec(spec)
spec.loader.exec_module(history)

class HistoricalNotationTests(unittest.TestCase):
    def test_sexagesimal_not_decimal(self):
        value, issue = history.angle('60.30', 'S', True)
        self.assertEqual(value, -60.5)
        self.assertIsNone(issue)
        self.assertAlmostEqual(history.angle('53.17.30', 'W', False)[0], -(53 + 17/60 + 30/3600))

    def test_no_guessing_of_ambiguous_or_invalid_values(self):
        for raw, hemisphere, latitude in [('61.75', 'W', False), ('90.01', 'S', True), ('54.10', '', True), ('Wild Camp', 'S', True), ('', 'W', False)]:
            value, issue = history.angle(raw, hemisphere, latitude)
            self.assertIsNone(value)
            self.assertIsNotNone(issue)

    def test_phase_is_candidate_and_separates_ship_from_ice_party(self):
        self.assertEqual(history.phase('1915-01-18', 'ENDURANCE_1914-1915.txt'), 'beset_boundary_review')
        self.assertEqual(history.phase('1915-11-22', 'ENDURANCE_1914-1915.txt'), 'post_abandonment_ice_drift')
        self.assertEqual(history.phase('1916-04-25', 'JAMES_CAIRD_LOG-APRIL-MAY_1916.txt'), 'james_caird_voyage_or_landing')

if __name__ == '__main__':
    unittest.main()
