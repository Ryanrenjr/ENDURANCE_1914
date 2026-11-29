import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const folder = 'docs/screenshots/phase-07';
test('release geography has real raster detail in both projections and usable failure states', async ({ page }) => {
  await page.goto('/en/explore/#caird');
  const map=page.locator('.explorer-map .narrative-map');
  await expect(map).toHaveAttribute('data-terrain-state','ready');
  const colours=await map.locator('.modern-relief-layer canvas').evaluate((el)=>{
    const canvas=el as HTMLCanvasElement, context=canvas.getContext('2d')!;
    const pixels=context.getImageData(0,0,canvas.width,canvas.height).data, values=new Set();
    for(let i=0;i<pixels.length;i+=400) if(pixels[i+3]) values.add(`${pixels[i]},${pixels[i+1]},${pixels[i+2]}`);
    return values.size;
  });
  expect(colours).toBeGreaterThan(20);
  await page.getByRole('button',{name:'World context',exact:true}).click(); await expect(map).toHaveAttribute('data-projection','EPSG:3857'); await expect(map).toHaveAttribute('data-terrain-state','ready');
  await page.route('**/images/geography/*',route=>route.abort());
  await page.goto('/en/explore/#beset'); await page.reload(); await expect(map).toHaveAttribute('data-terrain-state','failed'); await expect(map).toHaveAttribute('data-map-state','ready');
  await expect(map).toContainText('real coastline references remain');
  await page.route('**/data/*land-50m.geojson',route=>route.abort());
  await page.reload(); await expect(map).toHaveAttribute('data-map-state','failed'); await expect(map).toContainText('Geography unavailable');
  await page.locator('.event-selector select').selectOption('rescue'); await expect(page.locator('.explorer-story')).toContainText('28');
});
test('landfall is ashore, camp is after sinking, and 2022 has no live expedition groups',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'}); await page.goto('/en/story/#event-south-georgia');
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','south-georgia-landfall');
  await expect(page.locator('#event-south-georgia .party-status')).toContainText('Ashore');
  await page.goto('/en/story/#survival-on-ice'); await expect(page.locator('#survival-on-ice')).toContainText('27 October');
  await page.goto('/en/story/#epilogue'); await page.getByRole('button',{name:'Timeline & details'}).click();
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-era','epilogue');
  await expect(page.locator('.narrative-status-bar .party-status')).toHaveCount(0); await expect(page.locator('#epilogue .party-status')).toHaveCount(0);
  await page.goto('/en/explore/#rediscovery'); await expect(page.locator('.explorer-story .party-status')).toHaveCount(0);
});
test('compact bilingual header, local fonts, localized image evidence and responsive modern context',async({page})=>{
  mkdirSync(folder,{recursive:true}); await page.setViewportSize({width:1440,height:1000}); await page.goto('/en/story/');
  await page.evaluate(()=>document.fonts.ready); expect((await page.locator('.narrative-status-bar').boundingBox())!.height).toBeLessThan(130);
  await expect.poll(()=>page.evaluate(()=>document.fonts.check('16px "Earth Notes Serif"'))).toBe(true);
  await page.setViewportSize({width:390,height:844}); await page.goto('/zh/story/#event-south-georgia'); await page.evaluate(()=>document.fonts.ready);
  expect((await page.locator('.narrative-status-bar').boundingBox())!.height).toBeLessThan(145); expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const photo=page.locator('.environment-modern-south-georgia'); await photo.scrollIntoViewIfNeeded();
  await photo.locator('summary').click(); await expect(photo).toContainText('2011年1月19日'); await expect(photo).toContainText('许可条款'); await expect(photo).not.toContainText('Modern environmental photograph');
  await expect(photo.locator('img')).toHaveJSProperty('complete',true); expect(await photo.locator('img').evaluate(el=>(el as HTMLImageElement).currentSrc)).toContain('-800.webp');
  await page.screenshot({path:`${folder}/mobile-modern-georgia-rights.png`});
});
test('release metadata has bilingual social images and local review remains unindexed',async({page,request})=>{
  for(const locale of ['en','zh']){
    await page.goto(`/${locale}/story/`); await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',new RegExp(`/social/og-${locale}.jpg$`));
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content','1200');
    if(!process.env.SITE_URL) await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex, nofollow');
    expect((await request.get(`/social/og-${locale}.jpg`)).ok()).toBe(true);
  }
});
test('mobile finale keeps its caption separate from depth labels',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/zh/story/#the-descent');await page.evaluate(()=>document.fonts.ready);await page.locator('#descent-depth').fill('3008');
  const overlaps=await page.locator('.depth-reading p:not(.doc-kicker)').evaluate(p=>{
    const range=document.createRange();range.selectNodeContents(p);
    const text=[...range.getClientRects()].filter(r=>r.width>0),labels=[...document.querySelectorAll('.descent-ruler span')].map(el=>el.getBoundingClientRect());
    return text.some(a=>labels.some(b=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top));
  });
  expect(overlaps).toBe(false);await expect(page.locator('.depth-reading')).toContainText('再次找到坚忍号');
});
