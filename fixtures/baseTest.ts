import { test as base } from '@playwright/test';
import { retryAction } from '../core/retryHelper';

export const test = base.extend({

  page: async ({ page }, use) => {

    const originalClick = page.click.bind(page);
    const originalGoto = page.goto.bind(page);

    page.click = async (...args: Parameters<typeof page.click>) => {
      return retryAction(() => originalClick(...args));
    };

    page.goto = async (...args: Parameters<typeof page.goto>) => {
      return retryAction(() => originalGoto(...args));
    };

    await use(page);
  }

});

export const expect = base.expect;
