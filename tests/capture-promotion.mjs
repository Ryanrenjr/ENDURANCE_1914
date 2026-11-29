// Actual Chinese browser captures; no compositing, hidden controls, injected film frames or audio.
import{chromium}from'@playwright/test';import{spawn}from'node:child_process';import{mkdir,rename,writeFile,readFile}from'node:fs/promises';import{resolve,join}from'node:path';
const folder=resolve('docs/recordings/phase-07/promotion');await mkdir(folder,{recursive:true});
const server=spawn('.venv/Scripts/python.exe',['scripts/serve-static.py','--port','3117'],{windowsHide:true,stdio:'ignore'});
const selected=new Set(process.argv.slice(2)),onlyMissing=selected.delete('--missing'),captures=[];let browser;
const completed=new Set(await readFile(join(folder,'captures.json'),'utf8').then(t=>JSON.parse(t).captures.filter(c=>!c.pageErrors.length).map(c=>c.name)).catch(()=>[]));
async function glide(page,selector,fraction=0,duration=1800){
 await page.locator(selector).first().evaluate((el,{fraction,duration})=>new Promise(done=>{
  const offset=parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height'))||0,from=scrollY,to=el.getBoundingClientRect().top+scrollY-offset+Math.max(0,el.clientHeight-innerHeight+offset)*fraction,start=performance.now();
  const tick=now=>{const p=Math.min(1,(now-start)/duration);scrollTo({top:from+(to-from)*p*p*(3-2*p),behavior:'instant'});if(p<1)requestAnimationFrame(tick);else done();};requestAnimationFrame(tick);
 }),{fraction,duration});
}
const shots=[
 {id:'01-home',path:'/zh/',sources:['polar-photograph','project-illustrations'],run:async p=>{await p.locator('.atmospheric-background img').evaluate(i=>i.decode());await p.waitForTimeout(2800);await glide(p,'#scene-1',.85,6500);await p.waitForTimeout(1500);}},
 {id:'02-globe',path:'/zh/story/#journey-to-antarctica',sources:['blue-marble-200407'],run:async p=>{await glide(p,'#journey-to-antarctica');await p.locator('[data-globe-state="ready"],[data-globe-state="fallback"]').waitFor();await p.waitForTimeout(1800);await glide(p,'#journey-to-antarctica',1,10500);await p.waitForTimeout(1500);}},
 {id:'03-expedition-map',path:'/zh/explore/#caird',sources:['natural-earth-gray-relief','modern-place-references','project-illustrations'],run:async p=>{await p.getByRole('button',{name:'远征总览',exact:true}).click();await p.locator('[data-terrain-state="ready"]').waitFor();await glide(p,'.explorer-map');await p.waitForTimeout(2800);await p.getByRole('button',{name:'原定计划',exact:true}).click();await p.waitForTimeout(3500);await p.getByRole('button',{name:'远征总览',exact:true}).click();await p.waitForTimeout(3500);}},
 {id:'04-historical-timeline',path:'/zh/explore/#departure',sources:['natural-earth-gray-relief','modern-place-references','project-illustrations'],run:async p=>{await glide(p,'.explorer-timeline');for(const event of ['departure','beset','abandon','sinking','landfall','caird','crossing','rescue']){await p.locator('.event-selector select').selectOption(event);await p.waitForTimeout(1700);}}},
 {id:'05-sea-ice',path:'/zh/story/#trapped-in-ice',sources:['project-illustrations'],run:async p=>{await glide(p,'#trapped-in-ice');await p.locator('[data-canvas-state="ready"]').waitFor();await p.waitForTimeout(1400);for(let n=20;n<=95;n+=3){await p.locator('#ice-density').fill(String(n));await p.waitForTimeout(230);}await p.waitForTimeout(2500);}},
 {id:'06-six-and-twenty-two',path:'/zh/story/#the-impossible-voyage',sources:['project-illustrations'],run:async p=>{await glide(p,'#the-impossible-voyage .primary-beat');await p.waitForTimeout(2500);await glide(p,'#the-impossible-voyage .primary-beat .party-status',0,5000);await p.waitForTimeout(3500);}},
 {id:'07-james-caird',path:'/zh/story/#impossible-crossing',sources:['natural-earth-gray-relief','modern-place-references','project-illustrations'],run:async p=>{await glide(p,'#impossible-crossing');await p.locator('.voyage-stage [data-terrain-state="ready"]').waitFor();await p.waitForTimeout(1800);await glide(p,'#impossible-crossing',1,10500);await p.waitForTimeout(1800);}},
 {id:'08-descent',path:'/zh/story/#the-descent',sources:['project-illustrations'],run:async p=>{await glide(p,'#the-descent');await p.waitForTimeout(1800);await glide(p,'#the-descent',1,12000);await p.locator('#descent-depth').fill('3008');await p.waitForTimeout(2200);}},
 {id:'09-all-returned',path:'/zh/story/#after-a-century',sources:['project-illustrations'],run:async p=>{await glide(p,'.doc-ending');await p.waitForTimeout(10000);}},
];
async function capture(shot,portrait){
 const name=`${shot.id}-${portrait?'portrait':'landscape'}`;if(selected.size&&!selected.has(name))return;
 if(onlyMissing&&completed.has(name))return;
 const viewport=portrait?{width:1080,height:1920}:{width:1920,height:1080},output=portrait?{width:1080,height:1920}:{width:1920,height:1080};
 const context=await browser.newContext({viewport,deviceScaleFactor:portrait?3:1,isMobile:portrait,hasTouch:portrait,reducedMotion:'no-preference',recordVideo:{dir:folder,size:output}});
 const recordingStart=performance.now(),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));const video=page.video();
 await page.goto(`http://127.0.0.1:3117${shot.path}`);await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';});
 // Native mobile viewport emulation, not enlargement of a small recorded frame.
 // The recorder uses CSS viewport pixels; a small recording viewport would be padded.
 if(portrait){await page.locator('meta[name="viewport"]').evaluate(el=>el.setAttribute('content','width=360, initial-scale=3'));await page.waitForTimeout(900);}
 const targets={'02-globe':'#journey-to-antarctica','03-expedition-map':'.explorer-map','04-historical-timeline':'.explorer-timeline','05-sea-ice':'#trapped-in-ice','06-six-and-twenty-two':'#the-impossible-voyage .primary-beat','07-james-caird':'#impossible-crossing','08-descent':'#the-descent','09-all-returned':'.doc-ending'};
 if(targets[shot.id])await glide(page,targets[shot.id]);
 if(shot.id==='01-home')await page.locator('.atmospheric-background img').evaluate(i=>i.decode());
 if(shot.id==='02-globe')await page.locator('[data-globe-state="ready"],[data-globe-state="fallback"]').waitFor();
 if(['03-expedition-map','04-historical-timeline'].includes(shot.id))await page.locator('.explorer-map [data-terrain-state="ready"]').waitFor();
 if(shot.id==='07-james-caird')await page.locator('.voyage-stage [data-terrain-state="ready"]').waitFor();
 await page.waitForTimeout(900);const cleanStartSeconds=(performance.now()-recordingStart)/1000;
 await shot.run(page);const cleanDurationSeconds=(performance.now()-recordingStart)/1000-cleanStartSeconds;
 await page.screenshot({path:`docs/screenshots/phase-07/promotion/${name}.png`,scale:'css'});
 const layoutViewport=await page.evaluate(()=>({width:innerWidth,height:innerHeight,scale:visualViewport?.scale,devicePixelRatio}));
 const globe=page.locator('[data-globe-state]'),globeState=await globe.count()?await globe.first().getAttribute('data-globe-state'):null;
 await context.close();await rename(await video.path(),join(folder,`${name}.webm`));
 captures.push({name,viewport,output,layoutViewport,deviceScaleFactor:portrait?3:1,locale:'zh',sourceIds:shot.sources,actualBrowserCapture:true,globeState,pageErrors:errors,audio:false,cleanStartSeconds,cleanDurationSeconds,rawContainsPreparation:true,framing:'Native browser window; portrait uses a 360 CSS-pixel mobile viewport and browser page scale 3. The recording window itself is 1080×1920; no padded or enlarged small video. Not a physical-phone recording.'});
 const previous=await readFile(join(folder,'captures.json'),'utf8').then(t=>JSON.parse(t).captures).catch(()=>[]),merged=new Map([...previous,...captures].map(c=>[c.name,c]));await writeFile(join(folder,'captures.json'),JSON.stringify({capturedAt:'2026-11-29',audio:false,captures:[...merged.values()]},null,2)+'\n');
 console.log('Recorded',name,JSON.stringify(errors));if(errors.length)throw new Error(errors.join('\n'));
}
try{
 await new Promise(r=>setTimeout(r,500));await mkdir('docs/screenshots/phase-07/promotion',{recursive:true});browser=await chromium.launch({channel:'msedge',headless:true});
 for(const portrait of [false,true])for(const shot of shots)await capture(shot,portrait);
}finally{await browser?.close();server.kill();}
