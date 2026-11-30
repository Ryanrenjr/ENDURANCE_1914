import { test, expect } from '@playwright/test';
test('opening remains usable with delayed images and silent media', async ({ page }) => {
  await page.route('**/images/**', async route => { await new Promise(resolve => setTimeout(resolve, 1800)); await route.continue(); });
  await page.goto('/en/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('link', { name: 'Start documentary now' })).toBeVisible();
  await expect(page.locator('audio')).toHaveCount(0);
  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.locator('.ambient-sound')).toHaveCount(0);
  await expect(page.getByText('Photograph unavailable', { exact: false })).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#scene-2').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: '2 / Island shelter', exact: false }).click();
  await expect(page.locator('.historical-montage h2')).toHaveText('Two boats became shelter for twenty-two.');
  await expect(page.locator('.historical-montage .scene-copy')).toContainText('APR–AUG 1916');
  await expect(page.locator('.crew-photograph')).toHaveCount(0);
  await expect(page.locator('.crew-marks i')).toHaveCount(28);
  await page.getByRole('button', { name: '1 / The ship', exact: false }).click();
  await expect(page.locator('.historical-montage')).toContainText('Original photographic records');
});
test('scroll drives world, Antarctic and Weddell views', async ({ page }) => {
  await page.goto('/en/');
  for (const [progress, label] of [[0, 'World map'], [.5, 'Antarctica'], [.9, 'Weddell Sea']] as const) {
    await page.locator('#scene-3').evaluate((el, p) => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, el.getBoundingClientRect().top + scrollY + (el.clientHeight - innerHeight) * p); }, progress);
    await expect(page.getByRole('button', { name: label, exact: true })).toHaveAttribute('aria-pressed', 'true');
  }
});
