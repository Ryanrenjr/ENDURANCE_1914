import { test, expect } from '@playwright/test';
test('bilingual navigation, polar map, layers and timeline', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('/zh/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page.locator('h1')).toContainText('未知边缘');
  await page.goto('/zh/explore/');
  await expect(page.locator('.narrative-map canvas').first()).toBeVisible();
  await page.locator('#polar-map').scrollIntoViewIfNeeded();
  await page.getByText('地图选项', { exact: true }).click();
  await page.getByRole('checkbox').uncheck();
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await page.locator('.explorer-places select').selectOption('EPSG:3857');
  await expect(page.locator('.narrative-map')).toHaveAttribute('data-projection', 'EPSG:3857');
  await page.locator('.explorer-places select').selectOption('EPSG:3031');
  await page.getByRole('checkbox').check();
  await page.locator('.event-selector select').selectOption('caird');
  await expect(page.locator('.explorer-story')).toContainText('James Caird');
  await page.locator('.event-selector select').selectOption('rediscovery');
  await expect(page.locator('.explorer-story')).toContainText('2022');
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
  await expect(page.locator('.documentary-canvas canvas').first()).toBeAttached();
  await page.getByRole('button', { name: 'Eight chapters' }).click(); await page.locator('.doc-controls a[href="#elephant-island"]').click();
  await expect(page.locator('.doc-controls a[aria-current="step"]')).toHaveAttribute('href', '#elephant-island');
  await expect.poll(async () => Number((await page.locator('output').innerText()).replace('%', ''))).toBeGreaterThan(50);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/mobile-story.png', fullPage: true });
  for (const section of ['explore', 'science', 'archive', 'about']) {
    await page.goto(`/en/${section}`); await expect(page.locator('h1')).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test('story scrolling drives the shared documentary clock', async ({ page }) => {
  await page.goto('/en/story/');
  await expect(page.locator('.documentary-canvas canvas').first()).toBeAttached();
  await page.locator('#trapped').scrollIntoViewIfNeeded();
  await expect.poll(async () => Number((await page.locator('output').innerText()).replace('%', ''))).toBeGreaterThan(0);
});
