"""Original social artwork from public-domain modern geography and OFL fonts."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parents[1];out=ROOT/'public/social';out.mkdir(exist_ok=True)
raw=ROOT/'.tools/media-originals/phase-06/fonts'
relief=Image.open(ROOT/'public/images/geography/polar-relief-2048.webp').convert('RGB').crop((330,280,1700,1650)).resize((850,850),Image.Resampling.LANCZOS)
for locale in ['en','zh']:
 canvas=Image.new('RGB',(1200,630),'#0b1520');canvas.paste(relief,(450,-100))
 shade=Image.new('RGB',canvas.size,'#0b1520');mask=Image.new('L',canvas.size)
 ImageDraw.Draw(mask).rectangle((0,0,550,630),fill=230)
 for x in range(550,950):ImageDraw.Draw(mask).line((x,0,x,630),fill=round(230*(950-x)/400))
 canvas=Image.composite(shade,canvas,mask);draw=ImageDraw.Draw(canvas)
 serif=lambda size:ImageFont.truetype(str(raw/'cormorantgaramond.ttf'),size)
 mono=lambda size:ImageFont.truetype(str(raw/'ibmplexmono.ttf'),size)
 sc=lambda size:ImageFont.truetype(str(raw/'notoserifsc.ttf'),size)
 draw.text((58,48),'EARTH NOTES / AN ANTARCTIC EXPEDITION',font=mono(17),fill='#c5a16a')
 draw.text((54,150),'ENDURANCE',font=serif(122),fill='#e9e6dc')
 draw.text((61,297),'1914 — 1916',font=mono(25),fill='#c5a16a')
 if locale=='zh':draw.text((58,375),'冰封之路',font=sc(58),fill='#e9e6dc');draw.text((61,472),'一艘船沉没，28人归来。',font=sc(24),fill='#c8d4d8')
 else:draw.text((61,385),'The ship was lost.',font=serif(43),fill='#e9e6dc');draw.text((61,435),'Twenty-eight people returned.',font=serif(43),fill='#e9e6dc')
 draw.line((61,555,1139,555),fill='#a5bec955',width=1);draw.text((61,577),'MODERN RELIEF / NATURAL EARTH · NOT 1915 ICE',font=mono(13),fill='#a5bec9')
 canvas.save(out/f'og-{locale}.jpg',quality=92,optimize=True)
 print(locale,(out/f'og-{locale}.jpg').stat().st_size)
