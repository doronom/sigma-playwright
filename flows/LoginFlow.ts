import type { Logger } from '../core/logger';
import type { User } from '../data/users';
import type { LoginPage } from '../pages/LoginPage';

export class LoginFlow {
  constructor(
    private readonly loginPage: LoginPage,
    private readonly logger: Logger,
  ) {}

  loginAs(user: User) {
    return this.logger.step(`Log in as "${user.username}"`, async () => {
      await this.loginPage.open();
      await this.loginPage.login(user.username, user.password);
    });
  }
}
