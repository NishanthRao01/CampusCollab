import { defineConfig, devices } from '@playwright/test';

const shouldStartServers = process.env.RUN_E2E === 'true';
const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173';
const clientPort = Number(process.env.PLAYWRIGHT_PORT || 5173);
const apiPort = Number(process.env.API_PORT || 4000);

export default defineConfig({
  testDir: './e2e',
  timeout: 120000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: shouldStartServers
    ? [
        {
          command: 'npm run start --workspace server',
          port: apiPort,
          reuseExistingServer: true,
          timeout: 120000,
          env: { ...process.env, NODE_ENV: 'test' },
        },
        {
          command: 'npm run dev:client',
          port: clientPort,
          reuseExistingServer: true,
          timeout: 120000,
        },
      ]
    : undefined,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});


