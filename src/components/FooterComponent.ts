import { type Page, type Locator } from '@playwright/test';

export class FooterComponent {
  readonly page: Page;
  readonly footer: Locator;
  readonly twitterLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedInLink: Locator;
  readonly footerText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.footer = page.locator('.footer');
    this.twitterLink = page.locator('[data-test="social-twitter"]');
    this.facebookLink = page.locator('[data-test="social-facebook"]');
    this.linkedInLink = page.locator('[data-test="social-linkedin"]');
    this.footerText = page.locator('.footer_copy');
  }

  async clickTwitter(): Promise<void> {
    await this.twitterLink.click();
  }

  async clickFacebook(): Promise<void> {
    await this.facebookLink.click();
  }

  async clickLinkedIn(): Promise<void> {
    await this.linkedInLink.click();
  }

  async getFooterText(): Promise<string> {
    return (await this.footerText.textContent()) ?? '';
  }

  async isFooterVisible(): Promise<boolean> {
    return this.footer.isVisible();
  }
}
