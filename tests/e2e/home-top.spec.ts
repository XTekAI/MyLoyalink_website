import {expect, test} from '@playwright/test';

test.describe('home top sections', () => {
  test('one h1 with the home keyword', async ({page}) => {
    await page.goto('/en');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(/digital loyalty program/i);
    await page.goto('/es');
    await expect(page.locator('h1')).toContainText(/programa de fidelización digital/i);
  });

  test('hero shows three phones on a phone screen', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto('/en');
    await page.waitForTimeout(1800); // entrance animation
    const phones = page.locator('[data-hero-phone]');
    await expect(phones).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(phones.nth(i)).toBeVisible();
      const b = (await phones.nth(i).boundingBox())!;
      expect(b.x + b.width).toBeGreaterThan(0);
      expect(b.x).toBeLessThan(390);
    }
  });

  test('hero banner overlaps the bottom of the phones', async ({page}) => {
    await page.goto('/en');
    const banner = (await page.locator('[data-hero-banner]').boundingBox())!;
    const phone = (await page.locator('[data-hero-phone]').nth(1).boundingBox())!;
    expect(banner.y).toBeLessThan(phone.y + phone.height);
  });

  test('every tale chapter shows its scene and text on phones', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto('/en');
    const chapters = page.locator('[data-tale-chapter]');
    await expect(chapters).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      const c = chapters.nth(i);
      await c.scrollIntoViewIfNeeded();
      await expect(c.locator('h3')).toBeVisible();
      await expect(c.locator('[data-scene]')).toBeVisible();
    }
  });

  test('industry switcher links to the industry page', async ({page}) => {
    await page.goto('/es');
    await page.locator('[data-industry-tab="coffee"]').click();
    await expect(page.locator('[data-industry-link]')).toHaveAttribute('href', '/es/industrias/cafeterias');
  });
});
