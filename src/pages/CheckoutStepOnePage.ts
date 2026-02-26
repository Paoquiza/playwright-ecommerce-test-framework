import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import type { CheckoutInfo } from '../data/checkout.js';

export class CheckoutStepOnePage extends BasePage {
  readonly title: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.title = this.page.locator('[data-test="title"]');
    this.firstNameInput = this.getByDataTest('firstName');
    this.lastNameInput = this.getByDataTest('lastName');
    this.postalCodeInput = this.getByDataTest('postalCode');
    this.continueButton = this.getByDataTest('continue');
    this.cancelButton = this.getByDataTest('cancel');
    this.errorMessage = this.getByDataTest('error');
  }

  get pageUrl(): string {
    return '/checkout-step-one.html';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  async submitForm(): Promise<void> {
    await this.continueButton.click();
  }

  async fillAndContinue(info: CheckoutInfo): Promise<void> {
    await this.fillCheckoutInfo(info);
    await this.submitForm();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
