import {expect, test} from '@playwright/test';
import {locales} from '../../lib/i18n';
import {allPages, pathFor} from '../../lib/routes';

const urls = locales.flatMap((l) => allPages().map((p) => pathFor(l, p.key, p.itemId)));

test.describe('360px phones', () => {
  test.use({viewport: {width: 360, height: 800}});
  for (const url of urls) {
    test(`no horizontal overflow on ${url}`, async ({page}) => {
      await page.goto(url);
      await page.waitForTimeout(300);
      const w = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(w).toBeLessThanOrEqual(360);
    });
  }
});
