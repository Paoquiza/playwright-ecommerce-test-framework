import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';
import { formatPrice } from '../../src/utils/test-helpers.js';

test.describe('Cart - Persistence @regression', () => {
  test('should persist cart items when navigating to cart page', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    await header.goToCart();

    const cartNames = await cartPage.getCartItemNames();
    expect(cartNames).toContain(PRODUCTS[0].name);
    expect(cartNames).toContain(PRODUCTS[1].name);
  });

  test('should show correct prices in cart', async ({ inventoryPage, cartPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await header.goToCart();

    const price = await cartPage.getItemPrice(PRODUCTS[0].name);
    expect(price).toBe(formatPrice(PRODUCTS[0].price));
  });

  test('should show quantity of 1 for each added item', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await header.goToCart();

    const quantity = await cartPage.getItemQuantity(PRODUCTS[0].name);
    expect(quantity).toBe('1');
  });

  test('should persist cart items after continuing shopping', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await header.goToCart();
    await cartPage.continueShopping();

    expect(await header.getCartItemCount()).toBe(1);
    expect(await inventoryPage.isRemoveButtonVisible(PRODUCTS[0].name)).toBeTruthy();
  });

  test('should persist cart across page navigation', async ({
    inventoryPage,
    cartPage,
    header,
    page,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.clickProduct(PRODUCTS[1].name);
    await page.goBack();
    expect(await header.getCartItemCount()).toBe(1);
  });
});
