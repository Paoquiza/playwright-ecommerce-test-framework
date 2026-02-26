export const ERROR_MESSAGES = {
  LOGIN: {
    CREDENTIALS_MISMATCH:
      'Epic sadface: Username and password do not match any user in this service',
    LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
    USERNAME_REQUIRED: 'Epic sadface: Username is required',
    PASSWORD_REQUIRED: 'Epic sadface: Password is required',
  },
  CHECKOUT: {
    FIRST_NAME_REQUIRED: 'Error: First Name is required',
    LAST_NAME_REQUIRED: 'Error: Last Name is required',
    POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
  },
} as const;

export const SUCCESS_MESSAGES = {
  CHECKOUT: {
    COMPLETE_HEADER: 'Thank you for your order!',
    COMPLETE_TEXT:
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  },
} as const;

export const PAGE_TITLES = {
  LOGIN: 'Swag Labs',
  INVENTORY: 'Products',
  CART: 'Your Cart',
  CHECKOUT_STEP_ONE: 'Checkout: Your Information',
  CHECKOUT_STEP_TWO: 'Checkout: Overview',
  CHECKOUT_COMPLETE: 'Checkout: Complete!',
} as const;
