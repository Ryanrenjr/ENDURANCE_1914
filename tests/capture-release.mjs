// Actual uncut browser recordings. No synthetic scroll frames or timeline compositing.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir, rename, writeFile, readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { get } from 'node:http';
const folder = resolve('docs/recordings/phase-06'); await mkdir(folder, { recursive: true });
const server = spawn('.venv/Scripts/python.exe', ['-m','http.server','3107','--directory','out','--bind','127.0.0.1'], { windowsHide:true, stdio:'ignore' });
const captures = []; let browser;
const selected = new Set(process.argv.slice(2));
async function glide(page, selector, fraction=0, duration=1500) {
  await page.locator(selector).first().evaluate((el,{fraction,duration})=>new Promise(done=>{
    const offset=parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height'))||0, from=scrollY;
    const to=el.getBoundingClientRect().top+scrollY-offset+Math.max(0,el.clientHeight-innerHeight+offset)*fraction;
    const start=performance.now(); const tick=now=>{ const p=Math.min(1,(now-start)/duration);scrollTo({top:from+(to-from)*p*p*(3-2*p),behavior:'instant'});if(p<1)requestAnimationFrame(tick);else done();};requestAnimationFrame(tick);
  }),{fraction,duration});
}
async function complete(page,mobile) {
  const hold=ms=>page.waitForTimeout(ms);
  await hold(1500); await glide(page,'.overview-map'); await page.locator('.overview-map .map-mode-buttons button').nth(1).click(); await hold(1400);
  await page.locator('.overview-map .map-mode-buttons button').nth(0).click(); await hold(1200);
  if(mobile){await page.locator('.timeline-expand').click();await hold(1800);await page.locator('.timeline-expand').click();}
  await glide(page,'#event-departure');await hold(1400);
  await glide(page,'#journey-to-antarctica');await page.locator('[data-globe-state="ready"], [data-globe-state="fallback"]').waitFor();await glide(page,'#journey-to-antarctica',1,5000);
  await glide(page,'#into-the-unknown .doc-photograph');await hold(1200);
  await glide(page,'#trapped');await hold(1600);await glide(page,'.environment-modern-pack-ice');await hold(1700);await glide(page,'#trapped-in-ice');await page.locator('#ice-density').fill('85');await hold(1600);
  for(const id of ['the-long-winter','abandon-ship','event-sinking','survival-on-ice','event-ice-departure','elephant-island']){await glide(page,`#${id}`,0,1800);await hold(1600);}
  await glide(page,'#elephant-island .doc-photograph');await hold(1500);await glide(page,'.environment-modern-elephant');await hold(1700);
  await glide(page,'#the-impossible-voyage .primary-beat');await hold(1800);
  await glide(page,'#impossible-crossing');await glide(page,'#impossible-crossing',1,5000);await glide(page,'.ocean-scale');await hold(1200);
  for(const id of ['event-south-georgia','event-crossing','after-a-century']){await glide(page,`#${id}`,0,1800);await hold(1800);}
  await glide(page,'#after-a-century .doc-photograph');await hold(1400);await glide(page,'.doc-ending');await hold(2200);
  await glide(page,'#epilogue');await hold(1800);await glide(page,'#the-descent');await glide(page,'#the-descent',1,5500);await hold(1500);
}
async function capture(name,mobile,action,path='/en/story/') {
  if (selected.size && !selected.has(name)) return;
  const size=mobile?{width:390,height:844}:{width:1440,height:1000};
  const context=await browser.newContext({viewport:size,isMobile:mobile,hasTouch:mobile,recordVideo:{dir:folder,size},reducedMotion:'no-preference'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));const video=page.video();await page.goto(`http://127.0.0.1:3107${path}`);await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';});
  await page.evaluate(()=>document.fonts.ready); await action(page);await context.close();await rename(await video.path(),join(folder,`${name}.webm`));captures.push({name,viewport:size,actualBrowserCapture:true,pageErrors:errors});console.log('Recorded',name);if(errors.length)throw new Error(errors.join('\n'));
}
try {
  for(let i=0;i<50;i++){try{await new Promise((ok,fail)=>get('http://127.0.0.1:3107/en/story/',r=>{r.resume();ok();}).on('error',fail));break;}catch{await new Promise(r=>setTimeout(r,100));}}
  browser=await chromium.launch({channel:'msedge',headless:true});
  await capture('story-desktop',false,page=>complete(page,false));
  await capture('story-mobile',true,page=>complete(page,true),'/zh/story/');
  await capture('explore-timeline',false,async page=>{
    await page.waitForTimeout(1200);await page.getByRole('button',{name:'Expedition overview',exact:true}).click();await page.waitForTimeout(1400);
    await page.getByRole('button',{name:'Original plan',exact:true}).click();await page.waitForTimeout(1400);
    for(const id of ['departure','beset','abandon','landfall','caird','crossing','rescue','rediscovery']){await page.locator('.event-selector select').selectOption(id);await page.evaluate(()=>scrollTo({top:document.querySelector('.explorer-story').getBoundingClientRect().top+scrollY,behavior:'instant'}));await page.waitForTimeout(1600);}
    await page.locator('.explorer-story>a').first().click();await page.waitForTimeout(1500);
  },'/en/explore/');

  await capture('social-polar-journey',false,async page=>{
    await glide(page,'#journey-to-antarctica',0,1200);await page.locator('[data-globe-state="ready"], [data-globe-state="fallback"]').waitFor();await page.waitForTimeout(2500);await glide(page,'#journey-to-antarctica',1,12000);await page.waitForTimeout(2500);
  });
  await capture('social-ice-pressure',true,async page=>{
    await glide(page,'#trapped-in-ice',0,1200);await page.waitForTimeout(1800);
    for(const value of ['25','45','65','85','95']){await page.locator('#ice-density').fill(value);await page.waitForTimeout(2700);}
    await page.waitForTimeout(2000);
  },'/zh/story/');
  await capture('social-island-crossing',false,async page=>{
    await glide(page,'#impossible-crossing',0,1200);await page.locator('.voyage-stage [data-terrain-state="ready"]').waitFor();await page.waitForTimeout(2000);await glide(page,'#impossible-crossing',1,10000);await page.waitForTimeout(1800);await glide(page,'.ocean-scale',0,2600);await page.waitForTimeout(2500);
  });
  await capture('social-ocean-descent',true,async page=>{
    await glide(page,'#epilogue',0,1200);await page.waitForTimeout(2300);await glide(page,'#the-descent',0,2000);await page.waitForTimeout(1400);await glide(page,'#the-descent',1,12500);await page.waitForTimeout(2500);
  },'/zh/story/');
  const previous = selected.size ? await readFile(join(folder,'captures.json'),'utf8').then(t=>JSON.parse(t).captures).catch(()=>[]) : [];
  const merged = new Map([...previous,...captures].map(c=>[c.name,c]));
  await writeFile(join(folder,'captures.json'),JSON.stringify({capturedAt:'2026-11-29',audio:false,captures:[...merged.values()]},null,2)+'\n');
} finally {await browser?.close();server.kill();}
