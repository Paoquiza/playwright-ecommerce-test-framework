import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';
import { VALID_CHECKOUT } from '../../src/data/checkout.js';
import { formatPrice } from '../../src/utils/test-helpers.js';

test.describe('Checkout - Overview @regression', () => {
  test.beforeEach(async ({ inventoryPage, header, cartPage, checkoutStepOnePage }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    await header.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillAndContinue(VALID_CHECKOUT);
  });

  test('should display correct items in overview', async ({ checkoutStepTwoPage }) => {
    const itemNames = await checkoutStepTwoPage.getItemNames();
    expect(itemNames).toContain(PRODUCTS[0].name);
    expect(itemNames).toContain(PRODUCTS[1].name);
  });

  test('should display correct item count', async ({ checkoutStepTwoPage }) => {
    expect(await checkoutStepTwoPage.getItemCount()).toBe(2);
  });

  test('should display correct subtotal', async ({ checkoutStepTwoPage }) => {
    const subtotal = await checkoutStepTwoPage.getSubtotal();
    const expectedSubtotal = PRODUCTS[0].price + PRODUCTS[1].price;
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
  });

  test('should calculate total correctly (subtotal + tax)', async ({ checkoutStepTwoPage }) => {
    const isValid = await checkoutStepTwoPage.validateTotalCalculation();
    expect(isValid).toBeTruthy();
  });

  test('should display payment information', async ({ checkoutStepTwoPage }) => {
    await expect(checkoutStepTwoPage.paymentInfoLabel).toBeVisible();
  });

  test('should display shipping information', async ({ checkoutStepTwoPage }) => {
    await expect(checkoutStepTwoPage.shippingInfoLabel).toBeVisible();
  });

  test('should cancel and return to inventory', async ({ checkoutStepTwoPage, page }) => {
    await checkoutStepTwoPage.cancel();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
