import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {breadcrumbLd} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';
import {ui} from '@/content/ui';
import s from './templates.module.css';

export type Crumb = {name: string; path: string};

/** Breadcrumb trail (visible + BreadcrumbList JSON-LD). */
export function Breadcrumbs({items}: {items: Crumb[]}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={s.crumbs}>
        {items.map((c, i) => (
          <span key={c.path}>
            {i < items.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            {i < items.length - 1 && <span aria-hidden="true"> / </span>}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}

/** Page hero: one H1 with the page keyword, intro and an illustration slot. */
export function PageHero({h1, intro, art, children, crumbs}: {h1: string; intro: string; art?: React.ReactNode; children?: React.ReactNode; crumbs: Crumb[]}) {
  return (
    <section className={s.hero}>
      <div className={`wrap ${s.heroGrid} ${art ? '' : s.heroSolo}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className={s.h1}>{h1}</h1>
          {intro && <p className={s.intro}>{intro}</p>}
          {children}
        </div>
        {art && <div className={s.art}>{art}</div>}
      </div>
    </section>
  );
}

export function homeCrumb(locale: Locale): Crumb {
  return {name: ui[locale].home, path: `/${locale}`};
}
