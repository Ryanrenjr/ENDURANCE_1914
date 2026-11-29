import { test, expect } from '@playwright/test';
test('real geography scales and image failure fallback', async ({ page }) => {
  await page.route('**/images/cinematic/iceberg-*.webp', route => route.abort());
  await page.goto('/en/');
  await expect(page.locator('.atmospheric-background [data-asset-state]')).toHaveAttribute('data-asset-state', 'placeholder');
  await expect(page.locator('.asset-placeholder').first()).toContainText('Photograph unavailable');
  await page.locator('#scene-3').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'World map', exact: true }).click();
  await expect(page.locator('.geographic-camera')).toHaveAttribute('data-projection','EPSG:3857');
  await page.getByRole('button', { name: 'Weddell Sea', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Weddell Sea', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.geographic-canvas canvas').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
