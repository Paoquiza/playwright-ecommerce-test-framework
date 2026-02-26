import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { addToCartButtonId, removeButtonId } from '../utils/test-helpers.js';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly inventoryItemNames: Locator;
  readonly inventoryItemPrices: Locator;
  readonly inventoryItemDescriptions: Locator;
  readonly inventoryItemImages: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.title = this.page.locator('[data-test="title"]');
    this.sortDropdown = this.getByDataTest('product-sort-container');
    this.inventoryItems = this.getByDataTest('inventory-item');
    this.inventoryItemNames = this.getByDataTest('inventory-item-name');
    this.inventoryItemPrices = this.getByDataTest('inventory-item-price');
    this.inventoryItemDescriptions = this.getByDataTest('inventory-item-desc');
    this.inventoryItemImages = this.page.locator('.inventory_item_img img');
  }

  get pageUrl(): string {
    return '/inventory.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.title).toHaveText('Products');
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.getByDataTest(addToCartButtonId(productName)).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.getByDataTest(removeButtonId(productName)).click();
  }

  async getProductNames(): Promise<string[]> {
    return this.inventoryItemNames.allTextContents();
  }

  async getProductPrices(): Promise<string[]> {
    return this.inventoryItemPrices.allTextContents();
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async clickProduct(productName: string): Promise<void> {
    await this.inventoryItemNames.filter({ hasText: productName }).click();
  }

  async isAddToCartButtonVisible(productName: string): Promise<boolean> {
    return this.getByDataTest(addToCartButtonId(productName)).isVisible();
  }

  async isRemoveButtonVisible(productName: string): Promise<boolean> {
    return this.getByDataTest(removeButtonId(productName)).isVisible();
  }
}
