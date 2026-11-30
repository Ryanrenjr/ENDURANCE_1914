import {test,expect} from '@playwright/test';
import {mkdirSync,writeFileSync} from 'node:fs';
import chapters from '../../public/data/narrative/chapters.json';

test('continuous bilingual reading keeps every main paragraph accessible on desktop and phone',async({page})=>{
 test.setTimeout(150000);const results=[];const folder='docs/screenshots/final-editorial';mkdirSync(folder,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const mobile of [false,true])for(const locale of ['zh','en'] as const){
  await page.setViewportSize(mobile?{width:390,height:844}:{width:1440,height:1000});await page.goto(`/${locale}/story/`);await page.evaluate(()=>document.fonts.ready);
  for(const chapter of chapters){
   const section=page.locator(`#${chapter.id}`);const paragraphs=section.locator('.editorial-narration>div>p');
   for(let i=0;i<await paragraphs.count();i++){await paragraphs.nth(i).scrollIntoViewIfNeeded();await expect(paragraphs.nth(i)).toBeVisible();expect(await paragraphs.nth(i).evaluate(el=>!el.closest('details'))).toBe(true);}
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   if([7,8,10,11,12].includes(chapter.number)){await section.locator('h2').first().scrollIntoViewIfNeeded();await page.screenshot({path:`${folder}/${locale}-${mobile?'mobile':'desktop'}-chapter-${chapter.number}.png`});}
  }
  await page.locator('#epilogue').scrollIntoViewIfNeeded();await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','rediscovery');
  results.push({locale,mobile,chapters:12,mainParagraphs:chapters.reduce((n,c)=>n+c.paragraphs[locale].length,0),noHorizontalOverflow:true,mainProseOutsideDetails:true});
 }
 mkdirSync('docs/performance/final-editorial',{recursive:true});writeFileSync('docs/performance/final-editorial/reading-walkthrough.json',JSON.stringify({kind:'Automated real-browser reading-order check; not an external audience study',results},null,2));
});
