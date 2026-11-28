import { defineConfig } from '@playwright/test';
const staticPreview = process.env.FOUNDATION_STATIC === '1';
const python = process.platform === 'win32' ? '.venv\\Scripts\\python.exe' : '.venv/bin/python';
export default defineConfig({
  testDir: './tests/browser',
  use: { baseURL: 'http://127.0.0.1:3000', channel: 'msedge', headless: true },
  webServer: { command: staticPreview ? `"${python}" -m http.server 3000 --directory out --bind 127.0.0.1` : 'npm run dev -- --hostname 127.0.0.1', url: 'http://127.0.0.1:3000', reuseExistingServer: false, timeout: 60000 },
});
