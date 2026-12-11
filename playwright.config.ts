import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  timeout: 30000,
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:8769', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
  webServer: {
    // Keep preview in the foreground when the test runner is launched by an agent.
    command: 'npm run preview -- --host 127.0.0.1 --port 8769 --ignore-lock',
    url: 'http://127.0.0.1:8769',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
