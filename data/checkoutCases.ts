import type { Customer } from './customerFactory';

type CheckoutCase = { name: string; overrides: Partial<Customer> };

export const missingFields: (CheckoutCase & { expectedError: string })[] = [
  {
    name: 'missing first name',
    overrides: { firstName: '' },
    expectedError: 'Error: First Name is required',
  },
  {
    name: 'missing last name',
    overrides: { lastName: '' },
    expectedError: 'Error: Last Name is required',
  },
  {
    name: 'missing postal code',
    overrides: { postalCode: '' },
    expectedError: 'Error: Postal Code is required',
  },
];

export const specialNames: CheckoutCase[] = [
  { name: 'Hebrew', overrides: { firstName: 'דורית', lastName: 'בן-דוד' } },
  { name: 'apostrophe', overrides: { firstName: "D'Arcy", lastName: "O'Brien" } },
  { name: 'accented letters', overrides: { firstName: 'José', lastName: 'Müller' } },
];
