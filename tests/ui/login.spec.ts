import { loginFailures } from '../../data/loginFailures';
import { users } from '../../data/users';
import { test, expect } from '../../fixtures';

test.describe('Login', () => {
  test('login page opens', async ({ page, loginPage }) => {
    await loginPage.open();

    await expect(page).toHaveTitle('Swag Labs');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('standard user logs in', async ({ page, loginFlow, inventoryPage }) => {
    await loginFlow.loginAs(users.standard);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.header.cartLink).toBeVisible();
  });

  for (const { name, user, expectedError } of loginFailures) {
    test(`login fails: ${name}`, async ({ page, loginFlow, loginPage }) => {
      await loginFlow.loginAs(user);

      await expect(loginPage.errorMessage).toHaveText(expectedError);
      await expect(page).toHaveURL('/');
    });
  }
});
