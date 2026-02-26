import { test, expect } from '../../src/fixtures/base.fixture.js';
import { USERS } from '../../src/data/users.js';

test.describe('Navigation - Routing & Security @regression', () => {
  test('should redirect to login when accessing inventory without auth', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      "You can only access '/inventory.html' when you are logged in",
    );
  });

  test('should redirect to login when accessing cart without auth', async ({ page }) => {
    await page.goto('/cart.html');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      "You can only access '/cart.html' when you are logged in",
    );
  });

  test('should redirect to login when accessing checkout without auth', async ({ page }) => {
    await page.goto('/checkout-step-one.html');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      "You can only access '/checkout-step-one.html' when you are logged in",
    );
  });

  test('should not be able to go back to inventory after logout', async ({
    loginPage,
    inventoryPage,
    header,
    sidebar,
    page,
  }) => {
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await header.openMenu();
    await sidebar.clickLogout();
    await expect(loginPage.loginButton).toBeVisible();

    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
