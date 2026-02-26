import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';
import { VALID_CHECKOUT, MISSING_CHECKOUT, CHECKOUT_DATA } from '../../src/data/checkout.js';
import { ERROR_MESSAGES } from '../../src/data/messages.js';

test.describe('Checkout - Information Form @regression', () => {
  test.beforeEach(async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await header.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('should proceed with valid checkout info', async ({
    checkoutStepOnePage,
    checkoutStepTwoPage,
  }) => {
    await checkoutStepOnePage.fillAndContinue(VALID_CHECKOUT);
    await expect(checkoutStepTwoPage.title).toHaveText('Checkout: Overview');
  });

  test('should show error when first name is missing', async ({ checkoutStepOnePage }) => {
    await checkoutStepOnePage.fillAndContinue(MISSING_CHECKOUT.NO_FIRST_NAME);
    await expect(checkoutStepOnePage.errorMessage).toHaveText(
      ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED,
    );
  });

  test('should show error when last name is missing', async ({ checkoutStepOnePage }) => {
    await checkoutStepOnePage.fillAndContinue(MISSING_CHECKOUT.NO_LAST_NAME);
    await expect(checkoutStepOnePage.errorMessage).toHaveText(
      ERROR_MESSAGES.CHECKOUT.LAST_NAME_REQUIRED,
    );
  });

  test('should show error when postal code is missing', async ({ checkoutStepOnePage }) => {
    await checkoutStepOnePage.fillAndContinue(MISSING_CHECKOUT.NO_POSTAL_CODE);
    await expect(checkoutStepOnePage.errorMessage).toHaveText(
      ERROR_MESSAGES.CHECKOUT.POSTAL_CODE_REQUIRED,
    );
  });

  test('should show error when all fields are empty', async ({ checkoutStepOnePage }) => {
    await checkoutStepOnePage.submitForm();
    await expect(checkoutStepOnePage.errorMessage).toHaveText(
      ERROR_MESSAGES.CHECKOUT.FIRST_NAME_REQUIRED,
    );
  });

  test('should accept special characters in form fields', async ({
    checkoutStepOnePage,
    checkoutStepTwoPage,
  }) => {
    await checkoutStepOnePage.fillAndContinue(CHECKOUT_DATA.SPECIAL_CHARACTERS);
    await expect(checkoutStepTwoPage.title).toHaveText('Checkout: Overview');
  });

  test('should cancel and return to cart', async ({ checkoutStepOnePage, page }) => {
    await checkoutStepOnePage.cancel();
    await expect(page).toHaveURL(/cart\.html/);
  });
});
