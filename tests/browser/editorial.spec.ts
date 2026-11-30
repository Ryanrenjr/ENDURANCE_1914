import {test,expect} from '@playwright/test';
import {mkdirSync,writeFileSync} from 'node:fs';
import chapters from '../../public/data/narrative/chapters.json';
test('twelve chapters keep essential history visible and every chapter has a meaningful visual',async({page})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});
 for(const locale of ['zh','en']){
  await page.goto(`/${locale}/story/`);await expect(page.locator('[data-documentary-chapter]')).toHaveCount(12);await expect(page.locator('.editorial-documentary [data-asset-state="external"]')).toHaveCount(0);
  for(const c of chapters){const section=page.locator(`#${c.id}`);await expect(section.locator('.editorial-narration>div>p')).toHaveCount(c.paragraphs[locale as 'zh'|'en'].length);await expect(section.locator('.editorial-narration>div>p').first()).toBeVisible();await expect(section.locator('[data-editorial-visual], .environment-photograph, .narrative-map').first()).toBeAttached();expect(await section.locator('.editorial-narration').evaluate(el=>el.closest('details')===null)).toBe(true);}
  await expect(page.locator('#escape-in-boats .editorial-narration')).toContainText('Stancomb Wills');await expect(page.locator('#the-waiting-party .editorial-narration')).toContainText('Luis Pardo');
  if(locale==='zh')await expect(page.locator('.environment-modern-pack-ice .environment-label')).not.toContainText('source describes');
 }
});
test('legacy ending and new camp/boat links resolve to the right date and party',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [hash,id] of [['after-a-century','rescue'],['patience-camp','patience'],['event-ice-departure','ice-departure'],['escape-in-boats','ice-departure'],['event-crossing','crossing'],['event-sinking','sinking']]){await page.goto(`/en/story/#${hash}`);await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event',id);}
 await page.goto('/en/story/#the-waiting-party');await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','rescue-attempts');await page.getByRole('button',{name:'Sources',exact:true}).click();await expect(page.locator('#doc-source-panel')).toContainText('XI–XII');
 await page.getByRole('button',{name:'Close sources',exact:true}).click();
 await page.goto('/en/story/#epilogue');await expect(page.locator('.reading-label')).toContainText('100%');
 await page.getByRole('button',{name:'Sources',exact:true}).click();await expect(page.locator('#doc-source-panel a[href="https://endurance22.org/endurance-is-found"]')).toHaveCount(1);await expect(page.locator('#doc-source-panel')).not.toContainText('Chapter Preface');
});
test('public image inventory distinguishes successful media, rights-held records and real visibility',async({page})=>{
 test.setTimeout(90000);const report:unknown[]=[];mkdirSync('docs/performance/final-editorial',{recursive:true});
 for(const locale of ['zh','en'])for(const section of ['', 'story/','explore/','science/','archive/']){
  await page.goto(`/${locale}/${section}`);await page.emulateMedia({reducedMotion:'reduce'});const imgs=page.locator('main img');
  for(let i=0;i<await imgs.count();i++){const img=imgs.nth(i);await img.scrollIntoViewIfNeeded();await img.evaluate((el)=>{(el as HTMLImageElement).loading='eager';return (el as HTMLImageElement).decode();});await expect(img).toBeVisible();report.push(await img.evaluate(el=>{const i=el as HTMLImageElement,r=i.getBoundingClientRect();return {page:location.pathname,src:i.currentSrc,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight,width:r.width,height:r.height,opacity:getComputedStyle(i).opacity,loaded:i.complete&&i.naturalWidth>0};}));}
  if(section==='archive/')await expect(page.locator('[data-asset-state="external"]')).toHaveCount(6);
  if(section==='story/'||!section)await expect(page.locator('[data-asset-state="external"]')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 writeFileSync('docs/performance/final-editorial/image-inventory.json',JSON.stringify({normalLocalNetwork:true,observed:report,rightsHeldRecords:6,historyImagesRestored:false,note:'Visible image elements decoded after scrolling. Failure injection is covered separately; this is not a field-network certification.'},null,2));
});
