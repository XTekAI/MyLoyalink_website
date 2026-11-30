import type {Metadata} from 'next';
import type {Locale} from './i18n';
import {alternatesFor, pathFor, type PageKey} from './routes';
import {plans} from '@/content/plans';
import type {Faq} from '@/content/types';

export const SITE = 'https://www.myloyalink.com';
/** Date the site content last changed; bump it when copy or pages change. */
export const CONTENT_UPDATED = '2026-11-30';
const abs = (path: string) => `${SITE}${path}`;
const ogLocale: Record<Locale, string> = {en: 'en_US', es: 'es_ES'};

export function buildMetadata(a: {locale: Locale; key: PageKey; itemId?: string; title: string; description: string}): Metadata {
  const url = abs(pathFor(a.locale, a.key, a.itemId));
  const alts = alternatesFor(a.key, a.itemId);
  return {
    title: a.title,
    description: a.description,
    alternates: {
      canonical: url,
      languages: {en: abs(alts.en), es: abs(alts.es), 'x-default': abs(alts['x-default'])},
    },
    openGraph: {type: 'website', siteName: 'MyLoyalink', locale: ogLocale[a.locale], url, title: a.title, description: a.description},
    twitter: {card: 'summary_large_image', site: '@MyLoyalink', title: a.title, description: a.description},
  };
}

export function orgLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE}/#org`,
    name: 'MyLoyalink',
    url: SITE,
    logo: abs('/brand/logo.png'),
    email: 'info@myloyalink.com',
    telephone: '+1-609-912-6800',
    sameAs: [
      'https://x.com/MyLoyalink',
      'https://www.facebook.com/people/My-Loyalink/61590445751640/',
      'https://www.linkedin.com/in/my-loyalink-231205415/',
      'https://www.instagram.com/myloyalink/',
      'https://www.instagram.com/myloyalink_es/',
    ],
  };
}

export function websiteLd(locale: Locale) {
  return {'@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE}/#website`, url: abs(`/${locale}`), name: 'MyLoyalink', inLanguage: locale, publisher: {'@id': `${SITE}/#org`}};
}

export function softwareLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'MyLoyalink',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'iOS, Android, Web',
    inLanguage: locale,
    url: abs(`/${locale}`),
    publisher: {'@id': `${SITE}/#org`},
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price.replace('$', ''),
      priceCurrency: 'USD',
      url: abs(pathFor(locale, 'pricing')),
    })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
  };
}

export function breadcrumbLd(items: {name: string; path: string}[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({'@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path)})),
  };
}
