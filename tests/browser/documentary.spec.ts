import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import chapters from '../../public/data/narrative/chapters.json';
test('homepage leads to complete twelve-chapter documentary and linked map', async ({ page }) => {
  test.setTimeout(90000); const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en/'); await page.getByRole('link', { name: 'Start documentary now' }).click();
  await expect(page.locator('[data-documentary-chapter]')).toHaveCount(12);
  await expect(page.locator('.overview-map canvas').first()).toBeAttached();
  mkdirSync('docs/screenshots/final-editorial/story', { recursive: true });
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  for (const c of chapters) {
    await page.locator(`#${c.id}`).evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '64')));
    await expect(page.locator('.doc-controls a[aria-current="step"]')).toHaveAttribute('href', `#${c.id}`);
    await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-chapter', c.id);
    await page.locator(`#${c.id} img`).evaluateAll(async imgs => { await Promise.all(imgs.map(img => ((img as HTMLImageElement).loading = 'eager', (img as HTMLImageElement).decode()))); });
    await page.waitForTimeout(1500);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `docs/screenshots/final-editorial/story/desktop-chapter-${c.number}.png` });
  }
  await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','expedition-start');
  await page.screenshot({ path: 'docs/screenshots/final-editorial/story/desktop-full.png', fullPage: true });
  await expect(page.locator('.doc-ending')).toContainText('Twenty-eight people returned');
  await page.locator('.doc-ending h2').scrollIntoViewIfNeeded();
  const photoBounds = await page.locator('.visual-rescue > .editorial-diagram').boundingBox();
  const endingBounds = await page.locator('.doc-ending').boundingBox();
  expect(photoBounds!.y + photoBounds!.height).toBeLessThanOrEqual(endingBounds!.y + 1);
  await page.screenshot({ path: 'docs/screenshots/final-editorial/story/desktop-ending.png' });
  await page.goto('/en/story/#epilogue'); await page.getByRole('button', { name: 'Sources', exact: true }).click();
  await expect(page.locator('#doc-source-panel')).toContainText('Endurance is Found');
  await page.getByRole('button', { name: 'Close sources' }).click();
  await page.goto('/en/story/#the-impossible-voyage');
  await expect(page.locator('.doc-current-event')).toContainText('24 APR');
  await expect(page.locator('.doc-route-label')).toContainText('NOT THE SAILED TRACK');
  await page.locator('.doc-language').click();
  await expect(page).toHaveURL(/zh\/story\/#the-impossible-voyage/);
  await expect(page.locator('#the-impossible-voyage-title')).toHaveText('一千多公里的海洋');
  expect(errors).toEqual([]);
});
test('mobile reduced-motion story, image fallback and all chapters remain readable', async ({ page }) => {
  test.setTimeout(60000); await page.setViewportSize({ width: 390, height: 844 }); await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/zh/story/');
  for (const c of chapters) {
    await page.locator(`#${c.id}`).evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height') || '100')));
    await expect(page.locator('.doc-controls a[aria-current="step"]')).toHaveAttribute('href', `#${c.id}`);
    await page.locator(`#${c.id} img`).evaluateAll(async imgs => { await Promise.all(imgs.map(img => ((img as HTMLImageElement).loading = 'eager', (img as HTMLImageElement).decode()))); });
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `docs/screenshots/final-editorial/story/mobile-chapter-${c.number}.png` });
  }
  await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','expedition-start');
  await page.screenshot({ path: 'docs/screenshots/final-editorial/story/mobile-full.png', fullPage: true });
  await page.route('**/images/release/pack-ice-*.webp', route => route.abort());
  await page.goto('/en/story/#trapped');
  await page.locator('.environment-modern-pack-ice').scrollIntoViewIfNeeded();
  await expect(page.locator('.environment-modern-pack-ice [data-asset-state]')).toHaveAttribute('data-asset-state', 'placeholder');
  await expect(page.locator('.environment-modern-pack-ice .asset-placeholder')).toContainText('Photograph unavailable');
  await expect(page.locator('#the-long-winter .editorial-narration')).toContainText('Frank Hurley');
});
test('slow photography does not block text, keyboard chapter navigation or sharing', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/images/historical/endurance-*.webp', async route => {
    await new Promise(resolve => setTimeout(resolve, 2500)); await route.continue();
  });
  await page.goto('/en/story/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toHaveText('The Last Great Crossing');
  await page.getByRole('button', { name: 'Twelve chapters' }).click(); const chapter = page.locator('.doc-controls a[href="#trapped"]');
  await chapter.focus(); await page.keyboard.press('Enter');
  await expect(chapter).toHaveAttribute('aria-current', 'step');
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-chapter', 'trapped');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  await expect(page.locator('.doc-share-status')).toContainText('Chapter link copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('/en/story/#trapped');
});
