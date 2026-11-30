import { test, expect } from '@playwright/test';

test('sticky shots remain legible through natural desktop and mobile scroll', async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 375, height: 667 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/en/');
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
    for (let i = 1; i <= 4; i++) {
      for (const fraction of [.05, .7]) {
        await page.locator(`#scene-${i}`).evaluate((el, p) => scrollTo(0, el.getBoundingClientRect().top + scrollY + (el.clientHeight - innerHeight) * p), fraction);
        const scene = page.locator(`#scene-${i} .cinematic-scene`);
        await expect(scene).toHaveCSS('opacity', '1');
        expect(await scene.evaluate(el => getComputedStyle(el).transform)).toBe('none');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
    }
    await page.locator('#scene-1').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY));
    const bounds = await page.locator('.hero-title h1').boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(viewport.width);
    await expect(page.locator('footer')).not.toContainText('PHASE');
    await expect(page.locator('.phase-label')).toHaveCount(0);
    for (const [sceneId, selector] of [['scene-2', '.montage-controls'], ['scene-4', '.crew-marks']]) {
      await page.locator(`#${sceneId}`).evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY));
      const sceneBounds = await page.locator(`#${sceneId} .cinematic-scene`).boundingBox();
      const contentBounds = await page.locator(selector).boundingBox();
      expect(contentBounds!.y + contentBounds!.height, `${viewport.width}x${viewport.height}: ${selector} is not clipped`).toBeLessThanOrEqual(sceneBounds!.y + sceneBounds!.height);
    }
    if (viewport.height === 667) await page.screenshot({ path: 'docs/screenshots/final-editorial/home-regression/mobile-compact-human.png' });
  }
});

test('mobile motion-enabled opening fits below chapter navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/');
  await page.locator('#scene-1').evaluate(el => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, el.getBoundingClientRect().top + scrollY); });
  await page.locator('.atmospheric-background img').evaluate(img => (img as HTMLImageElement).decode());
  await page.waitForTimeout(1800);
  const shot = await page.locator('.unknown-scene').boundingBox();
  expect(shot!.y + shot!.height).toBeLessThanOrEqual(845);
  await page.screenshot({ path: 'docs/screenshots/final-editorial/home-regression/mobile-opening-motion.png' });
});
