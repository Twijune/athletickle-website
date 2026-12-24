import { defineConfig, devices } from '@playwright/test'

// Browser smoke tests against the built site (run `bun run check` first).
export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'bun e2e/serve-dist.ts',
    url: 'http://localhost:4173/',
    reuseExistingServer: !process.env.CI,
  },
})
