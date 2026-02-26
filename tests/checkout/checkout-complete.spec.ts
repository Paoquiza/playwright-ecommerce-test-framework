import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';
import { VALID_CHECKOUT } from '../../src/data/checkout.js';
import { SUCCESS_MESSAGES, PAGE_TITLES } from '../../src/data/messages.js';

test.describe('Checkout - Complete @smoke', () => {
  test.beforeEach(
    async ({ inventoryPage, header, cartPage, checkoutStepOnePage, checkoutStepTwoPage }) => {
      await inventoryPage.addProductToCart(PRODUCTS[0].name);
      await header.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutStepOnePage.fillAndContinue(VALID_CHECKOUT);
      await checkoutStepTwoPage.finish();
    },
  );

  test('should display order confirmation', async ({ checkoutCompletePage }) => {
    expect(await checkoutCompletePage.isOrderConfirmed()).toBeTruthy();
  });

  test('should show correct confirmation header', async ({ checkoutCompletePage }) => {
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      SUCCESS_MESSAGES.CHECKOUT.COMPLETE_HEADER,
    );
  });

  test('should show confirmation message', async ({ checkoutCompletePage }) => {
    await expect(checkoutCompletePage.completeText).toHaveText(
      SUCCESS_MESSAGES.CHECKOUT.COMPLETE_TEXT,
    );
  });

  test('should display pony express image', async ({ checkoutCompletePage }) => {
    await expect(checkoutCompletePage.ponyExpressImage).toBeVisible();
  });

  test('should navigate back to inventory from complete page', async ({
    checkoutCompletePage,
    inventoryPage,
  }) => {
    await checkoutCompletePage.goBackHome();
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });
});
