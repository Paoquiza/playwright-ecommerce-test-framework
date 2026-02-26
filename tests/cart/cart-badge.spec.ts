import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';

test.describe('Cart - Badge Counter @regression', () => {
  test('should not show badge when cart is empty', async ({ header }) => {
    expect(await header.isCartBadgeVisible()).toBeFalsy();
  });

  test('should show badge with correct count after adding items', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await expect(header.cartBadge).toHaveText('1');

    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    await expect(header.cartBadge).toHaveText('2');
  });

  test('should decrement badge count after removing an item', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await inventoryPage.addProductToCart(PRODUCTS[1].name);
    await expect(header.cartBadge).toHaveText('2');

    await inventoryPage.removeProductFromCart(PRODUCTS[0].name);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('should hide badge when all items are removed', async ({ inventoryPage, header }) => {
    await inventoryPage.addProductToCart(PRODUCTS[0].name);
    await expect(header.cartBadge).toBeVisible();

    await inventoryPage.removeProductFromCart(PRODUCTS[0].name);
    await expect(header.cartBadge).not.toBeVisible();
  });
});
