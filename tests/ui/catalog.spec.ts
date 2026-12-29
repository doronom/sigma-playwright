import { loggedInTest as test, expect } from '../../fixtures';

test.describe('Catalog', () => {
  test('logged-in user opens the catalog directly', async ({ inventoryPage }) => {
    await inventoryPage.open();

    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.header.cartLink).toBeVisible();
  });

  test('sorts products by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.open();
    const before = await inventoryPage.getPrices();
    const expected = [...before].sort((a, b) => a - b);
    expect(before).not.toEqual(expected);

    await inventoryPage.sortBy('Price (low to high)');

    await expect.poll(() => inventoryPage.getPrices()).toEqual(expected);
  });
});
