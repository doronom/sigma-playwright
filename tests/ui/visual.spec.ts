import { test, expect } from '../../fixtures';

test.describe('Visual', () => {
  test('login page looks the same', async ({ browserName, page, loginPage }) => {
    test.skip(browserName !== 'chromium', 'Screenshots are compared in Chromium only');
    test.skip(process.platform === 'win32', 'There is no Windows screenshot');

    await loginPage.open();
    await expect(loginPage.loginButton).toBeVisible();

    await expect(page).toHaveScreenshot('login-page.png');
  });
});
