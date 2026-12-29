import { randomInt } from 'node:crypto';

export type Customer = { firstName: string; lastName: string; postalCode: string };

const firstNames = ['Dana', 'Yossi', 'Maya', 'Amir', 'Noa'];
const lastNames = ['Cohen', 'Levi', 'Mizrahi', 'Peretz', 'Katz'];

const pickOne = (list: string[]) => list[randomInt(list.length)];

export const buildCustomer = (overrides: Partial<Customer> = {}): Customer => ({
  firstName: pickOne(firstNames),
  lastName: pickOne(lastNames),
  postalCode: String(randomInt(1_000_000, 10_000_000)),
  ...overrides,
});
