import { test, expect } from '../../src/fixtures/base.fixture.js';
import { INVALID_USERS, USERS } from '../../src/data/users.js';
import { ERROR_MESSAGES } from '../../src/data/messages.js';

test.describe('Login - Negative Tests @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.WRONG_PASSWORD.username, INVALID_USERS.WRONG_PASSWORD.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.CREDENTIALS_MISMATCH);
  });

  test('should show error with invalid username', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.WRONG_USERNAME.username, INVALID_USERS.WRONG_USERNAME.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.CREDENTIALS_MISMATCH);
  });

  test('should show error when username is empty', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.EMPTY_USERNAME.username, INVALID_USERS.EMPTY_USERNAME.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.USERNAME_REQUIRED);
  });

  test('should show error when password is empty', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.EMPTY_PASSWORD.username, INVALID_USERS.EMPTY_PASSWORD.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.PASSWORD_REQUIRED);
  });

  test('should show error when both fields are empty', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.EMPTY_CREDENTIALS.username, INVALID_USERS.EMPTY_CREDENTIALS.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.USERNAME_REQUIRED);
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(USERS.LOCKED_OUT.username, USERS.LOCKED_OUT.password);
    await expect(loginPage.errorMessage).toHaveText(ERROR_MESSAGES.LOGIN.LOCKED_OUT);
  });

  test('should dismiss error message when X button is clicked', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.WRONG_PASSWORD.username, INVALID_USERS.WRONG_PASSWORD.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).not.toBeVisible();
  });

  test('should not navigate away on failed login', async ({ loginPage, page }) => {
    await loginPage.login(INVALID_USERS.WRONG_PASSWORD.username, INVALID_USERS.WRONG_PASSWORD.password);
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });
});
