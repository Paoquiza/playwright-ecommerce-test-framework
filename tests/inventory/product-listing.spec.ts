import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { PRODUCTS, PRODUCT_COUNT } from '../../src/data/products.js';
import { PAGE_TITLES } from '../../src/data/messages.js';

test.describe('Inventory - Product Listing @smoke', () => {
  test('should display the correct page title', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText(PAGE_TITLES.INVENTORY);
  });

  test('should display all 6 products', async ({ inventoryPage }) => {
    await expect(inventoryPage.inventoryItems).toHaveCount(PRODUCT_COUNT);
  });

  test('should display correct product names', async ({ inventoryPage }) => {
    const names = await inventoryPage.getProductNames();
    const expectedNames = PRODUCTS.map((p) => p.name);
    expect(names).toEqual(expect.arrayContaining(expectedNames));
  });

  test('should display correct product prices', async ({ inventoryPage }) => {
    const prices = await inventoryPage.getProductPrices();
    expect(prices).toHaveLength(PRODUCT_COUNT);
    prices.forEach((price) => {
      expect(price).toMatch(/^\$\d+\.\d{2}$/);
    });
  });

  test('should display product images', async ({ inventoryPage }) => {
    const images = inventoryPage.inventoryItemImages;
    await expect(images).toHaveCount(PRODUCT_COUNT);
    for (let i = 0; i < PRODUCT_COUNT; i++) {
      await expect(images.nth(i)).toHaveAttribute('src', /.+/);
    }
  });

  test('should display product descriptions', async ({ inventoryPage }) => {
    const descriptions = inventoryPage.inventoryItemDescriptions;
    await expect(descriptions).toHaveCount(PRODUCT_COUNT);
  });

  test('should show Add to Cart button for each product', async ({ inventoryPage }) => {
    for (const product of PRODUCTS) {
      expect(await inventoryPage.isAddToCartButtonVisible(product.name)).toBeTruthy();
    }
  });
});
