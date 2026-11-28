import unittest
from pyproj import Transformer


class ProjectionTests(unittest.TestCase):
    def test_authority_definition_matches_frontend_reference(self):
        transform = Transformer.from_crs("EPSG:4326", "EPSG:3031", always_xy=True)
        x, y = transform.transform(0, -71)
        self.assertAlmostEqual(x, 0, places=5)
        self.assertAlmostEqual(y, 2082760.1085, places=3)


if __name__ == "__main__":
    unittest.main()
