import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from validate_provenance import validate_provenance


class ProvenanceTests(unittest.TestCase):
    def test_missing_source_is_rejected(self):
        self.assertFalse(validate_provenance({"provenance": {"kind": "Observed"}}))

    def test_verified_cleared_record_is_accepted(self):
        self.assertTrue(validate_provenance({"provenance": {
            "sourceId": "test-only", "kind": "Illustrative",
            "verification": "verified", "rights": "cleared",
        }}))


if __name__ == "__main__":
    unittest.main()
