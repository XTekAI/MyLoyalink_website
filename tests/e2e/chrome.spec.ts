import {expect, test} from '@playwright/test';

for (const locale of ['en', 'es'] as const) {
  for (const width of [1440, 1201, 1100, 390]) {
    test(`account links and FAQ navigation: ${locale} at ${width}px`, async ({page}) => {
      await page.setViewportSize({width, height: 844});
      await page.addInitScript(() => sessionStorage.setItem('ml-scratch-seen', '1'));
      await page.goto(`/${locale}`);
      const mobile = width <= 1200;
      if (mobile) await page.getByRole('button', {name: locale === 'en' ? 'Open menu' : 'Abrir menú'}).click();
      const nav = mobile ? page.getByRole('dialog') : page.locator('header');
      const faq = nav.getByRole('link', {name: locale === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes', exact: true});
      await expect(faq).toBeVisible();
      await expect(nav.getByRole('link', {name: locale === 'en' ? 'Log in' : 'Entrar', exact: true})).toHaveAttribute('href', 'https://app.myloyalink.com/sign-in?redirectUrl=/');
      await expect(nav.getByRole('link', {name: locale === 'en' ? 'Start free trial' : 'Prueba gratis', exact: true})).toHaveAttribute('href', 'https://app.myloyalink.com/sign-up');
      if (!mobile) {
        const boxes = await nav.locator('nav a').evaluateAll((links) => links.map((link) => {
          const r = link.getBoundingClientRect();
          return {left: r.left, right: r.right, height: r.height};
        }));
        for (let i = 1; i < boxes.length; i++) expect(boxes[i].left).toBeGreaterThan(boxes[i - 1].right);
        const actions = (await nav.locator('a[href*="sign-in"]').boundingBox())!;
        expect(boxes.at(-1)!.right).toBeLessThan(actions.x);
      }
      await faq.click();
      await expect(page).toHaveURL(locale === 'en' ? /\/en\/faq$/ : /\/es\/preguntas-frecuentes$/);
      await expect(page.getByRole('dialog')).toHaveCount(0);
    });
  }
}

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

test('language switch keeps the page', async ({page}) => {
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

test('tablet navigation covers the viewport and closes with Escape', async ({page}) => {
  await page.setViewportSize({width: 820, height: 1000});
  await page.addInitScript(() => sessionStorage.setItem('ml-scratch-seen', '1'));
  await page.goto('/es');
  const trigger = page.getByRole('button', {name: 'Abrir menú'});
  await trigger.click();
  const menu = page.getByRole('dialog', {name: 'Navegación principal'});
  await expect(menu).toBeVisible();
  const bounds = (await menu.boundingBox())!;
  expect(bounds.x).toBe(0);
  expect(bounds.y).toBe(0);
  expect(bounds.width).toBe(820);
  expect(bounds.height).toBe(1000);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('mobile menu language switch preserves the page and releases scroll', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.addInitScript(() => sessionStorage.setItem('ml-scratch-seen', '1'));
  await page.goto('/es/industrias/barberias');
  await page.getByRole('button', {name: 'Abrir menú'}).click();
  await page.getByRole('dialog').getByRole('link', {name: 'EN', exact: true}).click();
  await expect(page).toHaveURL(/\/en\/industries\/barbershops$/);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('scratch ticket can be revealed and dismissed with a keyboard', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/es');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible({timeout: 15_000});
  await expect(dialog.getByRole('button', {name: 'Cerrar'})).toBeFocused();
  const canvas = dialog.locator('canvas');
  await canvas.focus();
  await page.keyboard.press('Enter');
  await expect(canvas).toHaveAttribute('tabindex', '-1');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  expect(await page.locator('main').evaluate((el) => el.inert)).toBe(false);
});
