import type { Logger } from '../core/logger';
import type { Customer } from '../data/customerFactory';
import type { CartPage } from '../pages/CartPage';
import type { CheckoutPage } from '../pages/CheckoutPage';

export class CheckoutFlow {
  constructor(
    private readonly cartPage: CartPage,
    private readonly checkoutPage: CheckoutPage,
    private readonly logger: Logger,
  ) {}

  submitDetails(customer: Customer) {
    return this.logger.step(`Submit checkout details: ${JSON.stringify(customer)}`, async () => {
      await this.cartPage.header.openCart();
      await this.cartPage.checkout();
      await this.checkoutPage.fillCustomer(customer);
    });
  }
}
