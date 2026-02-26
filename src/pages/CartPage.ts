import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { removeButtonId } from '../utils/test-helpers.js';

export class CartPage extends BasePage {
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly cartItemQuantities: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.title = this.page.locator('[data-test="title"]');
    this.cartItems = this.getByDataTest('inventory-item');
    this.cartItemNames = this.getByDataTest('inventory-item-name');
    this.cartItemPrices = this.getByDataTest('inventory-item-price');
    this.cartItemQuantities = this.getByDataTest('item-quantity');
    this.continueShoppingButton = this.getByDataTest('continue-shopping');
    this.checkoutButton = this.getByDataTest('checkout');
  }

  get pageUrl(): string {
    return '/cart.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.title).toHaveText('Your Cart');
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getCartItemNames(): Promise<string[]> {
    return this.cartItemNames.allTextContents();
  }

  async removeItem(productName: string): Promise<void> {
    await this.getByDataTest(removeButtonId(productName)).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async getItemPrice(productName: string): Promise<string> {
    const item = this.cartItems.filter({ hasText: productName });
    return (await item.locator('[data-test="inventory-item-price"]').textContent()) ?? '';
  }

  async getItemQuantity(productName: string): Promise<string> {
    const item = this.cartItems.filter({ hasText: productName });
    return (await item.locator('[data-test="item-quantity"]').textContent()) ?? '';
  }
}
