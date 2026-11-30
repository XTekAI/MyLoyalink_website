import {readFileSync} from 'node:fs';
import path from 'node:path';
import type {Locale} from '@/lib/i18n';
import {pathFor, type PageKey} from '@/lib/routes';
import {Markdown} from '@/lib/md';
import {ui} from '@/content/ui';
import {homeFaq, sectionPages} from '@/content/pages';
import {features} from '@/content/features';
import {Faq, FinalCta, HowItWorks, Pricing} from '@/components/home/StaticSections';
import {Tale} from '@/components/home/Tale';
import {Notifications} from '@/components/home/Notifications';
import {PageHero, homeCrumb} from './PageParts';
import s from './templates.module.css';

type K = keyof typeof sectionPages;
const crumbsFor = (locale: Locale, key: K & PageKey) => [homeCrumb(locale), {name: sectionPages[key].h1[locale], path: pathFor(locale, key)}];

export function PricingPage({locale}: {locale: Locale}) {
  const p = sectionPages.pricing;
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, 'pricing')} />
      <Pricing locale={locale} headingLevel={1} />
      <Faq locale={locale} faqs={homeFaq[locale]} />
      <FinalCta locale={locale} />
    </>
  );
}

export function HowPage({locale}: {locale: Locale}) {
  const p = sectionPages.how;
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, 'how')}
        art={<img loading="lazy" decoding="async" className={s.featIcon} src="/cartoon/lumi-saluda.svg" alt="" width={260} height={390} style={{height: 'auto'}} />} />
      <HowItWorks locale={locale} />
      <Tale locale={locale} />
      <Notifications locale={locale} />
      <FinalCta locale={locale} />
    </>
  );
}

export function FaqPage({locale}: {locale: Locale}) {
  const p = sectionPages.faq;
  const all = [...homeFaq[locale], ...features.map((f) => f.faqs[locale][0])];
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, 'faq')} />
      <Faq locale={locale} faqs={all} title={ui[locale].faqH} />
      <FinalCta locale={locale} />
    </>
  );
}

function readMd(name: string, locale: Locale) {
  return readFileSync(path.join(process.cwd(), 'content', 'legal', `${name}.${locale}.md`), 'utf8');
}

export function ProsePage({locale, pageKey, file, art}: {locale: Locale; pageKey: 'about' | 'privacy' | 'terms' | 'cookies'; file: string; art?: React.ReactNode}) {
  const p = sectionPages[pageKey];
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, pageKey)} art={art} />
      <section className={s.paper}>
        <article className={s.prose}><Markdown source={readMd(file, locale)} /></article>
      </section>
      {pageKey === 'about' && <FinalCta locale={locale} />}
    </>
  );
}
