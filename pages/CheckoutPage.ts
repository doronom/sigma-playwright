import type { Locator, Page } from '@playwright/test';
import { toCents } from '../core/price';
import type { Customer } from '../data/customerFactory';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  readonly itemTotal: Locator;
  readonly finishButton: Locator;
  readonly confirmation: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorMessage = page.getByTestId('error');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.confirmation = page.getByTestId('complete-header');
  }

  async fillCustomer(customer: Customer) {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async getItemTotal() {
    const text = await this.itemTotal.innerText();
    return toCents(text.replace('Item total: ', ''));
  }

  async finish() {
    await this.finishButton.click();
  }
}
