import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class CheckoutCompletePage extends BasePage {
  readonly title: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly ponyExpressImage: Locator;
  readonly backHomeButton: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.title = this.page.locator('[data-test="title"]');
    this.completeHeader = this.getByDataTest('complete-header');
    this.completeText = this.getByDataTest('complete-text');
    this.ponyExpressImage = this.getByDataTest('pony-express');
    this.backHomeButton = this.getByDataTest('back-to-products');
  }

  get pageUrl(): string {
    return '/checkout-complete.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.title).toHaveText('Checkout: Complete!');
  }

  async isOrderConfirmed(): Promise<boolean> {
    return this.completeHeader.isVisible();
  }

  async getConfirmationHeader(): Promise<string> {
    return (await this.completeHeader.textContent()) ?? '';
  }

  async getConfirmationText(): Promise<string> {
    return (await this.completeText.textContent()) ?? '';
  }

  async goBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
