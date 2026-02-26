import { test, expect } from '../../src/fixtures/base.fixture.js';
import { USERS } from '../../src/data/users.js';
import { PAGE_TITLES, ERROR_MESSAGES } from '../../src/data/messages.js';

test.describe('Login - User Types @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('should login with standard_user', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });

  test('should reject locked_out_user', async ({ loginPage }) => {
    await loginPage.login(USERS.LOCKED_OUT.username, USERS.LOCKED_OUT.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.LOCKED_OUT);
  });

  test('should login with problem_user', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.PROBLEM.username, USERS.PROBLEM.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });

  test('should login with performance_glitch_user', async ({ loginPage, inventoryPage }) => {
    test.slow();
    await loginPage.login(USERS.PERFORMANCE_GLITCH.username, USERS.PERFORMANCE_GLITCH.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });

  test('should login with error_user', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.ERROR.username, USERS.ERROR.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });
});
