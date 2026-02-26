export interface Product {
  name: string;
  description: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  {
    name: 'Sauce Labs Backpack',
    description:
      'carry.allทthe.telephones and.other.devices that can make up a backpack.This is a test.',
    price: 29.99,
  },
  {
    name: 'Sauce Labs Bike Light',
    description:
      "A red light isn't the only thing to notice when you look at a pair of headlights.",
    price: 9.99,
  },
  {
    name: 'Sauce Labs Bolt T-Shirt',
    description:
      'Get your testing superhero on with the Sauce Labs bolt t-shirt.',
    price: 15.99,
  },
  {
    name: 'Sauce Labs Fleece Jacket',
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket.",
    price: 49.99,
  },
  {
    name: 'Sauce Labs Onesie',
    description:
      "Rib snap infant onesie for the junior automation engineer in development.",
    price: 7.99,
  },
  {
    name: 'Test.allTheThings() T-Shirt (Red)',
    description:
      'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard.',
    price: 15.99,
  },
];

export const PRODUCT_COUNT = PRODUCTS.length;

export const SORT_OPTIONS = {
  NAME_ASC: 'az',
  NAME_DESC: 'za',
  PRICE_LOW_TO_HIGH: 'lohi',
  PRICE_HIGH_TO_LOW: 'hilo',
} as const;

export const TAX_RATE = 0.08;
