import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { getAppConfig } from './src/config/applications';

dotenv.config();
const app = getAppConfig(process.env.APP_NAME ?? 'sauceDemo');

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/examples/**',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 7_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || app.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    ...devices['Desktop Chrome']
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ],
  outputDir: 'test-results'
});