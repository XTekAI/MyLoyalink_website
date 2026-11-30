import {describe, expect, test} from 'vitest';
import {locales} from '@/lib/i18n';
import {pathFor, resolve, alternatesFor, allPages, switchLocalePath} from '@/lib/routes';
import {signupHref, SIGNUP_BASE, LOGIN_URL} from '@/lib/links';

describe('pathFor', () => {
  test('home and sections', () => {
    expect(pathFor('en', 'home')).toBe('/en');
    expect(pathFor('es', 'pricing')).toBe('/es/precios');
    expect(pathFor('en', 'how')).toBe('/en/how-it-works');
  });
  test('items', () => {
    expect(pathFor('es', 'industry', 'barber')).toBe('/es/industrias/barberias');
    expect(pathFor('en', 'feature', 'scheduled')).toBe('/en/features/scheduled-announcements');
  });
});

describe('resolve', () => {
  test('localized item slug', () => {
    expect(resolve('es', ['industrias', 'barberias'])).toEqual({key: 'industry', itemId: 'barber'});
  });
  test('home', () => {
    expect(resolve('en', [])).toEqual({key: 'home'});
  });
  test('wrong-locale section slug is not found', () => {
    expect(resolve('en', ['industrias', 'barberias'])).toBeNull();
  });
  test('unknown item is not found', () => {
    expect(resolve('es', ['industries', 'foo'])).toBeNull();
    expect(resolve('en', ['industries', 'foo'])).toBeNull();
  });
  test('item under a non-list section is not found', () => {
    expect(resolve('en', ['pricing', 'barbershops'])).toBeNull();
  });
});

test('alternatesFor', () => {
  expect(alternatesFor('feature', 'scheduled')).toEqual({
    en: '/en/features/scheduled-announcements',
    es: '/es/funciones/anuncios-programados',
    'x-default': '/en/features/scheduled-announcements',
  });
});

test('every page round-trips through resolve', () => {
  const pages = allPages();
  expect(pages.length).toBe(24);
  for (const locale of locales) {
    for (const p of pages) {
      const path = pathFor(locale, p.key, p.itemId);
      const segs = path.split('/').filter(Boolean).slice(1);
      expect(resolve(locale, segs)).toEqual(p.itemId ? {key: p.key, itemId: p.itemId} : {key: p.key});
    }
  }
});

test('switchLocalePath maps a deep page to its counterpart', () => {
  expect(switchLocalePath('/es/industrias/barberias', 'en')).toBe('/en/industries/barbershops');
  expect(switchLocalePath('/en/features/geopush', 'es')).toBe('/es/funciones/geopush');
  expect(switchLocalePath('/en', 'es')).toBe('/es');
  expect(switchLocalePath('/en/nope', 'es')).toBe('/es');
});

test('signupHref', () => {
  expect(signupHref()).toBe(`${SIGNUP_BASE}/sign-up`);
  expect(signupHref('abc')).toBe(`${SIGNUP_BASE}/sign-up?plan=abc`);
  expect(LOGIN_URL).toBe('https://app.myloyalink.com/sign-in?redirectUrl=/');
});
