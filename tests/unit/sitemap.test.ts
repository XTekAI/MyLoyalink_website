import {expect, test} from 'vitest';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import {buildLlms} from '@/lib/llms';
import nextConfig from '@/next.config';

test('sitemap has every page in both locales with hreflang alternates', () => {
  const entries = sitemap();
  expect(entries).toHaveLength(48);
  const barber = entries.find((e) => e.url === 'https://www.myloyalink.com/es/industrias/barberias');
  expect(barber?.alternates?.languages).toEqual({
    en: 'https://www.myloyalink.com/en/industries/barbershops',
    es: 'https://www.myloyalink.com/es/industrias/barberias',
    'x-default': 'https://www.myloyalink.com/en/industries/barbershops',
  });
  expect(new Set(entries.map((e) => e.url)).size).toBe(48);
  expect(entries.every((e) => e.lastModified)).toBe(true);
});

test('robots allows crawlers and AI bots and points to the sitemap', () => {
  const r = robots();
  const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
  const agents = rules.flatMap((x) => (Array.isArray(x.userAgent) ? x.userAgent : [x.userAgent]));
  expect(agents).toEqual(expect.arrayContaining(['*', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended']));
  expect(rules.every((x) => x.allow === '/')).toBe(true);
  expect(r.sitemap).toBe('https://www.myloyalink.com/sitemap.xml');
  expect(r.host).toBeUndefined();
});

test('llms.txt summarizes product, plans, notification kinds and links every page', () => {
  const txt = buildLlms(false);
  expect(txt.startsWith('# MyLoyalink')).toBe(true);
  for (const s of ['$29', '$49', '$99', 'GeoPush', 'Birthday', 'scheduled', '/en/industries/barbershops', '/es/funciones/anuncios-programados']) {
    expect(txt).toContain(s);
  }
  expect(buildLlms(true).length).toBeGreaterThan(txt.length);
});

test('old production /es/about redirects permanently to /es/nosotros', async () => {
  const list = await nextConfig.redirects!();
  expect(list).toContainEqual({source: '/es/about', destination: '/es/nosotros', permanent: true});
});
