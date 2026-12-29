import { buildCustomer } from '../../data/customerFactory';
import { pickRandomProducts } from '../../data/products';
import { loggedInTest as test, expect } from '../../fixtures';

test.describe('Known bugs', () => {
  test('empty cart cannot be checked out', async ({
    inventoryPage,
    cartPage,
    checkoutFlow,
    checkoutPage,
  }) => {
    await inventoryPage.open();
    await inventoryPage.header.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.itemNames).toHaveCount(0);

    await checkoutFlow.submitDetails(buildCustomer());
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    const itemTotal = await checkoutPage.getItemTotal();

    test.fail(true, 'The site allows checkout with an empty cart');
    expect(itemTotal).toBeGreaterThan(0);
  });

  test('whitespace is not a valid first name', async ({ cartFlow, checkoutFlow, checkoutPage }) => {
    await cartFlow.addProducts(pickRandomProducts(1));
    await checkoutFlow.submitDetails(buildCustomer({ firstName: ' ' }));
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');

    test.fail(true, 'The site accepts a first name made only of spaces');
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });
});
