import { test, expect } from '../../src/fixtures/base.fixture.js';
import { USERS } from '../../src/data/users.js';
import { PAGE_TITLES } from '../../src/data/messages.js';

test.describe('Login - Positive Tests @smoke', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('should login successfully with standard_user', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });

  test('should display the login page correctly', async ({ loginPage }) => {
    await expect(loginPage.logo).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should redirect to inventory after successful login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('should have correct page title', async ({ loginPage }) => {
    await expect(loginPage.page).toHaveTitle(PAGE_TITLES.LOGIN);
  });
});
