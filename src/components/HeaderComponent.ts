import { type Page, type Locator, expect } from '@playwright/test';

export class HeaderComponent {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly appLogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.appLogo = page.locator('.app_logo');
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async getCartItemCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) {
      return 0;
    }
    const text = await this.cartBadge.textContent();
    return parseInt(text ?? '0', 10);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return this.cartBadge.isVisible();
  }
}
