import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
const folder='docs/screenshots/phase-06';await mkdir(folder,{recursive:true});
const server=spawn('.venv/Scripts/python.exe',['-m','http.server','3110','--directory','out','--bind','127.0.0.1'],{windowsHide:true,stdio:'ignore'});
await new Promise(r=>setTimeout(r,500));const browser=await chromium.launch({channel:'msedge'});
async function align(page,selector){await page.locator(selector).first().evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY-parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height')||'0')-12,behavior:'instant'}));await page.waitForTimeout(1200);}
try{
 for(const [name,size,locale]of [['desktop',{width:1440,height:1000},'en'],['mobile',{width:390,height:844},'zh']]){
  const page=await browser.newPage({viewport:size,reducedMotion:'reduce'});await page.goto(`http://127.0.0.1:3110/${locale}/story/`);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);
  await align(page,'.overview-map');await page.locator('.overview-map .map-mode-buttons button').nth(1).click();await page.waitForTimeout(1200);await page.screenshot({path:`${folder}/${name}-map-overview.png`});
  await page.locator('.overview-map .map-mode-buttons button').nth(0).click();await page.waitForTimeout(1200);await page.screenshot({path:`${folder}/${name}-plan-comparison.png`});
  await page.goto(`http://127.0.0.1:3110/${locale}/story/#the-impossible-voyage`);await align(page,'#the-impossible-voyage .primary-beat .party-status');await page.screenshot({path:`${folder}/${name}-party-split-detail.png`});
  await page.goto(`http://127.0.0.1:3110/${locale}/explore/#landfall`);await page.locator('.map-mode-buttons button').nth(0).click();await page.locator('.explorer-map .narrative-map[data-map-state="ready"]').waitFor();await page.waitForTimeout(1200);await page.locator('.explorer-map [data-terrain-state="ready"]').waitFor();await page.locator('.explorer-map').screenshot({path:`${folder}/${name}-atlas-overview.png`});await page.close();
 }
}finally{await browser.close();server.kill();}
