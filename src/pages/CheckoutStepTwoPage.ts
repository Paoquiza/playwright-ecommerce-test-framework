import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { parsePrice } from '../utils/test-helpers.js';

export class CheckoutStepTwoPage extends BasePage {
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly paymentInfoLabel: Locator;
  readonly shippingInfoLabel: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.title = this.page.locator('[data-test="title"]');
    this.cartItems = this.getByDataTest('inventory-item');
    this.cartItemNames = this.getByDataTest('inventory-item-name');
    this.subtotalLabel = this.getByDataTest('subtotal-label');
    this.taxLabel = this.getByDataTest('tax-label');
    this.totalLabel = this.getByDataTest('total-label');
    this.finishButton = this.getByDataTest('finish');
    this.cancelButton = this.getByDataTest('cancel');
    this.paymentInfoLabel = this.getByDataTest('payment-info-label');
    this.shippingInfoLabel = this.getByDataTest('shipping-info-label');
  }

  get pageUrl(): string {
    return '/checkout-step-two.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async getSubtotal(): Promise<number> {
    const text = (await this.subtotalLabel.textContent()) ?? '';
    return parsePrice(text.replace('Item total: ', ''));
  }

  async getTax(): Promise<number> {
    const text = (await this.taxLabel.textContent()) ?? '';
    return parsePrice(text.replace('Tax: ', ''));
  }

  async getTotal(): Promise<number> {
    const text = (await this.totalLabel.textContent()) ?? '';
    return parsePrice(text.replace('Total: ', ''));
  }

  async validateTotalCalculation(): Promise<boolean> {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();
    return Math.abs(subtotal + tax - total) < 0.01;
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getItemNames(): Promise<string[]> {
    return this.cartItemNames.allTextContents();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
