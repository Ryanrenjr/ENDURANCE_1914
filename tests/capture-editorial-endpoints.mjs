// Supplement the uncut walkthroughs with actual keyboard Home/End captures.
import {chromium,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,rename,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
const folder=resolve('docs/recordings/phase-07-5');
const shots=resolve('docs/screenshots/phase-07-5/recordings');
await mkdir(folder,{recursive:true});await mkdir(shots,{recursive:true});
const server=spawn('.venv/Scripts/python.exe',['scripts/serve-static.py','--port','3121'],{windowsHide:true,stdio:'ignore'});
let browser;const records=[];
try {
 await new Promise(r=>setTimeout(r,600));browser=await chromium.launch({channel:'msedge',headless:true});
 for(const mobile of [false,true])for(const locale of ['zh','en']) {
  const name=`endpoint-${locale}-${mobile?'mobile':'desktop'}`;
  const size=mobile?{width:1080,height:1920}:{width:1920,height:1080};
  const context=await browser.newContext({viewport:size,deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile,recordVideo:{dir:folder,size}});
  const page=await context.newPage(),video=page.video(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:3121/${locale}/story/`);
  if(mobile)await page.locator('meta[name="viewport"]').evaluate(el=>el.setAttribute('content','width=360, initial-scale=3'));
  await page.evaluate(()=>document.fonts.ready);
  await page.goto(`http://127.0.0.1:3121/${locale}/story/#the-descent`);
  const slider=page.locator('#descent-depth');await slider.scrollIntoViewIfNeeded();await slider.focus();
  await page.keyboard.press('Home');await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth','0');await page.waitForTimeout(1000);
  await page.keyboard.press('End');await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth','3008');
  await expect(page.locator('.depth-reading')).toContainText(locale==='zh'?'再次找到坚忍号':'ENDURANCE FOUND');
  await page.waitForTimeout(1500);await page.screenshot({path:join(shots,name+'.png'),scale:'css'});
  // Real scroll input requests another compositor frame after the terminal DOM update.
  await page.mouse.wheel(0,1);await page.waitForTimeout(200);await page.mouse.wheel(0,-1);
  await page.waitForTimeout(3500);await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth','3008');
  await context.close();await rename(await video.path(),join(folder,name+'.webm'));
  records.push({name,locale,size,actualBrowserCapture:true,physicalPhone:false,input:'Keyboard Home then End; small real wheel input; terminal hold',depthMetres:3008,pageErrors:errors});
  console.log(name,3008,errors);if(errors.length)throw new Error(errors.join('\n'));
 }
 await writeFile(join(folder,'endpoints.json'),JSON.stringify(records,null,2)+'\n');
}finally{await browser?.close();server.kill();}
