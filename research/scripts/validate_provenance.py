"""Small dependency-free gate; not a replacement for editorial review."""
KINDS = {"Observed", "Reconstructed", "Interpolated", "Illustrative", "Modern Observation"}


def validate_provenance(record):
    provenance = record.get("provenance", {})
    return bool(
        provenance.get("sourceId")
        and provenance.get("kind") in KINDS
        and provenance.get("verification") == "verified"
        and provenance.get("rights") == "cleared"
    )
