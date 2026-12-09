// Training example: demonstrates the anti-pattern. Do not merge as production code.
import { test, expect } from '@playwright/test';

test('ANTI-PATTERN: fixed sleep and positional selector', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.waitForTimeout(3000); // arbitrary wait creates slow, timing-sensitive tests
  await page.locator('input').nth(0).fill('standard_user'); // brittle positional selector
  await page.locator('input').nth(1).fill('secret_sauce');
  await page.locator('#login-button').click();
  await expect(page.locator('.title')).toHaveText('Products');
});