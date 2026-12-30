import { defineConfig } from '@playwright/test';

// Every project uses a fresh browser context. Wrangler serves the existing dist artifact the
// way the host does, with its redirects and nearest not-found page.
export default defineConfig({
  testDir: './tests/e2e',
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  fullyParallel: false,
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'narrow',
      use: { browserName: 'chromium', viewport: { width: 320, height: 640 } },
    },
    {
      name: 'mobile',
      use: { browserName: 'chromium', viewport: { width: 360, height: 800 } },
    },
    {
      name: 'landscape',
      use: { browserName: 'chromium', viewport: { width: 800, height: 360 } },
    },
    {
      name: 'desktop',
      use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: 'npx wrangler dev --ip 127.0.0.1 --port 4321',
    env: { WRANGLER_SEND_METRICS: 'false' },
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
