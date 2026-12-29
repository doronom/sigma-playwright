import { missingFields, specialNames } from '../../data/checkoutCases';
import { buildCustomer } from '../../data/customerFactory';
import { pickRandomProducts } from '../../data/products';
import { loggedInTest as test, expect } from '../../fixtures';

test.describe('Checkout', () => {
  test('buys two products', async ({ cartFlow, inventoryPage, checkoutFlow, checkoutPage }) => {
    const chosen = pickRandomProducts(2);
    await cartFlow.addProducts(chosen);
    const expectedTotal = await inventoryPage.getTotalPrice(chosen);

    await checkoutFlow.submitDetails(buildCustomer());
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    const itemTotal = await checkoutPage.getItemTotal();
    expect(itemTotal).toBe(expectedTotal);

    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });

  for (const { name, overrides, expectedError } of missingFields) {
    test(`checkout fails: ${name}`, async ({ cartFlow, checkoutFlow, checkoutPage }) => {
      await cartFlow.addProducts(pickRandomProducts(1));
      await checkoutFlow.submitDetails(buildCustomer(overrides));

      await expect(checkoutPage.errorMessage).toHaveText(expectedError);
      await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
    });
  }

  for (const { name, overrides } of specialNames) {
    test(`accepts customer name: ${name}`, async ({ cartFlow, checkoutFlow, checkoutPage }) => {
      await cartFlow.addProducts(pickRandomProducts(1));
      await checkoutFlow.submitDetails(buildCustomer(overrides));

      await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    });
  }
});
