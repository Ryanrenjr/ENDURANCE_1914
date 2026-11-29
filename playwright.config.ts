import { defineConfig } from '@playwright/test';
const staticPreview = process.env.FOUNDATION_STATIC === '1';
const port = staticPreview ? 3100 : 3000;
const python = process.platform === 'win32' ? '.venv\\Scripts\\python.exe' : '.venv/bin/python';
export default defineConfig({
  workers: 1,
  expect: { timeout: 15000 },
  testDir: './tests/browser',
  use: { baseURL: `http://127.0.0.1:${port}`, channel: 'msedge', headless: true },
  webServer: { command: staticPreview ? `"${python}" scripts/serve-static.py --port ${port}` : 'npm run dev -- --hostname 127.0.0.1', url: `http://127.0.0.1:${port}`, reuseExistingServer: false, timeout: 60000 },
});
