"""Idempotent release isolation; preserve held images locally and all research inputs."""
from pathlib import Path
import json,hashlib,shutil
ROOT=Path(__file__).resolve().parents[1];HOLD=ROOT/'.tools/rights-held/phase-07';HOLD.mkdir(parents=True,exist_ok=True)
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def hold_file(path):
 p=(ROOT/path).resolve()
 if not p.is_relative_to((ROOT/'public/images').resolve()):raise ValueError('Only enumerated public image derivatives may be held')
 if not p.exists():return
 dest=HOLD/p.relative_to(ROOT);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest)
 if digest(p)!=digest(dest):raise ValueError('Held copy mismatch')
 p.unlink() # Verified individual derivative, never a directory or a research original.
for name in ['assets-manifest.json','narrative/photographs.json']:
 p=ROOT/'public/data'/name;original=p.read_bytes();backup=HOLD/'metadata'/name;backup.parent.mkdir(parents=True,exist_ok=True)
 if not backup.exists():backup.write_bytes(original)
 data=json.loads(original);assets=data['assets'] if isinstance(data,dict) else data
 for asset in assets:
  if asset['category']!='historical':continue
  for output in asset.get('outputs',[]):hold_file(output['file'])
  asset['publicationStatus']='external-only'
  asset['publicationDecision']='Target-region republication not confirmed; source link only in global Beta and promotional recordings'
  for key in ['src','srcSet','mobileSrc']:asset.pop(key,None)
 if isinstance(data,dict):
  for asset in assets:
   if asset['id'].startswith('hero-alternative-'):
    for output in asset.get('outputs',[]):hold_file(output['file'])
  data['assets']=[a for a in assets if not a['id'].startswith('hero-alternative-')]
  data['releaseCandidate']={'phase':'07','photographyManifest':'/data/release-photographs.json','terrainManifest':'/data/terrain-assets.json','fontsManifest':'/data/font-assets.json','localizedCaptions':'/data/photo-locales.json','rightsReport':'/data/publication-rights.json','globalHistoricalRights':'Historical images excluded from shipped files; source records linked externally'}
 p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n','utf-8')
# Unused review candidates are retained locally, not in the deployed asset tree.
for name in ['alternative-a.webp','alternative-b-1200.webp','alternative-c-1200.webp','alternative-d-1200.webp']:
 hold_file('public/images/cinematic/'+name)
rights_path=ROOT/'public/data/rights-review.json';review=json.loads(rights_path.read_text('utf-8'));review['phase']='07';review['releaseStatus']='Global-access Beta: six historical images external-only, not shipped or cleared for promotional reuse'
for asset in review['assets']:
 asset['websiteImageDisplay']=not asset['historical'];asset['socialVideoUse']='not-cleared; external links only' if asset['historical'] else 'conditional on the individual licence and attribution; see publication-rights.json'
 asset['releaseAction']='external-only; held derivatives excluded from public/' if asset['historical'] else 'display under recorded terms'
rights_path.write_text(json.dumps(review,ensure_ascii=False,indent=2)+'\n','utf-8')
records=[]
def row(id,category,author,source,license,credit,web,video,scope,**extra):
 records.append(dict(id=id,category=category,author=author,sourceUrl=source,license=license,requiredAttribution=credit,websiteDisplay=web,socialVideo=video,territorialScope=scope,reviewedAt='2026-11-29',**extra))
for asset in json.loads((ROOT/'public/data/assets-manifest.json').read_text('utf-8'))['assets']+json.loads((ROOT/'public/data/narrative/photographs.json').read_text('utf-8'))+json.loads((ROOT/'public/data/release-photographs.json').read_text('utf-8')):
 if any(a['id']==asset['id'] for a in records):continue
 historical=asset['category']=='historical';cc=asset['license'].startswith('CC BY-SA')
 row(asset['id'],asset['category'],asset['author'],asset.get('sourceUrl'),asset['license'],f"{asset['author']} / {asset.get('collection','')} / source, title, date and licence",'external-link-only' if historical else 'permitted-with-conditions','excluded' if historical else 'ShareAlike-and-credit-required' if cc else 'permitted-with-recorded-conditions','Australia/US evidence only; other territories unresolved, so no republication' if historical else 'Worldwide licence grant subject to conditions' if cc else 'Unsplash licence terms' if 'Unsplash' in asset['license'] else 'NASA informational/editorial usage conditions; no endorsement' if asset['id']=='satellite' else 'Natural Earth public domain',publicationStatus=asset.get('publicationStatus','display'),sourceDate=asset['date'],shippedImageFiles=[] if historical else [o['file'] for o in asset.get('outputs',[])])
earth=json.loads((ROOT/'public/data/experience-assets.json').read_text('utf-8'))
row(earth['id'],'satellite',earth['author'],earth['sourceUrl'],earth['license'],'NASA Earth Observatory / Reto Stöckli / July 2004 Blue Marble monthly composite; not 1915 ice','permitted-informational','permitted-editorial-no-endorsement','NASA usage conditions; third-party assets and branding excluded',shippedImageFiles=[o['file'] for o in earth['outputs']])
terrain=json.loads((ROOT/'public/data/terrain-assets.json').read_text('utf-8'))
row(terrain['id'],'geography',terrain['author'],terrain['sourceUrl'],terrain['license'],'Natural Earth / CleanTOPO2 · modern generalized relief, not 1915 ice','permitted','permitted','Public domain per Natural Earth',shippedImageFiles=['public'+o['src'] for o in terrain['outputs']])
for font in json.loads((ROOT/'public/data/font-assets.json').read_text('utf-8')):
 row(font['family'],'font',font['family']+' font authors; copyright in OFL file',font['sourceUrl'],font['license'],font['licenseFile']+'; modified subsets renamed','permitted','permitted-rendered-output','SIL OFL 1.1 worldwide; font redistribution terms retained',shippedImageFiles=['public'+font['src']])
row('modern-place-references','geography','Wikidata contributors','https://www.wikidata.org/wiki/Wikidata:Licensing','CC0','Wikidata references retained per location','permitted','permitted','CC0 public-domain dedication')
row('project-illustrations','original','ENDURANCE 1914 / EARTH NOTES','Project source files','Project-owner controlled original work','Teaching / illustrative labels retained for ice, ocean, schematic connections and crew marks','permitted-by-project-owner','permitted-by-project-owner','Project-owner publication authority; not historical or physically validated imagery',shippedImageFiles=['public/images/antarctica-overview.svg','public/images/polar-landscape.svg','public/images/cinematic/atmosphere.svg','public/social/og-en.jpg','public/social/og-zh.jpg','public/icon.svg'])
row('lucide-icons','icon','Lucide contributors','https://lucide.dev/license','ISC','Retain dependency copyright and ISC notice','permitted','permitted','ISC licence')
row('endurance22-wreck-media','historical-modern','Falklands Maritime Heritage Trust / National Geographic','https://endurance22.org/endurance-is-found','No republication licence obtained','Official announcement link only','external-link-only','excluded','No territorial republication clearance; no substitute wreck images',shippedImageFiles=[])
row('sound-video','audio-video','Not obtained',None,'No third-party audio/video distributed','Default silent; no unlicensed footage or music','not-shipped','not-shipped','No grant assumed')
(ROOT/'public/data/publication-rights.json').write_text(json.dumps({'target':'Global-access Public Beta; unconfirmed historical images excluded','records':records},ensure_ascii=False,indent=2)+'\n','utf-8')
print('Publication records',len(records),'historical images held locally; research unchanged')
