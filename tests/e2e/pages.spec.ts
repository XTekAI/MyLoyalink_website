import {expect, test} from '@playwright/test';
import {industries} from '../../content/industries';
import {features} from '../../content/features';

const SITE = 'https://www.myloyalink.com';
type Item = {id: string; keyword: Record<string, string>};
const groups: [string, Item[], Record<string, string>][] = [
  ['industry', industries, {en: 'industries', es: 'industrias'}],
  ['feature', features, {en: 'features', es: 'funciones'}],
];
const slugOf = async (kind: string, id: string, l: 'en' | 'es') => {
  const m = await import('../../content/slugs');
  return (kind === 'industry' ? m.industrySlugs : m.featureSlugs)[id as never][l] as string;
};

for (const [kind, items, section] of groups) {
  for (const item of items) {
    for (const l of ['en', 'es'] as const) {
      test(`${kind} ${item.id} (${l})`, async ({page}) => {
        const path = `/${l}/${section[l]}/${await slugOf(kind, item.id, l)}`;
        const res = await page.goto(path);
        expect(res?.status()).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        expect((await page.locator('h1').innerText()).toLowerCase()).toContain(item.keyword[l].toLowerCase());
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${path}`);
        await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
        const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((b) => {
          const d = JSON.parse(b);
          return (Array.isArray(d) ? d : [d]).map((x: {'@type': string}) => x['@type']);
        });
        expect(ld).toEqual(expect.arrayContaining(['BreadcrumbList', 'FAQPage']));
      });
    }
  }
}

test('wrong-locale section slug is a 404', async ({page}) => {
  const res = await page.goto('/en/industrias/barberias');
  expect(res?.status()).toBe(404);
});

test('index pages list every item', async ({page}) => {
  await page.goto('/en/industries');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('a[href^="/en/industries/"]').filter({hasNot: page.locator('nav a')})).toHaveCount(14); // 7 cards + 7 footer links
});
