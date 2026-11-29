import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const base=process.env.BETA_URL;
if(!base||new URL(base).hostname!=='endurance-1914.vercel.app')throw new Error('Use the confirmed Public Beta origin');
const folder='docs/performance/public-beta',screens='docs/screenshots/public-beta';await mkdir(folder,{recursive:true});await mkdir(screens,{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true}),checks=[],resources=[];
async function check(name,fn){try{const detail=await fn();checks.push({name,passed:true,detail});console.log('PASS',name);}catch(e){checks.push({name,passed:false,error:String(e)});console.log('FAIL',name,String(e));}}
const context=await browser.newContext({baseURL:base,viewport:{width:1440,height:1000},reducedMotion:'reduce'}),request=context.request;
const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 for(const locale of ['zh','en'])for(const section of ['','story/','explore/','science/','archive/','about/'])await check(`${locale}/${section} HTML and metadata`,async()=>{
  const r=await request.get(`/${locale}/${section}`);expect(r.status()).toBe(200);const text=await r.text();expect(text).toContain(`https://endurance-1914.vercel.app/${locale}/${section}`);expect(text).not.toContain('http://localhost:3000');expect(text).toContain('noindex');return {status:r.status(),bytes:Buffer.byteLength(text)};
 });
 await check('robots, sitemap, 404 and excluded history',async()=>{
  expect(await(await request.get('/robots.txt')).text()).toContain('Disallow: /');const xml=await(await request.get('/sitemap.xml')).text();expect((xml.match(/<loc>/g)||[]).length).toBe(12);expect(xml).not.toContain('localhost');expect((await request.get('/no-such-public-beta-page/')).status()).toBe(404);expect((await request.get('/images/historical/endurance-1400.webp')).status()).toBe(404);return {sitemapUrls:12};
 });
 await check('both share images and production cache headers',async()=>{
  for(const src of ['/social/og-zh.jpg','/social/og-en.jpg','/fonts/serif-sc.woff2','/images/geography/polar-relief-2048.webp','/data/polar-land-50m.geojson']){
   const r=await request.get(src);expect(r.status()).toBe(200);resources.push({path:src,status:r.status(),bytes:(await r.body()).length,cacheControl:r.headers()['cache-control'],contentType:r.headers()['content-type'],encoding:r.headers()['content-encoding'],vercelCache:r.headers()['x-vercel-cache']});
  }return resources;
 });
 await check('homepage bilingual navigation and photography',async()=>{
  await page.goto('/zh/');await page.evaluate(()=>document.fonts.ready);await expect(page.locator('h1')).toContainText('ENDURANCE');await page.locator('.atmospheric-background img').evaluate(i=>i.decode());await expect(page.locator('a[href^="//"]')).toHaveCount(0);await page.screenshot({path:`${screens}/home-desktop.png`});await page.goto('/en/');await expect(page.locator('h1')).toContainText('ENDURANCE');return 'Modern photograph decoded; bilingual home rendered';
 });
 for(const locale of ['zh','en'])await check(`${locale} Explore event, timeline, back/forward and Story deep link`,async()=>{
  await page.goto(`/${locale}/explore/#caird`);await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');await expect(page.locator('.narrative-map')).toHaveAttribute('data-map-state','ready',{timeout:30000});await page.locator('.event-selector select').selectOption('crossing');await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','crossing');await page.goBack();await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');await page.goForward();await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','crossing');await page.locator('.explorer-story>a').click();await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','crossing');return page.url();
 });
 await check('Story language switch retains event and 2022 depth endpoints',async()=>{
  await page.locator('.doc-language').click();await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','crossing');await page.goto('/zh/story/#the-descent');const slider=page.locator('#descent-depth');await slider.fill('3007');await expect(page.locator('.descent-stage')).toHaveAttribute('data-discovery-revealed','false');await slider.focus();await page.keyboard.press('End');await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth','3008');await expect(page.locator('.descent-stage')).toHaveAttribute('data-discovery-revealed','true');await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','rediscovery');await page.screenshot({path:`${screens}/depth-3008-desktop.png`});return '3007 hidden, End=3008 discovered; independent 2022 event';
 });
 await check('Explore overview and actual resource load',async()=>{
  await page.goto('/zh/explore/#caird');await page.getByRole('button',{name:'远征总览',exact:true}).click();await expect(page.locator('.narrative-map')).toHaveAttribute('data-terrain-state','ready',{timeout:30000});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);await page.screenshot({path:`${screens}/explore-desktop.png`,fullPage:true});return page.locator('.narrative-map').getAttribute('data-projection');
 });
 await check('mobile responsive narrative, no overflow, reduced motion and no WebGL fallback',async()=>{
  const mobile=await browser.newContext({baseURL:base,viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});await mobile.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply(target,self,args){if(String(args[0]).startsWith('webgl'))return null;return Reflect.apply(target,self,args);}});});const p=await mobile.newPage();await p.goto('/zh/story/#journey-to-antarctica');await expect(p.locator('[data-globe-state]')).toHaveAttribute('data-globe-state','fallback',{timeout:30000});await expect(p.locator('[data-documentary-chapter]')).toHaveCount(8);expect(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);await p.screenshot({path:`${screens}/mobile-globe-fallback.png`});await p.goto('/zh/explore/#caird');await expect(p.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');await expect(p.locator('.narrative-map')).toHaveAttribute('data-map-state','ready',{timeout:30000});expect(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);await p.screenshot({path:`${screens}/explore-mobile.png`,fullPage:true});await mobile.close();return 'Emulated touch viewport only; not physical iPhone/Safari';
 });
 await check('No captured desktop page errors',async()=>{expect(errors).toEqual([]);return errors;});
}finally{await context.close();await browser.close();await writeFile(`${folder}/production-verification.json`,JSON.stringify({origin:base,checkedAt:new Date().toISOString(),browser:'Windows Edge headless; anonymous production URL',checks,passed:checks.every(c=>c.passed),physicalDevices:false},null,2)+'\n');}
if(checks.some(c=>!c.passed))process.exitCode=1;
