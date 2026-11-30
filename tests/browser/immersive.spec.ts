import { test, expect } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
const folder = 'docs/screenshots/final-editorial';
test('desktop four experiences render, respond and preserve the story ending', async ({ page }) => {
  test.setTimeout(90000); mkdirSync(folder, { recursive: true });
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en/story/'); await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await page.locator('#journey-to-antarctica').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '64')));
  await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state', /ready|fallback/);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${folder}/desktop-a-globe.png` });
  const globe = await page.locator('[data-globe-state]').getAttribute('data-globe-state');
  writeFileSync(`${folder}/globe-capability.json`, JSON.stringify({ actualState: globe, browser: 'Edge headless', viewport: [1440, 1000] }, null, 2));
  await page.locator('#journey-to-antarctica .experience-tools button').nth(2).click();
  await page.screenshot({ path: `${folder}/desktop-a-antarctica.png` });
  await page.locator('#trapped-in-ice').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '64')));
  await page.locator('#ice-density').fill('85'); await expect(page.locator('.ice-instrument')).toContainText('85%');
  await expect(page.locator('.ice-laboratory canvas')).toHaveAttribute('data-canvas-state', 'ready'); await page.waitForTimeout(150);
  await expect(page.locator('.ice-instrument')).toContainText('press against a hull');
  await page.screenshot({ path: `${folder}/desktop-b-ice.png` });
  await page.locator('#impossible-crossing').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '64')));
  await expect(page.locator('.voyage-stage .narrative-map')).toHaveAttribute('data-map-state', 'ready');
  await page.locator('#voyage-progress').fill('50'); await page.waitForTimeout(200);
  const paintedRoute = await page.locator('.voyage-stage .schematic-route-layer canvas').evaluate(canvas => {
    const node = canvas as HTMLCanvasElement, pixels = node.getContext('2d')!.getImageData(0, 0, node.width, node.height).data;
    let count = 0; for (let i = 0; i < pixels.length; i += 4) if (pixels[i] > 120 && pixels[i + 1] > 100 && pixels[i + 2] < 160 && pixels[i + 3] > 80) count++;
    return count;
  });
  expect(paintedRoute, 'schematic connection is painted while the camera is still moving').toBeGreaterThan(20);
  await page.screenshot({ path: `${folder}/desktop-c-voyage-in-motion.png` });
  await page.locator('#voyage-progress').fill('100'); await expect(page.locator('.voyage-date')).toContainText('10 MAY 1916');
  await expect(page.locator('.voyage-stage canvas').first()).toBeVisible(); await page.waitForTimeout(1200);
  await page.screenshot({ path: `${folder}/desktop-c-voyage.png` });
  await page.locator('#the-descent').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '64')));
  await page.locator('#descent-depth').fill('3008'); await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth', '3008');
  await expect(page.locator('.depth-reading')).toContainText('ENDURANCE FOUND');
  await page.waitForTimeout(200); // Let the 80ms light transition settle before the evidence frame.
  await page.screenshot({ path: `${folder}/desktop-d-descent.png` });
  await page.locator('#descent-depth').focus(); await page.keyboard.press('ArrowLeft'); await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth', '3007');
  await page.locator('.doc-ending h2').scrollIntoViewIfNeeded(); await expect(page.locator('.doc-ending')).toContainText('Twenty-eight people returned');
  await page.screenshot({ path: `${folder}/desktop-ending.png` });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); expect(errors).toEqual([]);
});
test('mobile touch controls, reduced motion and progress are usable', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  test.setTimeout(90000); await page.setViewportSize({ width: 390, height: 844 }); await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/zh/story/'); await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  for (const [id, name] of [['journey-to-antarctica', 'a-globe'], ['trapped-in-ice', 'b-ice'], ['impossible-crossing', 'c-voyage'], ['the-descent', 'd-descent']]) {
    await page.locator(`#${id}`).evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '100')));
    if (id === 'journey-to-antarctica') await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state', /ready|fallback/);
    if (id === 'trapped-in-ice') { await page.locator('#ice-density').fill('80'); await expect(page.locator('.ice-laboratory canvas')).toHaveAttribute('data-canvas-state', 'ready'); await page.waitForTimeout(150); }
    if (id === 'impossible-crossing') { await page.locator('#voyage-progress').fill('100'); await expect(page.locator('.voyage-stage .narrative-map')).toHaveAttribute('data-map-state', 'ready'); await page.waitForTimeout(400); }
    if (id === 'the-descent') { await page.locator('#descent-depth').fill('3008'); await expect(page.locator('.marine-particles')).toBeHidden(); }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
    await page.screenshot({ path: `${folder}/mobile-${name}.png` });
  }
  await page.locator('#descent-depth').fill('0'); await expect(page.locator('.descent-stage')).toHaveAttribute('data-depth', '0');
  await page.locator('#the-descent .depth-instrument button').tap();
  await page.locator('#the-descent').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY + (el.clientHeight - innerHeight + 100) * .5 - 100));
  await expect.poll(async () => Number(await page.locator('.descent-stage').getAttribute('data-depth'))).toBeGreaterThan(1000);
  await context.close();
});
test('WebGL and texture failure fall back to real two-dimensional geography', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('/en/story/#journey-to-antarctica');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#journey-to-antarctica').evaluate(el => scrollTo({top: el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height')), behavior: 'instant'}));
  await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state', 'fallback');
  await expect(page.locator('.globe-flat canvas').first()).toBeVisible();
  await page.getByRole('button', { name: 'Sources', exact: true }).click(); await expect(page.locator('#doc-source-panel')).toContainText('South');
});
test('short mobile viewports keep controls and source labels in frame', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 }); await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/story/'); await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  for (const [id, control] of [['journey-to-antarctica', '.experience-tools'], ['trapped-in-ice', '.ice-instrument'], ['impossible-crossing', '.voyage-control'], ['the-descent', '.depth-instrument']]) {
    await page.locator(`#${id}`).evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '100')));
    const bounds = await page.locator(`#${id} ${control}`).boundingBox(), credit = await page.locator(`#${id} .experience-credit`).boundingBox();
    expect(bounds!.y).toBeGreaterThanOrEqual(100); expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(667);
    expect(credit!.y + credit!.height).toBeLessThanOrEqual(667); expect(credit!.y).toBeGreaterThanOrEqual(bounds!.y + bounds!.height);
  }
});
test('texture network error keeps Story readable and falls back', async ({ page }) => {
  await page.route('**/images/earth/*.webp', route => route.abort());
  await page.goto('/en/story/#journey-to-antarctica'); await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state', 'fallback');
  await expect(page.locator('h1')).toHaveText('The Last Great Crossing'); await expect(page.locator('.globe-flat canvas').first()).toBeVisible();
});
test('low-capability devices skip three-dimensional texture loading', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 2 }));
  let textureRequests = 0; page.on('request', r => { if (r.url().includes('blue-marble-2048')) textureRequests++; });
  await page.goto('/en/story/#journey-to-antarctica'); await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state', 'fallback');
  await expect(page.locator('.globe-flat canvas').first()).toBeVisible(); expect(textureRequests).toBe(0);
});
test('Explore event playback, place selection, map options and return to story', async ({ page }) => {
  test.setTimeout(60000); await page.setViewportSize({ width: 1440, height: 1000 }); await page.goto('/en/explore/');
  await expect(page.locator('.narrative-map canvas').first()).toBeVisible();
  await page.getByRole('button', { name: 'Elephant Island', exact: true }).click(); await expect(page.locator('.explorer-story')).toContainText('15 APR 1916');
  await page.getByRole('button', { name: 'Play events', exact: true }).click(); await expect(page.locator('.public-explorer')).not.toHaveAttribute('data-active-event','landfall');
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.locator('.event-selector select').selectOption('rediscovery'); await expect(page.locator('.explorer-story')).toContainText('2022');
  await page.getByRole('button', { name: 'Weddell Sea', exact: true }).click(); await expect(page.locator('.explorer-story h2')).toHaveText('The ship is held by sea ice');
  await page.locator('.event-selector select').selectOption('rediscovery'); await page.waitForTimeout(1000);
  await page.screenshot({ path: `${folder}/desktop-explore.png`, fullPage: true });
  await page.getByRole('link', { name: 'Enter this chapter' }).click(); await expect(page).toHaveURL(/story\/#epilogue/);
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/zh/explore/');
  await page.locator('.event-selector select').selectOption('caird'); await expect(page.locator('.explorer-story')).toContainText('James Caird');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `${folder}/mobile-explore.png`, fullPage: true });
  for (const section of ['science', 'archive', 'about']) { await page.goto(`/zh/${section}/`); await expect(page.locator('h1')).toBeVisible(); await expect(page.locator('main')).not.toContainText('基础路由'); }
});
