import { type Page, type Locator, expect } from '@playwright/test';

export class SidebarMenuComponent {
  readonly page: Page;
  readonly menu: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetLink: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menu = page.locator('.bm-menu-wrap');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetLink = page.locator('#reset_sidebar_link');
    this.closeButton = page.locator('#react-burger-cross-btn');
  }

  async isMenuOpen(): Promise<boolean> {
    const ariaHidden = await this.menu.getAttribute('aria-hidden');
    return ariaHidden === 'false';
  }

  async clickAllItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  async clickResetAppState(): Promise<void> {
    await this.resetLink.click();
  }

  async closeMenu(): Promise<void> {
    await this.closeButton.click();
  }
}
