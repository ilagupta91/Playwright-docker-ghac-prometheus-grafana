import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  workers: process.env.CI ? 6 : 3,

  retries: 2,

  reporter: [
    ['list'],
    ['./reporters/customReporter.ts']
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});
