export type Locale = 'en' | 'es';

export const locales: Locale[] = ['en', 'es'];
export const defaultLocale: Locale = 'en';

export function isLocale(x: string): x is Locale {
  return (locales as string[]).includes(x);
}

export type L<T> = Record<Locale, T>;
