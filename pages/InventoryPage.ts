import type { Locator, Page } from '@playwright/test';
import { toCents } from '../core/price';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly sortSelect: Locator;
  readonly prices: Locator;
  readonly images: Locator;

  constructor(page: Page) {
    super(page);
    this.sortSelect = page.getByTestId('product-sort-container');
    this.prices = page.getByTestId('inventory-item-price');
    this.images = page.getByTestId('inventory-item').getByRole('img');
  }

  async open() {
    await this.page.goto('/inventory.html');
  }

  async sortBy(label: string) {
    await this.sortSelect.selectOption({ label });
  }

  async getPrices() {
    await this.prices.first().waitFor();
    return (await this.prices.allInnerTexts()).map(toCents);
  }

  getImageSources() {
    return this.images.evaluateAll((images) => images.map((image) => image.getAttribute('src')));
  }

  async addToCart(productName: string) {
    await this.itemCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async getTotalPrice(productNames: string[]) {
    let total = 0;
    for (const productName of productNames) {
      const price = this.itemCard(productName).getByTestId('inventory-item-price');
      total += toCents(await price.innerText());
    }
    return total;
  }
}
