import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS } from '../../src/data/products.js';
import { formatPrice } from '../../src/utils/test-helpers.js';

test.describe('Inventory - Product Detail @regression', () => {
  const testProduct = PRODUCTS[0]; // Sauce Labs Backpack

  test('should navigate to product detail page', async ({ inventoryPage, productDetailPage }) => {
    await inventoryPage.clickProduct(testProduct.name);
    await expect(productDetailPage.productName).toHaveText(testProduct.name);
  });

  test('should display correct product info', async ({ inventoryPage, productDetailPage }) => {
    await inventoryPage.clickProduct(testProduct.name);
    await expect(productDetailPage.productName).toHaveText(testProduct.name);
    await expect(productDetailPage.productPrice).toHaveText(formatPrice(testProduct.price));
  });

  test('should display product image on detail page', async ({
    inventoryPage,
    productDetailPage,
  }) => {
    await inventoryPage.clickProduct(testProduct.name);
    await expect(productDetailPage.productImage).toBeVisible();
  });

  test('should go back to products from detail page', async ({
    inventoryPage,
    productDetailPage,
    page,
  }) => {
    await inventoryPage.clickProduct(testProduct.name);
    await productDetailPage.goBackToProducts();
    await expect(page).toHaveURL(/inventory\.html$/);
  });
});
