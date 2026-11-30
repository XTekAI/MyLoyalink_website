import {describe, expect, test} from 'vitest';
import {locales} from '@/lib/i18n';
import {industries} from '@/content/industries';
import {features} from '@/content/features';
import {plans} from '@/content/plans';
import {ui} from '@/content/ui';
import {homeFaq, homeSeo, sectionPages} from '@/content/pages';
import {faqGroups} from '@/content/faq';

const EMOJI = /\p{Extended_Pictographic}/u;
const DASH = /[—–]/;

function allStrings(x: unknown): string[] {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(allStrings);
  if (x && typeof x === 'object') return Object.values(x).flatMap(allStrings);
  return [];
}

const pages = [...industries, ...features];

describe.each(pages.map((p) => [p.id, p] as const))('%s', (_id, p) => {
  test.each(locales)('seo fields (%s)', (l) => {
    expect(p.h1[l].toLowerCase()).toContain(p.keyword[l].toLowerCase());
    expect(p.title[l].length).toBeLessThanOrEqual(60);
    expect(p.description[l].length).toBeLessThanOrEqual(155);
    expect(p.faqs[l].length).toBeGreaterThanOrEqual(3);
    expect(p.faqs[l].length).toBeLessThanOrEqual(6);
  });
});

test.each(locales)('industries have pains (%s)', (l) => {
  for (const i of industries) expect(i.pains[l].length).toBeGreaterThanOrEqual(2);
});

test.each(locales)('section pages have seo fields (%s)', (l) => {
  for (const p of [homeSeo, ...Object.values(sectionPages)]) {
    expect(p.h1[l].toLowerCase()).toContain(p.keyword[l].toLowerCase());
    expect(p.title[l].length).toBeLessThanOrEqual(60);
    expect(p.description[l].length).toBeLessThanOrEqual(155);
  }
});

test('no emoji or long dashes in any copy', () => {
  for (const s of allStrings([industries, features, plans, ui, homeFaq, faqGroups, sectionPages])) {
    expect(EMOJI.test(s), s).toBe(false);
    expect(DASH.test(s), s).toBe(false);
  }
});

test('plans are verbatim from production', () => {
  expect(plans.map((p) => [p.name, p.price, p.popular])).toEqual([
    ['Startup', '$29.00', false],
    ['Business', '$49.00', true],
    ['Enterprise', '$99.00', false],
  ]);
  expect(plans[0].bullets).toEqual([
    'Unlimited enrollments via your link or QR',
    'Branded card: logo, colors, layout',
    'Apple Wallet & Google Wallet ready',
    '1 user included',
    '1 loyalty program',
    '1 GeoPush spot/program',
    'Up to 4 announcements/program',
  ]);
  expect(plans[1].bullets.slice(3)).toEqual(['Up to 3 users', 'Up to 10 loyalty programs', 'Up to 5 GeoPush spots/program', 'Up to 8 announcements/program']);
  expect(plans[2].bullets.slice(3)).toEqual(['Up to 10 users', 'Up to 50 loyalty programs', 'Up to 10 GeoPush spots/program', 'Up to 16 announcements/program']);
  expect(plans.map((p) => p.id)).toEqual([
    'b5372edf-8b3c-477a-8d5e-fc732364aeda',
    '5484c0e7-1911-465e-9de0-3bcbef9452f9',
    '779bfa45-6fae-4fc3-a82b-9cbcc12c73cc',
  ]);
});

test('ui keys match across locales', () => {
  expect(Object.keys(ui.es).sort()).toEqual(Object.keys(ui.en).sort());
});

test.each(locales)('home faq (%s)', (l) => {
  expect(homeFaq[l].length).toBeGreaterThanOrEqual(5);
});
