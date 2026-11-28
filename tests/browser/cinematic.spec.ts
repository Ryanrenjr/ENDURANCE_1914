import { test, expect } from '@playwright/test';
test('five cinematic scenes, responsive layout and motion preferences', async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en/');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await expect(page.locator('[data-scene]')).toHaveCount(5);
  for (let i = 1; i <= 5; i++) {
    await page.locator(`#scene-${i}`).scrollIntoViewIfNeeded();
    await expect(page.locator(`#scene-${i}`)).toBeVisible();
    await page.screenshot({ path: `docs/screenshots/desktop-scene-${i}.png` });
  }
  await page.screenshot({ path: 'docs/screenshots/desktop-full.png', fullPage: true });
  await expect(page.getByRole('link', { name: 'Enter the story', exact: false })).toBeVisible();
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
    await page.screenshot({ path: `docs/screenshots/mobile-scene-${i}.png` });
  }
  await page.screenshot({ path: 'docs/screenshots/mobile-full.png', fullPage: true });
  expect(await page.locator('.camera-plane').first().evaluate(el => getComputedStyle(el).transform)).toBe('none');
  expect(errors).toEqual([]);
});
