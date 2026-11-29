import { test, expect } from '@playwright/test';
import { writeFileSync } from 'node:fs';
test('photographs decode locally, retain provenance and use responsive sources', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/en/');
  const hero = page.locator('.atmospheric-background img');
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  for (const selector of ['.satellite-study img']) {
    const image = page.locator(selector);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator('.archive-plate [data-asset-state]')).toHaveAttribute('data-asset-state','external');
  await expect(page.locator('.archive-plate a').first()).toHaveAttribute('href',/^https:/);
  await expect(page.locator('.satellite-study')).toContainText('1994-10-03');
  await expect(page.locator('.ship-scene')).not.toContainText('UNVERIFIED');
  const desktopSrc = await hero.evaluate(img => (img as HTMLImageElement).currentSrc);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh/');
  await expect.poll(() => hero.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const mobileSrc = await hero.evaluate(img => (img as HTMLImageElement).currentSrc);
  expect(mobileSrc).toContain('1000.webp');
  const metrics = await page.evaluate(() => ({ navigation: performance.getEntriesByType('navigation')[0]?.toJSON(), images: performance.getEntriesByType('resource').filter(entry => (entry as PerformanceResourceTiming).initiatorType === 'img').map(entry => entry.toJSON()) }));
  writeFileSync('docs/screenshots/phase-07/home-regression/loading-check.json', JSON.stringify({ desktopSrc, mobileSrc, metrics, note: 'Local unthrottled headless Edge; not a field performance score.' }, null, 2));
  expect(errors).toEqual([]);
});
