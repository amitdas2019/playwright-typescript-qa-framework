import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  constructor(private readonly page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }
  async expectLoaded(): Promise<void> {
    await expect(this.title).toBeVisible();
  }
  async addBackpackToCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
  }
}