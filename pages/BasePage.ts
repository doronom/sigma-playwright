import type { Locator, Page } from '@playwright/test';
import { Header } from './components/Header';

export abstract class BasePage {
  readonly header: Header;
  readonly title: Locator;

  constructor(readonly page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.title = page.getByTestId('title');
  }

  protected itemCard(productName: string) {
    return this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}
