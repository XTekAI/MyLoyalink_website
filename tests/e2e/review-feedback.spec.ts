import {expect, test} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const legalProduction = JSON.parse(readFileSync(join(process.cwd(), 'tests/fixtures/legal-production.json'), 'utf8')) as Record<string, string[]>;

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem('ml-scratch-seen', '1'));
});

test('mobile Ana story changes chapters while the scene stays pinned', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/es');
  const story = page.getByRole('region', {name: 'La historia de Ana'});
  const top = await story.evaluate(el => el.getBoundingClientRect().top + window.scrollY);
  const chapters = story.locator('[data-tale-chapter]');
  await page.evaluate(y => window.scrollTo({top: y, behavior: 'instant'}), top + 100);
  await expect(chapters.nth(1).locator('[data-scene]')).toHaveCSS('opacity', '0');
  const first = (await chapters.nth(0).locator('[data-scene]').boundingBox())!;
  await page.evaluate(y => window.scrollTo({top: y, behavior: 'instant'}), top + 944);
  await expect(chapters.nth(1).locator('[data-scene]')).toHaveCSS('opacity', '1');
  await expect(chapters.nth(0).locator('[data-scene]')).toHaveCSS('opacity', '0');
  const second = (await chapters.nth(1).locator('[data-scene]').boundingBox())!;
  expect(Math.abs(first.y - second.y)).toBeLessThan(5);
  const copy = (await chapters.nth(1).locator('p').boundingBox())!;
  expect(copy.y + copy.height).toBeLessThanOrEqual(844);
  await page.evaluate(y => window.scrollTo({top: y, behavior: 'instant'}), top + 2632);
  const notes = chapters.nth(3).getByRole('status');
  await expect(notes.nth(1)).toHaveCSS('opacity', '1');
  const note1 = (await notes.nth(0).boundingBox())!;
  const note2 = (await notes.nth(1).boundingBox())!;
  expect(note2.y).toBeGreaterThanOrEqual(note1.y + note1.height);
});

test('final trial button keeps its arrow inside its circle', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/es');
  const button = page.locator('main > section').last().getByRole('link', {name: 'Prueba gratis'});
  await button.scrollIntoViewIfNeeded();
  const arrow = (await button.locator('[data-arrow] svg').boundingBox())!;
  const circle = (await button.locator('[data-arrow]').boundingBox())!;
  const label = (await button.locator('span').first().boundingBox())!;
  expect(arrow.width).toBeLessThanOrEqual(20);
  expect(arrow.x).toBeGreaterThanOrEqual(circle.x);
  expect(arrow.x).toBeGreaterThan(label.x + label.width);
});

test('legal pages have readable gutters and visible list bullets on mobile', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  for (const path of ['/es/politica-de-privacidad', '/es/terminos-de-servicio', '/es/politica-de-cookies']) {
    await page.goto(path);
    const article = page.locator('article');
    const box = (await article.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(20);
    expect(box.x + box.width).toBeLessThanOrEqual(370);
    await expect(article.locator('ul').first()).toHaveCSS('list-style-type', 'disc');
    await expect(article).toContainText('26 de julio de 2026');
  }
});

for (const [path, heading, home] of [
  ['/es/esta-pagina-no-existe', 'Página no encontrada', '/es'],
  ['/en/missing/path/entirely', 'Page not found', '/en'],
  ['/a-missing-page', 'Page not found', '/en'],
] as const) {
  test(`branded 404 on ${path}`, async ({page}) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(heading);
    await expect(page.getByRole('link', {name: /Volver al inicio|Back to home/})).toHaveAttribute('href', home);
  });
}

test('legal copy matches captured production paragraphs, headings and list items', async ({page}) => {
  for (const [source, path] of [
    ['en-privacy-policy', '/en/privacy-policy'], ['en-terms-of-service', '/en/terms-of-service'],
    ['en-cookie-policy', '/en/cookie-policy'], ['es-privacy-policy', '/es/politica-de-privacidad'],
    ['es-terms-of-service', '/es/terminos-de-servicio'], ['es-cookie-policy', '/es/politica-de-cookies'],
  ]) {
    const expected = legalProduction[source];
    expect(expected.length).toBeGreaterThan(10);
    await page.goto(path);
    const actual = await page.locator('article p, article h2, article h3, article li').allTextContents();
    expect(actual.map(s => s.replace(/\s+/g, ' ').trim())).toEqual(expected);
  }
});
