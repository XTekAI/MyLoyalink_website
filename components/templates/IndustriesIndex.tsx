import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {ui} from '@/content/ui';
import {industries} from '@/content/industries';
import {sectionPages} from '@/content/pages';
import {FinalCta} from '@/components/home/StaticSections';
import {PageHero, homeCrumb} from './PageParts';
import s from './templates.module.css';

export function IndustriesIndex({locale}: {locale: Locale}) {
  const t = ui[locale];
  const p = sectionPages.industries;
  return (
    <>
      <PageHero h1={p.h1[locale]} intro={p.intro[locale]} crumbs={[homeCrumb(locale), {name: t.nIndustries, path: pathFor(locale, 'industries')}]}
        art={<img loading="lazy" decoding="async" src="/cartoon/esc-muestra-clientes.svg" alt="" width={360} height={540} className={s.sceneArt} />} />
      <section className={s.paper}>
        <div className={`wrap ${s.cardGrid}`}>
          {industries.map((i) => (
            <Link key={i.id} href={pathFor(locale, 'industry', i.id)} className={s.bigCard}>
              <img loading="lazy" decoding="async" src={`/cartoon/negocio-${i.demo.storefront}.svg`} alt="" width={600} height={600} />
              <div>
                <h2>{i.name[locale]}</h2>
                <p>{i.description[locale]}</p>
                <span className={s.more}>{t.learnMore}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <FinalCta locale={locale} />
    </>
  );
}
