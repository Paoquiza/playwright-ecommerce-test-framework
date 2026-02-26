import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ProductDetailPage extends BasePage {
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly productImage: Locator;
  readonly backButton: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.productName = this.getByDataTest('inventory-item-name');
    this.productDescription = this.getByDataTest('inventory-item-desc');
    this.productPrice = this.getByDataTest('inventory-item-price');
    this.productImage = this.page.locator('.inventory_details_img');
    this.backButton = this.getByDataTest('back-to-products');
    this.addToCartButton = this.getByDataTest('add-to-cart');
    this.removeButton = this.getByDataTest('remove');
  }

  get pageUrl(): string {
    return '/inventory-item.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.productName).toBeVisible();
  }

  async getProductInfo(): Promise<{ name: string; description: string; price: string }> {
    const [name, description, price] = await Promise.all([
      this.productName.textContent(),
      this.productDescription.textContent(),
      this.productPrice.textContent(),
    ]);
    return {
      name: name ?? '',
      description: description ?? '',
      price: price ?? '',
    };
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async goBackToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
