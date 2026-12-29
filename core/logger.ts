import { test } from '@playwright/test';

export class Logger {
  info(message: string) {
    console.log(message);
  }

  step<T>(title: string, body: () => Promise<T>) {
    return test.step(title, () => {
      this.info(title);
      return body();
    });
  }
}
