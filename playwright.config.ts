/// <reference types="node" />

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [['list'], ['html']],
  use: {
    baseURL: 'https://petstore.swagger.io/v2/',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'api',
    },
  ],
});
