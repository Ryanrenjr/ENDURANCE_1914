// Reproducible local measurements, not an internet/Core Web Vitals certification.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
const server = spawn(process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python', ['-m', 'http.server', '3108', '--directory', 'out', '--bind', '127.0.0.1'], { windowsHide: true, stdio: 'ignore' });
let browser;
try {
  await new Promise(r => setTimeout(r, 500)); browser = await chromium.launch({ channel: 'msedge', headless: true });
  const results = [];
  for (const constrained of [false, true]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript(() => {
      globalThis.__documentaryMetrics = { lcp: null, cls: 0 };
      new PerformanceObserver(list => { for (const e of list.getEntries()) globalThis.__documentaryMetrics.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) globalThis.__documentaryMetrics.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    const page = await context.newPage(); const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    if (constrained) { await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 187500, uploadThroughput: 93750 }); }
    await page.goto('http://127.0.0.1:3108/en/story/', { waitUntil: 'domcontentloaded' });
    const readableAt = await page.locator('h1').evaluate(() => performance.now());
    await page.screenshot({ path: `docs/screenshots/phase-06/${constrained ? 'constrained' : 'local'}-first-frame.png` });
    const firstScreen = await page.evaluate(() => ({ ...globalThis.__documentaryMetrics, globeState: document.querySelector('[data-globe-state]').dataset.globeState, transferBytes: performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.transferSize,0) }));
    // The overview now precedes the globe. Measure activation when a reader enters it,
    // rather than waiting for an intentionally deferred offscreen renderer.
    await page.locator('#journey-to-antarctica').evaluate(el => scrollTo({top:el.getBoundingClientRect().top+scrollY-parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height')||'0'),behavior:'instant'}));
    const journeyEnteredAtMs=await page.evaluate(()=>performance.now());
    await page.locator('[data-globe-state="ready"], [data-globe-state="fallback"]').waitFor({ timeout: 60000 });
    const readyAt = await page.evaluate(() => performance.now());
    const frames = await page.evaluate(() => new Promise(done => {
      const intervals = []; let last = performance.now(), start = last;
      function tick(now) { intervals.push(now - last); last = now; if (now - start < 2000) requestAnimationFrame(tick); else { intervals.sort((a, b) => a - b); done({ sampledFrames: intervals.length, medianMs: intervals[Math.floor(intervals.length / 2)], p95Ms: intervals[Math.floor(intervals.length * .95)] }); } } requestAnimationFrame(tick);
    }));
    const metrics = await page.evaluate(() => ({ ...globalThis.__documentaryMetrics, paint: performance.getEntriesByType('paint').map(e => ({ name: e.name, startTime: e.startTime })), transferBytes: performance.getEntriesByType('resource').reduce((total, e) => total + e.transferSize, 0), resources: performance.getEntriesByType('resource').map(e => ({ url: new URL(e.name).pathname, bytes: e.transferSize })) }));
    results.push({ profile: constrained ? '4x CPU / 1.5Mbps / 150ms RTT, uncompressed local server' : 'local unthrottled / cold cache', readableAtMs: readableAt, firstScreen, journeyEnteredAtMs, globeActivationMs:readyAt-journeyEnteredAtMs, globeReadyOrFallbackAtMs: readyAt, globeState: await page.locator('[data-globe-state]').getAttribute('data-globe-state'), frameTiming: frames, ...metrics });
    await page.locator('#trapped-in-ice').evaluate(el => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, el.getBoundingClientRect().top + scrollY); });
    await page.waitForTimeout(300);
    if (await page.locator('.globe-host canvas').count()) throw new Error('Globe GPU canvas was not released outside its scene');
    await context.close();
  }
  const chunks = [];
  for (const file of await readdir('out/_next/static/chunks')) {
    if (!file.endsWith('.js')) continue; const buffer = await readFile(`out/_next/static/chunks/${file}`);
    if (buffer.includes(Buffer.from('WebGLRenderer'))) chunks.push({ file, rawBytes: buffer.length, gzipBytes: gzipSync(buffer).length });
  }
  const homeContext = await browser.newContext(); const home = await homeContext.newPage();
  await home.goto('http://127.0.0.1:3108/en/'); await home.waitForTimeout(500);
  const homeResources = await home.evaluate(() => performance.getEntriesByType('resource').map(e => new URL(e.name).pathname));
  const homeGlobeRequests = homeResources.filter(path => chunks.some(c => path.endsWith(c.file)));
  await homeContext.close(); if (homeGlobeRequests.length) throw new Error('Globe renderer was requested on the frozen homepage');
  await mkdir('docs/performance/phase-06', { recursive: true });
  await writeFile('docs/performance/phase-06/measurements.json', JSON.stringify({ measuredAt: '2026-11-29', browser: 'Edge headless', physicalDeviceAudit: false, homepageGlobeRequests: homeGlobeRequests.length, globeChunks: chunks, results }, null, 2) + '\n');
  const rounded = value => typeof value === 'number' ? Math.round(value * 100) / 100 : value;
  const rows = results.map(r => `| ${r.profile} | ${rounded(r.readableAtMs)} | ${rounded(r.paint.find(p => p.name === 'first-contentful-paint')?.startTime)} | ${rounded(r.lcp)} | ${rounded(r.globeReadyOrFallbackAtMs)} | ${r.transferBytes} | ${rounded(r.frameTiming.p95Ms)} | ${r.cls} |`).join('\n');
  await writeFile('docs/PHASE_06_PERFORMANCE.md', `# Phase 06 Performance\n\nMeasured 2026-11-29 with headless Edge, 1440 x 900, cold browser contexts and the local uncompressed production export. Reproduce: build, then run node tests/measure-immersive.mjs. Raw results: docs/performance/phase-06/measurements.json.\n\n| Profile | Title readable (ms) | FCP (ms) | Text LCP (ms) | Globe ready/fallback (ms) | Resource transfer bytes | rAF p95 (ms) | CLS |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${rows}\n\nThe LCP entry represents eligible text/image content, not completion of a WebGL texture. Globe readiness is measured separately. The title is readable and scrolling is available before the globe finishes. Transfers include resources fetched by sampling time, not every photograph in the complete story. These are local runs, not internet Core Web Vitals, physical-device FPS, GPU-memory or Lighthouse certification. rAF timing samples browser frame cadence for two seconds, not per-scene GPU frame cost.\n\nGlobe chunk raw/gzip bytes: ${chunks.map(c => `${c.file}: ${c.rawBytes}/${c.gzipBytes}`).join('; ')}. Gzip is an estimate from actual compiled bytes; the measurement server does not enable compression. NASA texture: 152,768 bytes, 2048 x 1024. Homepage requests for the deferred globe chunk: ${homeGlobeRequests.length}.\n\nControls: dynamic import near the opening only; no accounts, external tiles, video, audio or 3D Tiles; small local modern-relief rasters. Render pixel ratio capped at 1.5. The renderer stops continuous drawing during reduced motion, background visibility and stationary close-ups. Leaving the globe scene removes its canvas and disposes geometry, material, texture, renderer and context; the script asserts that the canvas is absent. Low capability/data-saving mode skips the texture and uses 2D; WebGL/texture failures are browser-tested. Images retain responsive WebP and lazy loading.\n\nLimitations: a weak uncompressed connection can delay the globe substantially after readable text; scrolling remains available and a manual 2D view is present. A real deployment should enable compression, then repeat real iOS/Android, thermal, memory, screen-reader and network checks. No deployment was performed.\n`, 'utf8');
  console.log(JSON.stringify(results.map(r => ({ profile: r.profile, readableAtMs: r.readableAtMs, globeReadyOrFallbackAtMs: r.globeReadyOrFallbackAtMs, frameTiming: r.frameTiming, lcp: r.lcp, cls: r.cls })), null, 2));
} finally { await browser?.close(); server.kill(); }
