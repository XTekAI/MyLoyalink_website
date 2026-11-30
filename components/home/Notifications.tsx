import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {ui} from '@/content/ui';
import {Notification} from '@/components/product/Notification';
import {Phone, LockClock} from '@/components/product/Phone';
import {Underline} from '@/components/ui/Underline';
import {Reveal} from '@/components/ui/Reveal';
import s from './sections.module.css';

export function Notifications({locale}: {locale: Locale}) {
  const t = ui[locale];
  const kinds = [
    {label: t.k1, href: pathFor(locale, 'feature', 'automated'), on: true},
    {label: t.k2, href: pathFor(locale, 'feature', 'geopush')},
    {label: t.k3, href: pathFor(locale, 'feature', 'scheduled')},
  ];
  return (
    <section className={s.auto} id="notifications">
      <div className="wrap">
        <h2 className={s.h2}>{t.aH} <Underline>{t.aA}</Underline></h2>
        <p className={s.lead}>{t.aLead}</p>
        <div className={s.kinds}>
          {kinds.map((k) => <Link key={k.href} href={k.href} data-kind className={`${s.kind} ${k.on ? s.kindOn : ''}`}>{k.label}</Link>)}
        </div>
        <div className={s.bento}>
          <Reveal className={`${s.card} ${s.c1}`}>
            <span className={s.newTag}>{t.isNew}</span>
            <img loading="lazy" decoding="async" src="/cartoon/ic-cumpleanos.svg" alt="" width={78} height={78} />
            <h3>{t.a1h}</h3><p>{t.a1p}</p>
            <div className={s.mini}>
              <Phone lock className={s.miniPhone}>
                <LockClock date="" />
                <Notification app="Bella Vita" time={t.now} icon="cumpleanos" text={t.a1n} className={s.miniNote} />
              </Phone>
            </div>
          </Reveal>
          <Reveal className={`${s.card} ${s.c2}`} delay={80}>
            <span className={s.newTag}>{t.isNew}</span>
            <img loading="lazy" decoding="async" src="/cartoon/ic-aniversario.svg" alt="" width={78} height={78} />
            <h3>{t.a2h}</h3><p>{t.a2p}</p>
            <Notification app="Fade & Co." time={t.now} icon="aniversario" text={t.a2n} className={s.cardNote} />
          </Reveal>
          <Reveal className={`${s.card} ${s.c3}`} delay={160}>
            <span className={s.newTag}>{t.isNew}</span>
            <img loading="lazy" decoding="async" src="/cartoon/ic-inactividad.svg" alt="" width={78} height={78} />
            <h3>{t.a3h}</h3><p>{t.a3p}</p>
            <Notification app="Café Luna" time={t.now} icon="inactividad" text={t.a3n} className={s.cardNote} />
          </Reveal>
          <Reveal className={`${s.card} ${s.c4}`} delay={240}>
            <span className={s.newTag}>{t.isNew}</span>
            <img loading="lazy" decoding="async" src="/cartoon/ic-recompensa.svg" alt="" width={78} height={78} />
            <h3>{t.a4h}</h3><p>{t.a4p}</p>
            <div className={s.row}>
              <div className={s.meter} aria-hidden="true">{Array.from({length: 10}, (_, i) => <i key={i} className={i < 9 ? s.mOn : ''} />)}</div>
              <Notification app="Shine Mobile Detailing" time={t.now} icon="recompensa" text={t.a4n} className={s.cardNote} />
            </div>
          </Reveal>
        </div>
        <p className={s.planNote}>{t.planNote}</p>
      </div>
    </section>
  );
}
