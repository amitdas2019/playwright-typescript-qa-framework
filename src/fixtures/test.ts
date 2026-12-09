import { test as base, expect } from '@playwright/test';
import { getAppConfig } from '../config/applications';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

type Fixtures = {
  appConfig: ReturnType<typeof getAppConfig>;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  appConfig: async ({}, use) => {
    await use(getAppConfig(process.env.APP_NAME ?? 'sauceDemo'));
  },
  loginPage: async ({ page, appConfig }, use) => {
    await use(new LoginPage(page, appConfig));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  }
});

export { expect };