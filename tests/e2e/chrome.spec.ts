import {expect, test} from '@playwright/test';

test('root redirects to /en', async ({page}) => {
  const res = await page.goto('/');
  expect(page.url()).toMatch(/\/en$/);
  expect(res?.status()).toBe(200);
});

test('html lang follows the locale', async ({page}) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.fixme('language switch keeps the page', async ({page}) => {
  await page.goto('/es/industrias/barberias');
  await page.getByRole('link', {name: 'EN', exact: true}).click();
  await expect(page).toHaveURL(/\/en\/industries\/barbershops$/);
});

test('unknown locale is a 404', async ({page}) => {
  const res = await page.goto('/fr');
  expect(res?.status()).toBe(404);
});

test('scratch ticket is a centered modal on phones', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/en');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible({timeout: 15_000});
  const box = (await dialog.boundingBox())!;
  expect(Math.abs(box.x + box.width / 2 - 195)).toBeLessThan(4);
});
