import { randomInt } from 'node:crypto';

export const products = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

export const pickRandomProducts = (count: number) => {
  const pool = [...products];
  return Array.from({ length: count }, () => pool.splice(randomInt(pool.length), 1)[0]);
};
