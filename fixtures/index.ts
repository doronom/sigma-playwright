import { test as base } from '@playwright/test';
import type { BrowserContext } from '@playwright/test';
import { PostsClient } from '../clients/PostsClient';
import { config } from '../core/config';
import { Logger } from '../core/logger';
import { users } from '../data/users';
import { CartFlow } from '../flows/CartFlow';
import { CheckoutFlow } from '../flows/CheckoutFlow';
import { LoginFlow } from '../flows/LoginFlow';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = {
  logger: Logger;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loginFlow: LoginFlow;
  cartFlow: CartFlow;
  checkoutFlow: CheckoutFlow;
  postsClient: PostsClient;
};

type WorkerFixtures = {
  standardUserState: Awaited<ReturnType<BrowserContext['storageState']>>;
};

export const test = base.extend<Fixtures, WorkerFixtures>({
  logger: async ({}, use) => {
    await use(new Logger());
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  loginFlow: async ({ loginPage, logger }, use) => {
    await use(new LoginFlow(loginPage, logger));
  },
  cartFlow: async ({ inventoryPage, logger }, use) => {
    await use(new CartFlow(inventoryPage, logger));
  },
  checkoutFlow: async ({ cartPage, checkoutPage, logger }, use) => {
    await use(new CheckoutFlow(cartPage, checkoutPage, logger));
  },
  postsClient: async ({ request }, use) => {
    await use(new PostsClient(request));
  },
  standardUserState: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: config.baseUrl });
      const page = await context.newPage();
      await new LoginFlow(new LoginPage(page), new Logger()).loginAs(users.standard);
      await page.waitForURL('**/inventory.html');
      const state = await context.storageState();
      await context.close();
      await use(state);
    },
    { scope: 'worker' },
  ],
});

export const loggedInTest = test.extend({
  storageState: async ({ standardUserState }, use) => {
    await use(standardUserState);
  },
});

export { expect } from '@playwright/test';
