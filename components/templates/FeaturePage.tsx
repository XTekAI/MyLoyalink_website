import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {signupHref} from '@/lib/links';
import {ui} from '@/content/ui';
import {features, featureById} from '@/content/features';
import {industries} from '@/content/industries';
import {sectionPages} from '@/content/pages';
import type {FeatureId} from '@/content/slugs';
import {Button} from '@/components/ui/Button';
import {Phone, StatusBar, WalletTitle, LockClock} from '@/components/product/Phone';
import {PassCard} from '@/components/product/PassCard';
import {Notification} from '@/components/product/Notification';
import {Faq, FinalCta, GeoPush, Pricing} from '@/components/home/StaticSections';
import {ScheduleComposer} from '@/components/home/ScheduleComposer';
import {StampStory} from '@/components/home/StampStory';
import {PageHero, homeCrumb} from './PageParts';
import s from './templates.module.css';

function HeroArt({locale, id, icon}: {locale: Locale; id: FeatureId; icon: string}) {
  const t = ui[locale];
  if (id === 'wallet') {
    return (
      <Phone>
        <StatusBar /><WalletTitle />
        <PassCard business="Café Luna" colors={['#3A2205', '#B06C0B']} stampsOn={7} rewardLabel={t.nextReward} reward={t.freeLatte} stampsLabel={t.stamps} />
        <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18}}>
          <img loading="lazy" decoding="async" src="/brand/apple-wallet.svg" alt="Apple Wallet" width={34} height={30} />
          <img loading="lazy" decoding="async" src="/brand/google-wallet.svg" alt="Google Wallet" width={34} height={30} />
        </div>
      </Phone>
    );
  }
  if (id === 'automated') {
    return (
      <Phone lock>
        <LockClock date={t.lockDate} />
        <div style={{display: 'grid', gap: 9, padding: '22px 10px 0'}}>
          <Notification app="Bella Vita" time={t.now} icon="cumpleanos" text={t.a1n} />
          <Notification app="Fade & Co." time="1h" icon="aniversario" text={t.a2n} />
          <Notification app="Café Luna" time="3h" icon="inactividad" text={t.a3n} />
        </div>
      </Phone>
    );
  }
  if (id === 'multilocation') {
    return (
      <div className={s.related} style={{flexWrap: 'wrap', justifyContent: 'center', overflow: 'visible'}}>
        {industries.slice(0, 4).map((i) => <img loading="lazy" decoding="async" key={i.id} src={`/cartoon/negocio-${i.demo.storefront}.svg`} alt="" width={150} height={150} style={{borderRadius: 18, border: '3px solid #14161C'}} />)}
      </div>
    );
  }
  return <img loading="lazy" decoding="async" className={s.featIcon} src={`/cartoon/ic-${icon}.svg`} alt="" width={260} height={260} />;
}

function Demo({locale, id}: {locale: Locale; id: FeatureId}) {
  if (id === 'scheduled') return <ScheduleComposer locale={locale} />;
  if (id === 'geopush') return <GeoPush locale={locale} />;
  if (id === 'stamps') return <StampStory locale={locale} />;
  return null;
}

export function FeaturePage({locale, id}: {locale: Locale; id: FeatureId}) {
  const t = ui[locale];
  const f = featureById[id];
  const crumbs = [homeCrumb(locale), {name: t.nFeatures, path: pathFor(locale, 'features')}, {name: f.name[locale], path: pathFor(locale, 'feature', id)}];
  return (
    <>
      <PageHero h1={f.h1[locale]} intro={f.intro[locale]} crumbs={crumbs} art={<HeroArt locale={locale} id={id} icon={f.icon} />}>
        <div className={s.ctaRow}>
          <Button href={signupHref()} variant="gold" arrow>{t.ctaTrial}</Button>
          <Link href={pathFor(locale, 'pricing')} className={s.textLink}>{t.nPricing}</Link>
        </div>
      </PageHero>
      <section className={s.paper}>
        <div className="wrap">
          <ul className={s.bullets}>{f.bullets[locale].map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      </section>
      <Demo locale={locale} id={id} />
      <Pricing locale={locale} />
      <Faq locale={locale} faqs={f.faqs[locale]} title={t.faqH} />
      <section className={s.navySec}>
        <div className="wrap">
          <h2 className={s.h2}>{t.related}</h2>
          <div className={s.related}>
            {features.filter((x) => x.id !== id).map((o) => (
              <Link key={o.id} href={pathFor(locale, 'feature', o.id)} className={s.relCard}>
                <img loading="lazy" decoding="async" src={`/cartoon/ic-${o.icon}.svg`} alt="" width={96} height={96} style={{border: 0, width: 96, height: 96}} />
                <span>{o.name[locale]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta locale={locale} />
    </>
  );
}

export function FeaturesIndex({locale}: {locale: Locale}) {
  const t = ui[locale];
  return (
    <>
      <PageHero h1={sectionPages.features.h1[locale]} intro={sectionPages.features.intro[locale]}
        crumbs={[homeCrumb(locale), {name: t.nFeatures, path: pathFor(locale, 'features')}]}
        art={<img loading="lazy" decoding="async" className={s.featIcon} src="/cartoon/orbi-telefono.svg" alt="" width={260} height={390} style={{height: 'auto'}} />} />
      <section className={s.paper}>
        <div className={`wrap ${s.cardGrid}`}>
          {features.map((f) => (
            <Link key={f.id} href={pathFor(locale, 'feature', f.id)} className={s.bigCard}>
              <img loading="lazy" decoding="async" src={`/cartoon/ic-${f.icon}.svg`} alt="" width={180} height={180} style={{border: 0}} />
              <div>
                <h2>{f.name[locale]}</h2>
                <p>{f.description[locale]}</p>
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
