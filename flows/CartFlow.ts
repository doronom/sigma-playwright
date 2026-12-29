import type { Logger } from '../core/logger';
import type { InventoryPage } from '../pages/InventoryPage';

export class CartFlow {
  constructor(
    private readonly inventoryPage: InventoryPage,
    private readonly logger: Logger,
  ) {}

  addProducts(productNames: string[]) {
    return this.logger.step(`Add to cart: ${productNames.join(', ')}`, async () => {
      await this.inventoryPage.open();
      for (const productName of productNames) {
        await this.inventoryPage.addToCart(productName);
      }
    });
  }
}
