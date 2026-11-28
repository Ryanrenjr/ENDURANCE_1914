import { test, expect } from '@playwright/test';
test('bilingual navigation, polar map, layers and timeline', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('/zh/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page.locator('h1')).toContainText('未知边缘');
  await page.goto('/zh/explore/');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  await page.locator('#polar-map').scrollIntoViewIfNeeded();
  await page.getByRole('checkbox').uncheck();
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await page.getByRole('combobox').selectOption('EPSG:3857');
  await expect(page.locator('.map-caption')).toContainText('GLOBAL CONTEXT');
  await page.getByRole('combobox').selectOption('EPSG:3031');
  await page.getByRole('checkbox').check();
  await page.getByRole('slider').fill('75');
  await expect(page.locator('output')).toHaveText('75%');
  await expect(page.locator('.timeline')).toContainText('METHODOLOGY');
  await page.screenshot({ path: 'test-results/desktop-map.png', fullPage: true });
  await page.goto('/zh/');
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('At the edge');
  expect(errors).toEqual([]);
});
test('mobile routes, reduced motion and story time', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/story');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  await page.getByRole('slider').fill('60');
  await expect(page.locator('output')).toHaveText('60%');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/mobile-story.png', fullPage: true });
  for (const section of ['explore', 'science', 'archive', 'about']) {
    await page.goto(`/en/${section}`); await expect(page.locator('h1')).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test('story scrolling drives the shared preview clock', async ({ page }) => {
  await page.goto('/en/story/');
  await expect(page.locator('.polar-map canvas')).toBeVisible();
  await page.locator('#polar-map').scrollIntoViewIfNeeded();
  await expect.poll(async () => Number((await page.locator('output').innerText()).replace('%', ''))).toBeGreaterThan(0);
});
