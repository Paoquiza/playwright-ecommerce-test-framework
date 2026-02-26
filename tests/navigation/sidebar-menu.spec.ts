import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PAGE_TITLES } from '../../src/data/messages.js';

test.describe('Navigation - Sidebar Menu @regression', () => {
  test('should open the sidebar menu', async ({ header, sidebar }) => {
    await header.openMenu();
    await expect(sidebar.menu).toHaveAttribute('aria-hidden', 'false');
  });

  test('should close the sidebar menu', async ({ header, sidebar }) => {
    await header.openMenu();
    await expect(sidebar.menu).toHaveAttribute('aria-hidden', 'false');
    await sidebar.closeMenu();
    await expect(sidebar.menu).toHaveAttribute('aria-hidden', 'true');
  });

  test('should navigate to All Items from sidebar', async ({
    header,
    sidebar,
    inventoryPage,
    page,
  }) => {
    await header.goToCart();
    await header.openMenu();
    await sidebar.clickAllItems();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('should logout from sidebar', async ({ header, sidebar, loginPage }) => {
    await header.openMenu();
    await sidebar.clickLogout();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should navigate to About page from sidebar', async ({ header, sidebar, page }) => {
    await header.openMenu();
    const [aboutPage] = await Promise.all([
      page.waitForEvent('popup').catch(() => null),
      sidebar.clickAbout(),
    ]);
    // About navigates in same tab
    await expect(page).toHaveURL(/saucelabs\.com/);
  });

  test('should display all menu items', async ({ header, sidebar }) => {
    await header.openMenu();
    await expect(sidebar.allItemsLink).toBeVisible();
    await expect(sidebar.aboutLink).toBeVisible();
    await expect(sidebar.logoutLink).toBeVisible();
    await expect(sidebar.resetLink).toBeVisible();
  });
});
