"""Separate evidence quality from rights. No automatic public export operation."""
def publication_status(record):
    rights=record.get('rights',{})
    if rights.get('research_use') is False:
        return 'restricted_local_review'
    if rights.get('derived_publication') is not True or rights.get('attribution_satisfied') is not True:
        return 'license_unconfirmed_local_only'
    if record.get('grade') not in ('A','B') or not record.get('public_release_approved',False):
        return 'licensed_but_not_approved'
    return 'eligible_for_manual_public_release'

def grade_evidence(evidence,issues):
    # Conflict takes priority; checking a scan does not mean its value agrees.
    if issues:return 'D'
    if evidence.get('original_checked') and evidence.get('date_and_coordinate_match') and evidence.get('original_locator'):
        return 'A'
    if evidence.get('independent_support') and evidence.get('independence_documented'):
        return 'B'
    return 'C'
