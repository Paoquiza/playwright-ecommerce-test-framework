export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const VALID_CHECKOUT: CheckoutInfo = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
};

export const CHECKOUT_DATA = {
  VALID: VALID_CHECKOUT,
  SPECIAL_CHARACTERS: {
    firstName: "María-José",
    lastName: "O'Brien",
    postalCode: '90210',
  },
  LONG_VALUES: {
    firstName: 'Bartholomew',
    lastName: 'Winterbottom-Richardson',
    postalCode: '10001-5555',
  },
  NUMERIC_NAME: {
    firstName: '123',
    lastName: '456',
    postalCode: '78901',
  },
} as const satisfies Record<string, CheckoutInfo>;

export const MISSING_CHECKOUT = {
  NO_FIRST_NAME: {
    firstName: '',
    lastName: 'Doe',
    postalCode: '12345',
  },
  NO_LAST_NAME: {
    firstName: 'John',
    lastName: '',
    postalCode: '12345',
  },
  NO_POSTAL_CODE: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '',
  },
  ALL_EMPTY: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
} as const satisfies Record<string, CheckoutInfo>;
