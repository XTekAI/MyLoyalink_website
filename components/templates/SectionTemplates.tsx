import {readFileSync} from 'node:fs';
import path from 'node:path';
import type {Locale} from '@/lib/i18n';
import {pathFor, type PageKey} from '@/lib/routes';
import {Markdown, markdownHeadings} from '@/lib/md';
import Link from 'next/link';
import {ui} from '@/content/ui';
import {homeFaq, sectionPages} from '@/content/pages';
import {getAllFaqs, getFaqGroups} from '@/content/faq';
import {faqLd} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';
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
  const groups = getFaqGroups(locale);
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, 'faq')}>
        <nav className={s.faqTopics} aria-label={locale === 'es' ? 'Temas de preguntas frecuentes' : 'Frequently asked question topics'}>
          {groups.map(group => <a key={group.id} href={`#faq-${group.id}`}>{group.title}</a>)}
        </nav>
        <div className={s.faqHelp}>
          <Link href={pathFor(locale, 'pricing')}>{ui[locale].nPricing}</Link>
          <Link href={pathFor(locale, 'how')}>{ui[locale].nHow}</Link>
          <Link href={pathFor(locale, 'privacy')}>{sectionPages.privacy.h1[locale]}</Link>
        </div>
      </PageHero>
      {groups.map(group => <Faq key={group.id} locale={locale} faqs={group.faqs} title={group.title} id={`faq-${group.id}`} compact structuredData={false} />)}
      <JsonLd data={faqLd(getAllFaqs(locale))} />
      <FinalCta locale={locale} />
    </>
  );
}

function readMd(name: string, locale: Locale) {
  return readFileSync(path.join(process.cwd(), 'content', 'legal', `${name}.${locale}.md`), 'utf8');
}

export function ProsePage({locale, pageKey, file, art}: {locale: Locale; pageKey: 'about' | 'privacy' | 'terms' | 'cookies'; file: string; art?: React.ReactNode}) {
  const p = sectionPages[pageKey];
  const source = readMd(file, locale);
  if (pageKey !== 'about') {
    const headings = markdownHeadings(source);
    const contents = <ul>{headings.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>;
    return (
      <section className={s.legalPage}>
        <header className={s.legalHeader}>
          <nav className={s.legalCrumbs} aria-label={locale === 'es' ? 'Ruta de navegación' : 'Breadcrumb'}>
            <Link href={pathFor(locale, 'home')}>{locale === 'es' ? 'Inicio' : 'Home'}</Link><span aria-hidden="true">/</span><span>{locale === 'es' ? 'Legal' : 'Legal'}</span>
          </nav>
          <span className={s.legalKicker}>{locale === 'es' ? 'Información legal' : 'Legal information'}</span>
          <h1>{p.h1[locale]}</h1>
        </header>
        <div className={s.legalGrid}>
          <aside className={s.legalToc}>
            <nav aria-label={locale === 'es' ? 'En esta página' : 'On this page'}><h2>{locale === 'es' ? 'En esta página' : 'On this page'}</h2>{contents}</nav>
            <div className={s.legalRelated}>
              {(['privacy', 'terms', 'cookies'] as const).filter(key => key !== pageKey).map(key => <Link key={key} href={pathFor(locale, key)}>{sectionPages[key].h1[locale]}</Link>)}
            </div>
          </aside>
          <div>
            <details className={s.legalMobileToc}><summary>{locale === 'es' ? 'En esta página' : 'On this page'}</summary><nav>{contents}</nav></details>
            <article className={s.prose}><Markdown source={source} /></article>
          </div>
        </div>
      </section>
    );
  }
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={crumbsFor(locale, pageKey)} art={art} />
      <section className={s.paper}>
        <article className={s.prose}><Markdown source={source} /></article>
      </section>
      {pageKey === 'about' && <FinalCta locale={locale} />}
    </>
  );
}
