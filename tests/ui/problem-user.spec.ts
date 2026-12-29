import { buildCustomer } from '../../data/customerFactory';
import { products } from '../../data/products';
import { users } from '../../data/users';
import { test, expect } from '../../fixtures';

test.describe('problem_user bugs', () => {
  test.beforeEach(async ({ loginFlow, inventoryPage }) => {
    await loginFlow.loginAs(users.problem);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('every product has its own image', async ({ inventoryPage }) => {
    await expect(inventoryPage.images).toHaveCount(products.length);
    const sources = await inventoryPage.getImageSources();
    for (const source of sources) expect(source).toContain('sl-404');

    test.fail(true, 'All products show the same 404 image');
    expect(new Set(sources).size).toBe(sources.length);
  });

  test('last name is kept in the checkout form', async ({ inventoryPage, cartPage, checkoutPage }) => {
    const customer = buildCustomer();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.firstNameInput.fill(customer.firstName);
    await checkoutPage.lastNameInput.fill(customer.lastName);
    await expect(checkoutPage.firstNameInput).toHaveValue(customer.lastName);

    test.fail(true, 'Typing a last name overwrites the first name and leaves the last name empty');
    await expect(checkoutPage.lastNameInput).toHaveValue(customer.lastName);
  });
});
