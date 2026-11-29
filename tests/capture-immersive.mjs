// Native Edge video capture. Scrolling and controls operate the actual static site.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir, rename, writeFile, readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { get } from 'node:http';
const destination = resolve('docs/recordings/phase-05'); await mkdir(destination, { recursive: true });
const server = spawn(process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python', ['-m', 'http.server', '3107', '--directory', 'out', '--bind', '127.0.0.1'], { windowsHide: true, stdio: 'ignore' });
let browser; const captures = [];
const selected = new Set(process.argv.slice(2));
async function glide(page, selector, fraction = 0, duration = 1800) {
  await page.locator(selector).first().evaluate((el, { fraction, duration }) => new Promise(done => {
    const offset = innerWidth <= 900 ? 100 : 64, from = scrollY;
    const target = el.getBoundingClientRect().top + scrollY - offset + Math.max(0, el.clientHeight - innerHeight + offset) * fraction;
    const start = performance.now();
    const tick = now => { const p = Math.min(1, (now - start) / duration); scrollTo(0, from + (target - from) * p * p * (3 - 2 * p)); if (p < 1) requestAnimationFrame(tick); else done(); }; requestAnimationFrame(tick);
  }), { fraction, duration });
}
async function capture(name, path, action, mobile = false) {
  if (selected.size && !selected.has(name)) return;
  const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const context = await browser.newContext({ viewport: size, isMobile: mobile, hasTouch: mobile, recordVideo: { dir: destination, size }, reducedMotion: 'no-preference' });
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  const video = page.video(); await page.goto(`http://127.0.0.1:3107${path}`);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await action(page); await context.close();
  await rename(await video.path(), join(destination, `${name}.webm`));
  captures.push({ name, viewport: size, pageErrors: errors, actualBrowserCapture: true });
  console.log('Recorded ' + name); if (errors.length) throw new Error(errors.join('\n'));
}
async function completeStory(page, mobile = false) {
  const hold = ms => page.waitForTimeout(mobile ? ms * .7 : ms);
  await page.locator('[data-globe-state="ready"], [data-globe-state="fallback"]').waitFor();
  await glide(page, '#journey-to-antarctica', 0, 700); await hold(1000);
  await glide(page, '#journey-to-antarctica', .45, 3500); await glide(page, '#journey-to-antarctica', 1, 3500);
  await glide(page, '#into-the-unknown .doc-photograph', 0, 1500); await hold(1200);
  await glide(page, '#trapped-in-ice', 0, 1600); await page.locator('#ice-density').fill('85'); await hold(2000);
  for (const id of ['the-long-winter', 'abandon-ship', 'survival-on-ice', 'elephant-island']) {
    await glide(page, `#${id}`, 0, 2200); await hold(1700);
    if (id === 'elephant-island') { await glide(page, '#elephant-island .doc-photograph', 0, 1000); await hold(1000); }
  }
  await glide(page, '#impossible-crossing', 0, 1800); await glide(page, '#impossible-crossing', .5, 3500); await glide(page, '#impossible-crossing', 1, 3500);
  await glide(page, '.ocean-scale', 0, 1800); await hold(1800);
  await glide(page, '#after-a-century', 0, 2000); await hold(1500);
  await glide(page, '#the-descent', 0, 1800); await glide(page, '#the-descent', .5, 3500); await glide(page, '#the-descent', 1, 3500); await hold(1500);
  await glide(page, '.doc-ending h2', 0, 1800); await hold(2300);
}
try {
  for (let i = 0; i < 50; i++) { try { await new Promise((ok, fail) => get('http://127.0.0.1:3107/en/story/', r => { r.resume(); ok(); }).on('error', fail)); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
  browser = await chromium.launch({ channel: 'msedge', headless: true });
  await capture('story-desktop', '/en/story/', page => completeStory(page));
  await capture('story-mobile', '/zh/story/', page => completeStory(page, true), true);
  await capture('a-journey', '/en/story/#journey-to-antarctica', async page => {
    await page.locator('[data-globe-state="ready"], [data-globe-state="fallback"]').waitFor();
    await glide(page, '#journey-to-antarctica', 0, 600); await page.waitForTimeout(1000); await glide(page, '#journey-to-antarctica', .5, 4200); await glide(page, '#journey-to-antarctica', 1, 4200); await page.waitForTimeout(1000);
  });
  await capture('b-ice', '/en/story/#trapped-in-ice', async page => {
    await glide(page, '#trapped-in-ice', 0, 700);
    for (const value of [20, 45, 70, 95]) { await page.locator('#ice-density').fill(String(value)); await page.waitForTimeout(1700); }
    await page.getByRole('button', { name: 'Pause motion', exact: true }).click(); await page.waitForTimeout(1700);
  });
  await capture('c-voyage', '/en/story/#impossible-crossing', async page => {
    await glide(page, '#impossible-crossing', 0, 700); await page.waitForTimeout(1000); await glide(page, '#impossible-crossing', .5, 4200); await glide(page, '#impossible-crossing', 1, 4200); await glide(page, '.ocean-scale', 0, 1600); await page.waitForTimeout(1800);
  });
  await capture('d-descent', '/en/story/#the-descent', async page => {
    await glide(page, '#the-descent', 0, 700); await page.waitForTimeout(1000); await glide(page, '#the-descent', .5, 4200); await glide(page, '#the-descent', 1, 4200); await page.waitForTimeout(1800); await glide(page, '.doc-ending h2', 0, 1500); await page.waitForTimeout(1700);
  });
  await capture('explore', '/en/explore/', async page => {
    await page.locator('.narrative-map canvas').first().waitFor(); await page.waitForTimeout(1200);
    await page.getByRole('button', { name: 'Elephant Island', exact: true }).click(); await page.waitForTimeout(1500);
    await page.getByRole('button', { name: 'Play events', exact: true }).click(); await page.waitForTimeout(5000);
    await page.getByRole('button', { name: 'Pause', exact: true }).click(); await page.locator('#event-time').fill('8'); await page.waitForTimeout(1700);
    await page.getByRole('link', { name: 'Enter this chapter' }).click(); await page.locator('#after-a-century-title').waitFor(); await page.waitForTimeout(1700);
  });
  const previous = selected.size ? JSON.parse(await readFile(join(destination, 'captures.json'), 'utf8')).captures : [];
  const all = new Map([...previous, ...captures].map(c => [c.name, c]));
  await writeFile(join(destination, 'captures.json'), JSON.stringify({ capturedAt: '2026-11-29', audio: false, captures: [...all.values()] }, null, 2) + '\n');
} finally { await browser?.close(); server.kill(); }
