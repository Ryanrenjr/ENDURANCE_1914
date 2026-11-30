import{test,expect}from'@playwright/test';
test('Explore has an immediate module-loading poster, timed failure and retry without losing its event',async({page})=>{
 test.setTimeout(45000);
 let blocked=true,release!:()=>void;const stalled=new Promise<void>(resolve=>{release=resolve;});
 const intercept=async(route:import('@playwright/test').Route)=>{if(blocked){await stalled;await route.abort().catch(()=>{});}else await route.continue();};
 await page.route('**/images/geography/*',intercept);
 await page.route('**/data/*land-50m.geojson*',intercept);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/zh/explore/#caird',{waitUntil:'domcontentloaded'});
 await expect(page.locator('.narrative-map .map-state-message')).toContainText('正在展开');
 await expect(page.locator('.narrative-map')).toHaveAttribute('data-map-state','failed',{timeout:13000});
 await expect(page.locator('.explorer-story')).toContainText('6');
 blocked=false;
 await page.getByRole('button',{name:'重试地图'}).click();
 await expect(page.locator('.narrative-map')).toHaveAttribute('data-terrain-state','ready');
 await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');
 release();await page.unrouteAll({behavior:'ignoreErrors'});
});
test('depth keyboard endpoints and discovery caption agree at exactly 3008 metres',async({page})=>{
 await page.goto('/en/story/#the-descent');const slider=page.locator('#descent-depth'),stage=page.locator('.descent-stage');
 await slider.fill('3007');await expect(stage).toHaveAttribute('data-depth','3007');await expect(stage).toHaveAttribute('data-discovery-revealed','false');
 await slider.focus();await page.keyboard.press('End');await expect(stage).toHaveAttribute('data-depth','3008');await expect(stage).toHaveAttribute('data-discovery-revealed','true');
 await expect(page.locator('.depth-reading')).toContainText('ENDURANCE FOUND');await page.keyboard.press('Home');await expect(stage).toHaveAttribute('data-depth','0');await expect(stage).toHaveAttribute('data-discovery-revealed','false');
 await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','rediscovery');
});
test('restricted historical images never ship, load, or hotlink; archive links remain useful',async({page,request})=>{
 const requests:string[]=[];page.on('request',r=>{if(/images\/(historical|documentary)\//.test(r.url()))requests.push(r.url());});
 await page.goto('/zh/archive/');await expect(page.locator('[data-asset-state="external"]')).toHaveCount(6);await expect(page.locator('main img')).toHaveCount(0);await expect(page.getByRole('link',{name:'查看来源档案'})).toHaveCount(6);
 await page.goto('/en/story/');await expect(page.locator('.editorial-documentary [data-asset-state="external"]')).toHaveCount(0);await expect(page.locator('#the-long-winter [data-editorial-visual="drift"]')).toBeAttached();expect(requests).toEqual([]);
 expect((await request.get('/images/historical/endurance-1400.webp')).status()).toBe(404);
 const robots=await request.get('/robots.txt');expect(robots.ok()).toBe(true);expect(await robots.text()).toContain('Disallow: /');
 const xml=await request.get('/sitemap.xml');expect(xml.ok()).toBe(true);if(!process.env.SITE_URL)expect(await xml.text()).not.toContain('<loc>');
 const notfound=await request.get('/404.html');expect(notfound.ok()).toBe(true);expect(await notfound.text()).toContain('Off the chart.');
 const missing=await page.goto('/missing-beta-page/');expect(missing!.status()).toBe(404);await expect(page.getByRole('link',{name:'中文纪录片'})).toBeVisible();
});
test('the exported Explore poster remains visible before JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 await page.goto('/zh/explore/');await expect(page.locator('[data-map-loading="module"]')).toBeVisible();await expect(page.locator('[data-map-loading="module"]')).toContainText('地图加载中');await context.close();
});
test('bilingual public navigation never becomes an unintended protocol-relative URL',async({page})=>{
 for(const locale of ['en','zh'])for(const section of ['', 'story/','explore/','about/']){
  await page.goto(`/${locale}/${section}`);await expect(page.locator('a[href^="//"]')).toHaveCount(0);
  await expect(page.locator('footer a')).toHaveAttribute('href',`/${locale}/about/`);
 }
});
