import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;
  readonly logo: Locator;

  constructor(page: import('@playwright/test').Page) {
    super(page);
    this.usernameInput = this.getByDataTest('username');
    this.passwordInput = this.getByDataTest('password');
    this.loginButton = this.getByDataTest('login-button');
    this.errorMessage = this.getByDataTest('error');
    this.errorButton = this.page.locator('.error-button');
    this.logo = this.page.locator('.login_logo');
  }

  get pageUrl(): string {
    return '/';
  }

  async waitForPageLoad(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async dismissError(): Promise<void> {
    await this.errorButton.click();
  }
}
