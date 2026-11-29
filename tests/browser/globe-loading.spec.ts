import { test, expect } from '@playwright/test';
test('a stalled globe texture falls back while the historical context remains readable', async ({ page }) => {
  await page.route('**/images/earth/blue-marble-*.webp', async route => { await new Promise(resolve => setTimeout(resolve, 9000)); await route.abort(); });
  await page.goto('/en/story/#journey-to-antarctica', { waitUntil:'domcontentloaded' });
  await page.locator('#journey-to-antarctica').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-globe-state]')).toHaveAttribute('data-globe-state','fallback', {timeout:10000});
  await expect(page.locator('.globe-flat canvas').first()).toBeVisible();
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','departure');
  await expect(page.locator('.globe-geography-label')).toContainText('South Georgia');
});
