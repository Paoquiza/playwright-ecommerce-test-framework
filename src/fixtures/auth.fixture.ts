import { test as baseTest, expect } from './base.fixture.js';
import { USERS } from '../data/users.js';

export const test = baseTest.extend({
  page: async ({ page }, use) => {
    // Pre-authenticate with standard_user before each test
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(USERS.STANDARD.username);
    await page.locator('[data-test="password"]').fill(USERS.STANDARD.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await use(page);
  },
});

export { expect };
