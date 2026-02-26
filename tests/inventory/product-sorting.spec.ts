import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { SORT_OPTIONS } from '../../src/data/products.js';
import { parsePrice } from '../../src/utils/test-helpers.js';

test.describe('Inventory - Product Sorting @regression', () => {
  test('should sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.NAME_ASC);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('should sort products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.NAME_DESC);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  test('should sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
    const prices = await inventoryPage.getProductPrices();
    const numPrices = prices.map(parsePrice);
    const sorted = [...numPrices].sort((a, b) => a - b);
    expect(numPrices).toEqual(sorted);
  });

  test('should sort products by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_HIGH_TO_LOW);
    const prices = await inventoryPage.getProductPrices();
    const numPrices = prices.map(parsePrice);
    const sorted = [...numPrices].sort((a, b) => b - a);
    expect(numPrices).toEqual(sorted);
  });

  test('should default to Name (A to Z) sorting', async ({ inventoryPage }) => {
    const selectedOption = await inventoryPage.sortDropdown.inputValue();
    expect(selectedOption).toBe(SORT_OPTIONS.NAME_ASC);
  });
});
