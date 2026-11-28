import { test, expect } from '@playwright/test';
test('five cinematic scenes, responsive layout and motion preferences', async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en/');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  await expect(page.locator('.geographic-canvas')).toHaveAttribute('data-camera-state', 'idle');
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await expect(page.locator('[data-scene]')).toHaveCount(5);
  await expect(page.locator('.atmospheric-background img')).toHaveJSProperty('complete', true);
  for (let i = 1; i <= 5; i++) {
    await page.locator(`#scene-${i}`).scrollIntoViewIfNeeded();
    await expect(page.locator(`#scene-${i}`)).toBeVisible();
    await expect(page.locator('.chapter-progress a[aria-current="step"]')).toHaveAttribute('href', `#scene-${i}`);
    await page.locator(`#scene-${i} img`).evaluateAll(async images => { await Promise.all(images.map(image => (image as HTMLImageElement).decode().catch(() => {}))); });
    await page.locator(`#scene-${i}`).screenshot({ path: `docs/screenshots/phase-02-6/desktop-scene-${i}.png`, animations: 'disabled' });
  }
  await page.screenshot({ path: 'docs/screenshots/phase-02-6/desktop-full.png', fullPage: true });
  await expect(page.getByRole('link', { name: 'Enter the story', exact: false })).toBeVisible();
  await expect(page.locator('#polar-map .map-toolbar')).toHaveCount(0);
  await page.goto('/en/explore/');
  await page.getByRole('combobox').selectOption('EPSG:3857');
  await expect(page.locator('.map-caption')).toContainText('GLOBAL CONTEXT');
  await page.getByRole('combobox').selectOption('EPSG:3031');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/zh/');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  for (let i = 1; i <= 5; i++) {
    await page.locator(`#scene-${i}`).scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.chapter-progress a[aria-current="step"]')).toHaveAttribute('href', `#scene-${i}`);
    await page.locator(`#scene-${i} img`).evaluateAll(async images => { await Promise.all(images.map(image => (image as HTMLImageElement).decode().catch(() => {}))); });
    await page.locator(`#scene-${i}`).screenshot({ path: `docs/screenshots/phase-02-6/mobile-scene-${i}.png`, animations: 'disabled' });
  }
  await page.screenshot({ path: 'docs/screenshots/phase-02-6/mobile-full.png', fullPage: true });
  expect(await page.locator('.camera-plane').first().evaluate(el => getComputedStyle(el).transform)).toBe('none');
  expect(errors).toEqual([]);
});
