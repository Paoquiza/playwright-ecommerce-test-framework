/**
 * Converts a product name to the SauceDemo data-test attribute format.
 * SauceDemo lowercases the name and replaces spaces with hyphens,
 * but preserves dots and parentheses.
 * Example: "Sauce Labs Backpack" -> "sauce-labs-backpack"
 * Example: "Test.allTheThings() T-Shirt (Red)" -> "test.allthethings()-t-shirt-(red)"
 */
export function toKebabCase(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Generates the add-to-cart button data-test attribute for a given product name.
 */
export function addToCartButtonId(productName: string): string {
  return `add-to-cart-${toKebabCase(productName)}`;
}

/**
 * Generates the remove button data-test attribute for a given product name.
 */
export function removeButtonId(productName: string): string {
  return `remove-${toKebabCase(productName)}`;
}

/**
 * Formats a price number to a USD string (e.g., 29.99 -> "$29.99").
 */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

/**
 * Parses a price string to a number (e.g., "$29.99" -> 29.99).
 */
export function parsePrice(priceText: string): number {
  return parseFloat(priceText.replace('$', ''));
}
