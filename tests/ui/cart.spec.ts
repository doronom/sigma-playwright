import { pickRandomProducts } from '../../data/products';
import { loggedInTest as test, expect } from '../../fixtures';

test.describe('Cart', () => {
  test('adds two products and removes one', async ({ cartFlow, inventoryPage, cartPage }) => {
    const [removed, kept] = pickRandomProducts(2);

    await cartFlow.addProducts([removed, kept]);
    await expect(inventoryPage.header.cartBadge).toHaveText('2');

    await inventoryPage.header.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.itemNames).toHaveText([removed, kept]);

    await cartPage.remove(removed);
    await expect(cartPage.header.cartBadge).toHaveText('1');
    await expect(cartPage.itemNames).toHaveText([kept]);
  });
});
