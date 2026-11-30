import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import events from '../../public/data/narrative/historical-events.json';
const folder = 'docs/screenshots/final-editorial';
async function choose(page: import('@playwright/test').Page, id: string) {
  const expand = page.getByRole('button', { name: 'Timeline & details' });
  if (await expand.isVisible() && await expand.getAttribute('aria-expanded') === 'false') await expand.click();
  await page.locator('.event-selector select').selectOption(id);
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event', id);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
test('forward and reverse reading resolve every historical event and the separate epilogue', async ({ page }) => {
  test.setTimeout(90000); mkdirSync(folder, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 }); await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/story/');
  for (const e of [...events, ...events.toReversed()]) {
    await page.locator(`#${e.anchorId}`).evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height')) - 8, behavior: 'instant' }));
    await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event', e.id);
    await expect(page.locator('.doc-current-event')).toContainText(e.historicalDateOrRange.label.en);
  }
  for (const [id, file] of [['caird','party-6-and-22'],['crossing','party-3-3-and-22'],['rescue','party-all-survived'],['rediscovery','separate-epilogue']]) {
    await choose(page,id); await page.waitForTimeout(1100); await page.screenshot({path:`${folder}/desktop-${file}.png`});
  }
  await choose(page,'camp'); await page.screenshot({path:`${folder}/desktop-global-timeline.png`});
  await page.locator('.doc-ending').evaluate(el => el.setAttribute('data-check','rescue-before-epilogue'));
  expect(await page.evaluate(() => document.querySelector('.doc-ending')!.getBoundingClientRect().top < document.querySelector('#epilogue')!.getBoundingClientRect().top)).toBe(true);
});
test('event links preserve history, precise language context and Story–Explore identity', async ({ page }) => {
  await page.goto('/en/story/#event-sinking'); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','sinking');
  await choose(page,'crossing'); await expect(page).toHaveURL(/#event-crossing$/);
  await page.goBack(); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','sinking');
  await page.goForward(); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','crossing');
  await page.locator('.doc-language').click(); await expect(page).toHaveURL(/zh\/story\/#event-crossing/);
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','crossing');
  await page.locator('.narrative-actions a[href*="explore"]').click(); await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','crossing');
  await page.locator('.event-selector select').selectOption('landfall'); await page.locator('.event-selector select').selectOption('caird');
  await page.goBack(); await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','landfall');
  await page.goForward(); await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');
  await page.locator('.explorer-story>a').first().click(); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','caird');
  await page.locator('.narrative-actions a[href*="explore"]').click(); await page.locator('.masthead .language').click(); await expect(page).toHaveURL(/en\/explore\/#caird/); await expect(page.locator('.public-explorer')).toHaveAttribute('data-active-event','caird');
});
test('local visual controls never advance historical time; overview explains the plan and gaps', async ({ page }) => {
  await page.goto('/en/story/#trapped-in-ice'); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','beset');
  await page.locator('#ice-density').fill('95'); await expect(page.locator('.doc-current-event')).toContainText('19 JAN 1915');
  await page.goto('/en/story/#impossible-crossing');
  // Bringing a local control into view can cross a real event marker. Once at
  // that reading position, changing its visual progress must not change time.
  await page.locator('#voyage-progress').scrollIntoViewIfNeeded();
  await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','south-georgia-landfall');
  await page.locator('#voyage-progress').fill('95'); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','south-georgia-landfall');
  await expect(page.locator('.voyage-date')).toContainText('does not advance historical time');
  await page.goto('/en/story/#the-descent'); await page.locator('#descent-depth').fill('3008'); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','rediscovery');
  await page.goto('/en/story/'); await expect(page.locator('.overview-intro')).toContainText('Ernest Shackleton'); await expect(page.locator('.overview-intro')).toContainText('South Pole');
  await page.getByRole('button',{name:'What happened',exact:true}).click(); await expect(page.locator('.map-evidence-note')).toContainText('remain gaps');
  await page.locator('.overview-map').scrollIntoViewIfNeeded(); await expect(page.locator('.overview-map .narrative-map')).toHaveAttribute('data-map-state','ready'); await page.waitForTimeout(1000); await page.screenshot({path:`${folder}/desktop-map-overview.png`});
  await page.getByRole('button',{name:'The plan',exact:true}).click(); await expect(page.locator('.map-evidence-note')).toContainText('Ross Sea Party was a separate group');
});
test('mobile compact timeline expands, keyboard chapter menu works, and no event overflows', async ({ page }) => {
  test.setTimeout(90000); await page.setViewportSize({width:390,height:844}); await page.emulateMedia({reducedMotion:'reduce'}); await page.goto('/en/story/');
  for (const e of events) {
    await choose(page,e.id); expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const top = await page.locator(`#${e.anchorId}`).boundingBox(), bar = await page.locator('.narrative-status-bar').boundingBox();
    expect(top!.y + (e.id==='expedition-start'?40:0)).toBeGreaterThanOrEqual(bar!.height - 2);
  }
  await choose(page,'caird'); await page.screenshot({path:`${folder}/mobile-party-6-and-22.png`});
  await page.getByRole('button',{name:'Timeline & details'}).click(); await page.screenshot({path:`${folder}/mobile-expanded-timeline.png`});
  await page.getByRole('button',{name:'Twelve chapters'}).click(); await page.locator('.doc-controls a[href="#trapped"]').focus(); await page.keyboard.press('Enter'); await expect(page.locator('.narrative-status-bar')).toHaveAttribute('data-active-event','beset');
});
