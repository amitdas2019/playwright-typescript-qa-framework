import { test, expect } from '../../src/fixtures/test';

test.describe('Sauce Demo - UI regression', () => {
  test('valid user can log in and see inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login();
    await inventoryPage.expectLoaded();
  });

  test('invalid password displays an actionable error', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'wrong-password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
  });

  test('user can add a product to the cart', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.open();
    await loginPage.login();
    await inventoryPage.expectLoaded();
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(page.locator('.inventory_item').first()).toContainText('Sauce Labs Backpack');
  });
});