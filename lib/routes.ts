import {locales, type L, type Locale} from './i18n';
import {featureIds, featureSlugs, industryIds, industrySlugs} from '@/content/slugs';

export type PageKey =
  | 'home' | 'pricing' | 'how' | 'faq' | 'about'
  | 'features' | 'feature' | 'industries' | 'industry'
  | 'privacy' | 'terms' | 'cookies';

type SectionKey = Exclude<PageKey, 'home' | 'feature' | 'industry'>;

const sectionSlugs: Record<SectionKey, L<string>> = {
  pricing: {en: 'pricing', es: 'precios'},
  how: {en: 'how-it-works', es: 'como-funciona'},
  faq: {en: 'faq', es: 'preguntas-frecuentes'},
  about: {en: 'about', es: 'nosotros'},
  features: {en: 'features', es: 'funciones'},
  industries: {en: 'industries', es: 'industrias'},
  privacy: {en: 'privacy-policy', es: 'politica-de-privacidad'},
  terms: {en: 'terms-of-service', es: 'terminos-de-servicio'},
  cookies: {en: 'cookie-policy', es: 'politica-de-cookies'},
};

/** Item pages live under a list section. */
const itemSection = {industry: 'industries', feature: 'features'} as const;
const itemSlugs = {
  industry: industrySlugs as Record<string, L<string>>,
  feature: featureSlugs as Record<string, L<string>>,
};

export type Route = {key: PageKey; itemId?: string};

export function pathFor(locale: Locale, key: PageKey, itemId?: string): string {
  if (key === 'home') return `/${locale}`;
  if (key === 'industry' || key === 'feature') {
    const slug = itemId && itemSlugs[key][itemId]?.[locale];
    if (!slug) throw new Error(`Unknown ${key} item: ${itemId}`);
    return `/${locale}/${sectionSlugs[itemSection[key]][locale]}/${slug}`;
  }
  return `/${locale}/${sectionSlugs[key][locale]}`;
}

export function resolve(locale: Locale, segments: string[]): Route | null {
  if (segments.length === 0) return {key: 'home'};
  const [section, item, ...rest] = segments;
  if (rest.length) return null;
  const key = (Object.keys(sectionSlugs) as SectionKey[]).find((k) => sectionSlugs[k][locale] === section);
  if (!key) return null;
  if (item === undefined) return {key};
  const itemKey = key === 'industries' ? 'industry' : key === 'features' ? 'feature' : null;
  if (!itemKey) return null;
  const itemId = Object.keys(itemSlugs[itemKey]).find((id) => itemSlugs[itemKey][id][locale] === item);
  return itemId ? {key: itemKey, itemId} : null;
}

export function alternatesFor(key: PageKey, itemId?: string): Record<Locale | 'x-default', string> {
  const out = {} as Record<Locale | 'x-default', string>;
  for (const l of locales) out[l] = pathFor(l, key, itemId);
  out['x-default'] = out.en;
  return out;
}

/** Counterpart of `pathname` in another locale; falls back to that locale's home. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const [first, ...segs] = pathname.split('/').filter(Boolean);
  const from = locales.find((l) => l === first);
  const route = from ? resolve(from, segs) : null;
  return route ? pathFor(target, route.key, route.itemId) : pathFor(target, 'home');
}

export function allPages(): Route[] {
  return [
    {key: 'home'},
    ...(['pricing', 'how', 'faq', 'about', 'features', 'industries'] as const).map((key) => ({key})),
    ...industryIds.map((itemId) => ({key: 'industry' as const, itemId})),
    ...featureIds.map((itemId) => ({key: 'feature' as const, itemId})),
    ...(['privacy', 'terms', 'cookies'] as const).map((key) => ({key})),
  ];
}
