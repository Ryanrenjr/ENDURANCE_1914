"""Create local responsive derivatives from reviewed CC photographs/remote imagery."""
from pathlib import Path
import json, hashlib, re, html
from PIL import Image, ImageOps
ROOT=Path(__file__).resolve().parents[1];original=ROOT/'.tools/media-originals/phase-06';out=ROOT/'public/images/release';out.mkdir(parents=True,exist_ok=True)
selected=json.loads((original/'selected-photography.json').read_text(encoding='utf-8'))
copy={
 'south-georgia':('cinematic','South Georgia’s southeast coast, modern photograph; not the 1916 crossing route','2011-01-19',{'alt':'南乔治亚岛东南海岸的现代摄影，并非1916年的穿山路线','date':'2011年1月19日','authenticity':'现代环境摄影，非1916年现场记录'}),
 'elephant':('cinematic','Modern Point Wild coast, Elephant Island, with chinstrap penguins; not the 1916 camp','2011-01-22',{'alt':'现代象岛Point Wild海岸与帽带企鹅，不是1916年营地影像','date':'2011年1月22日','authenticity':'现代环境摄影，非1916年营地记录'}),
 'pack-ice':('satellite','Modern CBERS-4 image of Weddell Sea floes and a tabular iceberg; not 1915 sea ice','2019-12; source describes 13 December scene and 17 December publication',{'alt':'CBERS-4现代遥感影像：威德尔海浮冰与桌状冰山，不是1915年冰况','date':'2019年12月；来源说明13日成像、17日发布','authenticity':'现代遥感影像，非1915年观测'})
}
assets=[];locales=json.loads((ROOT/'public/data/photo-locales.json').read_text(encoding='utf-8'))
for record in selected:
    id=record['id']
    if id not in copy: continue
    category,alt,date,zh=copy[id];info=record['record']['imageinfo'][0];meta=info['extmetadata']
    clean=lambda key: html.unescape(re.sub('<[^>]+>','',meta.get(key,{}).get('value',''))).strip()
    if clean('LicenseShortName')!='CC BY-SA 2.0': raise ValueError('Re-review unexpected licence')
    source=original/(id+'.jpg');image=ImageOps.exif_transpose(Image.open(source)).convert('RGB');outputs=[]
    for width in [800,1600,2400]:
        w=min(width,image.width);h=round(image.height*w/image.width);p=out/f'{id}-{w}.webp'
        image.resize((w,h),Image.Resampling.LANCZOS).save(p,'WEBP',quality=86,method=6)
        outputs.append({'file':p.relative_to(ROOT).as_posix(),'dimensions':[w,h],'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
    asset={'id':'modern-'+id,'category':category,'src':'/'+outputs[-1]['file'].removeprefix('public/'),'mobileSrc':'/'+outputs[0]['file'].removeprefix('public/'),'srcSet':', '.join('/'+p['file'].removeprefix('public/')+' '+str(p['dimensions'][0])+'w' for p in outputs),'alt':alt,'author':clean('Artist'),'collection':'CBERS-4 / Oton Barros / INPE' if id=='pack-ice' else 'Photographer’s original / Wikimedia Commons','date':date,'sourceUrl':info.get('descriptionurl','https://commons.wikimedia.org/wiki/'+record['record']['title'].replace(' ','_')),'originalUrl':info['url'],'license':'CC BY-SA 2.0; resized WebP derivatives remain under the same licence','licenseUrl':clean('LicenseUrl'),'authenticity':'Modern remote sensing, not historical conditions' if category=='satellite' else 'Modern environmental photograph, not expedition-era evidence','verification':'verified','width':image.width,'height':image.height,'originalSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'retrievedAt':'2026-11-29','outputs':outputs,'processing':'Proportional WebP derivatives, original content/colour retained; responsive cover crops are presentation only. No AI alteration.','publicReleaseRights':'CC BY-SA 2.0 worldwide grant; attribution, source, licence and modification notice retained'}
    asset['title']=record['record']['title'].removeprefix('File:').removesuffix('.jpg')
    assets.append(asset);locales[asset['id']]={**zh,'collection':'CBERS-4 / Oton Barros / INPE' if id=='pack-ice' else '摄影师原作，经维基共享资源提供','license':'CC BY-SA 2.0；保留署名与来源，缩放及WebP衍生图沿用同一许可'}
(ROOT/'public/data/release-photographs.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(ROOT/'public/data/photo-locales.json').write_text(json.dumps(locales,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Release photographs',[(a['id'],sum(x['bytes'] for x in a['outputs'])) for a in assets])
