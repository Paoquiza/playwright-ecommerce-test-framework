import { test, expect } from '../../src/fixtures/base.fixture.js';
import { USERS } from '../../src/data/users.js';
import { PRODUCTS } from '../../src/data/products.js';
import { VALID_CHECKOUT } from '../../src/data/checkout.js';
import { SUCCESS_MESSAGES, PAGE_TITLES } from '../../src/data/messages.js';

test.describe('Checkout - End to End @e2e @smoke', () => {
  test('should complete full purchase flow with single item', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
    checkoutCompletePage,
    header,
  }) => {
    // Step 1: Login
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);

    // Step 2: Add product to cart
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    expect(await header.getCartItemCount()).toBe(1);

    // Step 3: Go to cart
    await header.goToCart();
    const cartNames = await cartPage.getCartItemNames();
    expect(cartNames).toContain(PRODUCTS[0].name);

    // Step 4: Checkout - fill info
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillAndContinue(VALID_CHECKOUT);

    // Step 5: Checkout - overview
    const isValid = await checkoutStepTwoPage.validateTotalCalculation();
    expect(isValid).toBeTruthy();

    // Step 6: Finish
    await checkoutStepTwoPage.finish();
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      SUCCESS_MESSAGES.CHECKOUT.COMPLETE_HEADER,
    );
  });

  test('should complete full purchase flow with multiple items', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
    checkoutCompletePage,
    header,
  }) => {
    // Login
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    // Add multiple products
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[2].name);
    await inventoryPage.addProductToCart(PRODUCTS[4].name);
    expect(await header.getCartItemCount()).toBe(3);

    // Cart
    await header.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(3);

    // Checkout
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillAndContinue(VALID_CHECKOUT);

    // Verify overview
    expect(await checkoutStepTwoPage.getItemCount()).toBe(3);
    const subtotal = await checkoutStepTwoPage.getSubtotal();
    const expectedSubtotal = PRODUCTS[0].price + PRODUCTS[2].price + PRODUCTS[4].price;
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);

    // Finish
    await checkoutStepTwoPage.finish();
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      SUCCESS_MESSAGES.CHECKOUT.COMPLETE_HEADER,
    );
  });
});
