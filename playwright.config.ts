import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3210'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, browserName: 'chromium', headless: true },
  webServer: {
    command: 'pnpm exec next build && pnpm exec next start --hostname 127.0.0.1 --port 3210',
    url: baseURL,
    timeout: 120_000
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } }
  ]
})
