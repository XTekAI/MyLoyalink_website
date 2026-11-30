import {expect, test} from '@playwright/test';

test('robots, sitemap and llms files are served', async ({request}) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap: https://www.myloyalink.com/sitemap.xml');
  const sm = await request.get('/sitemap.xml');
  expect(sm.status()).toBe(200);
  expect(await sm.text()).toContain('hreflang="es"');
  const llms = await request.get('/llms.txt');
  expect(llms.status()).toBe(200);
  expect(await llms.text()).toContain('# MyLoyalink');
  expect((await request.get('/llms-full.txt')).status()).toBe(200);
});

test('pages expose an Open Graph image that renders', async ({page, request}) => {
  await page.goto('/es/industrias/cafeterias');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(og).toBeTruthy();
  const res = await request.get(new URL(og!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
});

test('old /es/about redirects to /es/nosotros', async ({page}) => {
  await page.goto('/es/about');
  await expect(page).toHaveURL(/\/es\/nosotros$/);
});

test('home preloads only above-the-fold images', async ({request}) => {
  const html = await (await request.get('/en')).text();
  const preloads = html.match(/rel="preload" as="image"/g) ?? [];
  expect(preloads.length).toBeLessThanOrEqual(8);
});

test('favicon is served', async ({request}) => {
  expect((await request.get('/favicon.ico')).status()).toBe(200);
});

test('og image alt describes the page', async ({page}) => {
  await page.goto('/es/precios');
  await expect(page.locator('meta[property="og:image:alt"]')).not.toHaveAttribute('content', 'MyLoyalink');
});
