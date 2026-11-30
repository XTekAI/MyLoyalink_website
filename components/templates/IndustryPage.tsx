import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {signupHref} from '@/lib/links';
import {ui} from '@/content/ui';
import {industries, industryById} from '@/content/industries';
import type {IndustryId} from '@/content/slugs';
import type {NotificationKind} from '@/content/types';
import {Button} from '@/components/ui/Button';
import {PassCard} from '@/components/product/PassCard';
import {Notification} from '@/components/product/Notification';
import {Faq, FinalCta, Pricing} from '@/components/home/StaticSections';
import {ScheduleComposer} from '@/components/home/ScheduleComposer';
import {PageHero, homeCrumb} from './PageParts';
import s from './templates.module.css';

export const KIND_ICON: Record<NotificationKind, string> = {birthday: 'cumpleanos', anniversary: 'aniversario', inactive: 'inactividad', nearReward: 'recompensa', geopush: 'geopush', scheduled: 'notificacion'};
const KIND_LABEL = {birthday: 'kindBirthday', anniversary: 'kindAnniversary', inactive: 'kindInactive', nearReward: 'kindNearReward', geopush: 'kindGeopush', scheduled: 'kindScheduled'} as const;

export function IndustryPage({locale, id}: {locale: Locale; id: IndustryId}) {
  const t = ui[locale];
  const ind = industryById[id];
  const setup = ind.setup[locale];
  const crumbs = [homeCrumb(locale), {name: t.nIndustries, path: pathFor(locale, 'industries')}, {name: ind.name[locale], path: pathFor(locale, 'industry', id)}];
  const others = industries.filter((x) => x.id !== id);

  return (
    <>
      <PageHero h1={ind.h1[locale]} intro={ind.intro[locale]} crumbs={crumbs}
        art={
          <div className={s.indArt}>
            <img fetchPriority="high" className={s.storefront} src={`/cartoon/negocio-${ind.demo.storefront}.svg`} alt="" width={420} height={420} />
            <PassCard className={s.heroPass} business={ind.demo.business} colors={ind.demo.colors} stampsOn={ind.demo.stampsOn} total={setup.stamps} rewardLabel={t.nextReward} reward={setup.reward} stampsLabel={t.stamps} />
          </div>
        }>
        <div className={s.ctaRow}>
          <Button href={signupHref()} variant="gold" arrow>{t.ctaTrial}</Button>
          <Link href={`${pathFor(locale, 'home')}#configurator`} className={s.textLink}>{t.ctaBuild}</Link>
        </div>
      </PageHero>

      <section className={s.paper}>
        <div className={`wrap ${s.split}`}>
          <div>
            <h2 className={s.h2}>{t.painsH}</h2>
            <ul className={s.pains}>{ind.pains[locale].map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className={s.setupCard}>
            <img loading="lazy" decoding="async" src={`/cartoon/${ind.demo.owner}-saluda.svg`} alt="" width={150} height={225} className={s.owner} />
            <div className={s.setupLabel}>{t.typical}</div>
            <div className={s.setupBig}>{setup.stamps} <span>{t.stampsPerCycle}</span></div>
            <div className={s.setupBig}>{setup.reward} <span>{t.reward}</span></div>
          </div>
        </div>
      </section>

      <section className={s.navySec}>
        <div className="wrap">
          <h2 className={s.h2}>{t.useThese} {ind.name[locale].toLowerCase()}</h2>
          <div className={s.noteGrid}>
            {ind.notifications[locale].map((n) => (
              <div key={n.kind} className={s.noteCard}>
                <div className={s.noteKind}><img loading="lazy" decoding="async" src={`/cartoon/ic-${KIND_ICON[n.kind]}.svg`} alt="" width={48} height={48} />{t[KIND_LABEL[n.kind]]}</div>
                <Notification app={ind.demo.business} time={t.now} icon={KIND_ICON[n.kind]} text={n.text} />
              </div>
            ))}
          </div>
          <p className={s.note}>{t.planNote}</p>
        </div>
      </section>

      <ScheduleComposer locale={locale} business={ind.demo.business} />
      <Pricing locale={locale} />
      <Faq locale={locale} faqs={ind.faqs[locale]} title={t.faqH} />

      <section className={s.navySec}>
        <div className="wrap">
          <h2 className={s.h2}>{t.related}</h2>
          <div className={s.related}>
            {others.map((o) => (
              <Link key={o.id} href={pathFor(locale, 'industry', o.id)} className={s.relCard}>
                <img loading="lazy" decoding="async" src={`/cartoon/negocio-${o.demo.storefront}.svg`} alt="" width={120} height={120} />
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
