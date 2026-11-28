import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir, rename } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { get } from 'node:http';
const destination = resolve('docs/recordings/phase-02-7');
await mkdir(destination, { recursive: true });
const python = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python';
const server = spawn(python, ['-m', 'http.server', '3102', '--directory', 'out', '--bind', '127.0.0.1'], { windowsHide: true, stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 50; i++) { try { await new Promise((resolve, reject) => { get('http://127.0.0.1:3102/en/', response => { response.resume(); resolve(true); }).on('error', reject); }); break; } catch { await new Promise(resolve => setTimeout(resolve, 100)); } }
  browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: destination, size: { width: 1280, height: 720 } } });
  const page = await context.newPage();
  const video = page.video();
  await page.goto('http://127.0.0.1:3102/en/');
  await page.locator('.polar-map canvas').waitFor();
  await page.evaluate(() => new Promise(resolve => {
    document.documentElement.style.scrollBehavior = 'auto';
    const start = performance.now();
    function frame(now) { const elapsed = now - start; const progress = Math.max(0, Math.min(1, (elapsed - 3000) / 27000)); window.scrollTo(0, progress * (document.documentElement.scrollHeight - innerHeight)); if (elapsed < 30000) requestAnimationFrame(frame); else resolve(true); }
    requestAnimationFrame(frame);
  }));
  await context.close();
  await rename(await video.path(), join(destination, 'opening-scroll.webm'));
  console.log('Recorded actual 30-second browser scroll to docs/recordings/phase-02-7/opening-scroll.webm');
} finally { await browser?.close(); server.kill(); }
