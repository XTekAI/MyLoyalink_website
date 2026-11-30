import {expect, test} from '@playwright/test';

test('pricing shows the three plans verbatim', async ({page}) => {
  await page.goto('/en');
  const plans = page.locator('[data-plan]');
  await expect(plans).toHaveCount(3);
  await expect(plans.nth(0)).toContainText('$29');
  await expect(plans.nth(1)).toContainText('$49');
  await expect(plans.nth(1)).toContainText('Most popular');
  await expect(plans.nth(2)).toContainText('$99');
  await expect(plans.nth(2)).toContainText('Up to 16 announcements/program');
});

test('schedule composer drops the written message on the phone', async ({page}) => {
  await page.goto('/es');
  const composer = page.locator('[data-composer]');
  await composer.scrollIntoViewIfNeeded();
  await composer.locator('[data-preset]').nth(1).click();
  await composer.locator('[data-when]').nth(1).click();
  const msg = await composer.locator('textarea').inputValue();
  await composer.getByRole('button', {name: 'Programar notificación'}).click();
  await expect(page.locator('[data-scheduled-note]')).toContainText(msg);
  await expect(page.locator('[data-scheduled-badge]')).toContainText('Vie 4:00 pm');
});

test('stamp story reaches 10 with no extra pause at 8 and 9', async ({page}) => {
  await page.goto('/en');
  await page.locator('[data-stamp-story]').scrollIntoViewIfNeeded();
  const start = Date.now();
  await expect(page.locator('[data-stamp-count]')).toHaveText('10', {timeout: 8000});
  expect(Date.now() - start).toBeLessThan(6500);
});

test('three notification kinds are named', async ({page}) => {
  await page.goto('/en');
  await expect(page.locator('[data-kind]')).toHaveCount(3);
});

test('home has software and faq json-ld that parse', async ({page}) => {
  await page.goto('/en');
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((b) => {
    const d = JSON.parse(b);
    return (Array.isArray(d) ? d : [d]).map((x: {'@type': string}) => x['@type']);
  });
  expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage']));
});

test('how it works is a vertical timeline on phones', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/en');
  const steps = page.locator('[data-how-step]');
  await expect(steps).toHaveCount(3);
  const a = (await steps.nth(0).boundingBox())!;
  const b = (await steps.nth(1).boundingBox())!;
  expect(b.y).toBeGreaterThan(a.y + a.height - 1);
});

test('no horizontal overflow on phones', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto('/en');
  const w = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(w).toBeLessThanOrEqual(360);
});
