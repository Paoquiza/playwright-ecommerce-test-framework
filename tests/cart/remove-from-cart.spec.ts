import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';

test.describe('Cart - Remove from Cart @regression', () => {
  test('should remove a product from inventory page', async ({ inventoryPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    expect(await header.getCartItemCount()).toBe(1);
    await inventoryPage.removeProductFromCart(PRODUCTS[0].name);
    expect(await header.isCartBadgeVisible()).toBeFalsy();
  });

  test('should remove a product from cart page', async ({ inventoryPage, cartPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await header.goToCart();
    await cartPage.removeItem(PRODUCTS[0].name);
    expect(await cartPage.getCartItemCount()).toBe(0);
  });

  test('should change button back to Add to Cart after removing', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.removeProductFromCart(PRODUCTS[0].name);
    expect(await inventoryPage.isAddToCartButtonVisible(PRODUCTS[0].name)).toBeTruthy();
  });

  test('should update badge count after removing one of multiple items', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    expect(await header.getCartItemCount()).toBe(2);
    await inventoryPage.removeProductFromCart(PRODUCTS[0].name);
    expect(await header.getCartItemCount()).toBe(1);
  });
});
