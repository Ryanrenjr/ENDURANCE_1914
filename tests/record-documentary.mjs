// Actual browser capture, not a rendered animation or composited storyboard.
// Run after npm run build. Uses the project's Playwright FFmpeg installation.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { get } from 'node:http';
const destination = resolve('docs/recordings/phase-04');
const chapters = JSON.parse(await readFile('public/data/narrative/chapters.json', 'utf8'));
await mkdir(destination, { recursive: true });
const python = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python';
const server = spawn(python, ['-m', 'http.server', '3104', '--directory', 'out', '--bind', '127.0.0.1'], { windowsHide: true, stdio: 'ignore' });
let browser;
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try { await new Promise((ok, fail) => get('http://127.0.0.1:3104/en/story/', r => { r.resume(); if (r.statusCode === 200) ok(); else fail(new Error('HTTP ' + r.statusCode)); }).on('error', fail)); ready = true; break; }
    catch { await new Promise(ok => setTimeout(ok, 100)); }
  }
  if (!ready) throw new Error('Static capture server did not start');
  browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: destination, size: { width: 1440, height: 900 } } });
  const page = await context.newPage();
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  const video = page.video();
  await page.goto('http://127.0.0.1:3104/en/story/');
  await page.locator('.documentary-canvas canvas').waitFor({ state: 'attached' });
  // Decode upcoming photographs without scrolling or changing the actual page.
  await page.evaluate(async () => { await Promise.all(Array.from(document.images).map(img => { img.loading = 'eager'; return img.decode().catch(() => {}); })); });
  await page.evaluate(async ids => {
    document.documentElement.style.scrollBehavior = 'auto';
    const move = (target, duration) => new Promise(done => {
      const from = scrollY, start = performance.now();
      const tick = now => { const p = Math.min(1, (now - start) / duration); const eased = p * p * (3 - 2 * p); scrollTo(0, from + (target - from) * eased); if (p < 1) requestAnimationFrame(tick); else done(); };
      requestAnimationFrame(tick);
    });
    await new Promise(done => setTimeout(done, 2000));
    for (const id of ids) {
      const section = document.getElementById(id);
      await move(section.offsetTop + 64, 3200);
      await new Promise(done => setTimeout(done, 1000));
    }
    await move(document.querySelector('.doc-ending h2').getBoundingClientRect().top + scrollY - innerHeight * .24, 2600);
    await new Promise(done => setTimeout(done, 2200));
  }, chapters.slice(1).map(c => c.id));
  await context.close();
  await rename(await video.path(), join(destination, 'documentary-scroll.webm'));
  await writeFile(join(destination, 'capture.json'), JSON.stringify({ viewport: [1440, 900], page: '/en/story/', actualBrowserCapture: true, scriptedScrollOnly: true, pageErrors: errors, chapters: chapters.length }, null, 2) + '\n');
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Saved actual eight-chapter browser recording to ' + destination);
} finally { await browser?.close(); server.kill(); }
