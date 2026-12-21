import { defineConfig } from '@playwright/test'

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:4173/self-website-preview/'
export default defineConfig({
  testDir: 'tests', testMatch: '**/*.spec.ts', workers: 1,
  use: { baseURL, channel: process.platform === 'win32' ? 'msedge' : undefined,
    viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' },
  webServer: process.env.TEST_URL ? undefined : {
    command: 'pnpm preview --port 4173 --strictPort', url: baseURL,
  },
})
