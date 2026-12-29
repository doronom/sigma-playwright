import { protectedPaths } from '../../data/protectedPaths';
import { test, expect } from '../../fixtures';

test.describe('Access without login', () => {
  for (const path of protectedPaths) {
    test(`${path} redirects to login`, async ({ page, loginPage }) => {
      await page.goto(path);

      await expect(loginPage.errorMessage).toHaveText(
        `Epic sadface: You can only access '${path}' when you are logged in.`,
      );
      await expect(page).toHaveURL('/');
    });
  }
});
