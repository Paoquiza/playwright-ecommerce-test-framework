import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';

test.describe('Cart - Add to Cart @smoke', () => {
  test('should add a single product to cart', async ({ inventoryPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    expect(await header.getCartItemCount()).toBe(1);
  });

  test('should add multiple products to cart', async ({ inventoryPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    await inventoryPage.addProductToCart(PRODUCTS[2].name);
    expect(await header.getCartItemCount()).toBe(3);
  });

  test('should change button to Remove after adding', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    expect(await inventoryPage.isRemoveButtonVisible(PRODUCTS[0].name)).toBeTruthy();
    expect(await inventoryPage.isAddToCartButtonVisible(PRODUCTS[0].name)).toBeFalsy();
  });

  test('should add product from detail page', async ({
    inventoryPage,
    productDetailPage,
    header,
  }) => {
    await inventoryPage.clickProduct(PRODUCTS[0].name);
    await productDetailPage.addToCart();
    expect(await header.getCartItemCount()).toBe(1);
  });
});
