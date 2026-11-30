import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {plans} from '@/content/plans';
import type {Faq as FaqItem} from '@/content/types';
import {signupHref} from '@/lib/links';
import {faqLd} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';
import {Button} from '@/components/ui/Button';
import {Underline} from '@/components/ui/Underline';
import {Notification} from '@/components/product/Notification';
import s from './sections.module.css';

export function HowItWorks({locale, headingLevel = 2}: {locale: Locale; headingLevel?: 2 | 3}) {
  const t = ui[locale];
  const H = `h${headingLevel}` as 'h2';
  const steps = [
    {icon: 'wallet', h: t.hw1h, p: t.hw1p},
    {icon: 'qr', h: t.hw2h, p: t.hw2p},
    {icon: 'sellos', h: t.hw3h, p: t.hw3p},
  ];
  return (
    <section className={s.how} id="how">
      <div className="wrap">
        <H className={`${s.h2} ${s.centerText}`}>{t.hwH} <Underline>{t.hwA}</Underline></H>
        <ol className={s.path}>
          <svg className={s.trail} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 180 -10, 320 90, 500 40 S 820 -10, 1000 40" /></svg>
          {steps.map((st) => (
            <li key={st.icon} className={s.step} data-how-step>
              <img loading="lazy" decoding="async" src={`/cartoon/ic-${st.icon}.svg`} alt="" width={96} height={96} />
              <div><h3>{st.h}</h3><p>{st.p}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GeoPush({locale}: {locale: Locale}) {
  const t = ui[locale];
  return (
    <section className={s.geo}>
      <div className={`wrap ${s.geoGrid}`}>
        <div>
          <h2 className={s.h2dark}>{t.geoH}</h2>
          <p className={s.leadDark}>{t.geoP}</p>
        </div>
        <div className={s.map} aria-hidden="true">
          <i className={s.blk} style={{left: 180, top: 150, width: 90, height: 70}} />
          <i className={s.blk} style={{left: 330, top: 250, width: 110, height: 80}} />
          <i className={s.blk} style={{left: 60, top: 40, width: 120, height: 60}} />
          <span className={s.rp} /><span className={s.rp} style={{animationDelay: '1s'}} /><span className={s.rp} style={{animationDelay: '2s'}} />
          <img loading="lazy" decoding="async" className={s.pin} src="/cartoon/ic-geopush.svg" alt="" width={96} height={96} />
          <span className={s.walker} />
          <Notification app="Fade & Co." time={t.now} icon="geopush" text={t.geoN} className={s.geoNote} />
        </div>
      </div>
    </section>
  );
}

export function Pricing({locale, headingLevel = 2}: {locale: Locale; headingLevel?: 1 | 2}) {
  const t = ui[locale];
  const H = `h${headingLevel}` as 'h2';
  const PlanHeading = headingLevel === 1 ? 'h2' : 'h3';
  return (
    <section className={s.pricing} id="pricing">
      <div className="wrap">
        {headingLevel === 2 && <H className={`${s.h2} ${s.centerText}`}>{t.pH} <Underline>{t.pA}</Underline></H>}
        <p className={`${s.lead} ${s.centerText}`}>{t.pLead}</p>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.id} data-plan className={`${s.plan} ${p.popular ? s.pop : ''}`}>
              {p.popular && <span className={s.popTag}>{t.popular}</span>}
              <PlanHeading>{p.name}</PlanHeading>
              <div className={s.price}>{p.price.replace('.00', '')}<small>{t.perMonth}</small></div>
              <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <Button href={signupHref(p.id)} variant={p.popular ? 'navy' : 'gold'} arrow className={s.planBtn}>{t.getStarted}</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({locale, faqs, title, id = 'faq', compact = false, structuredData = true}: {locale: Locale; faqs: FaqItem[]; title?: string; id?: string; compact?: boolean; structuredData?: boolean}) {
  const t = ui[locale];
  return (
    <section className={`${s.faq} ${compact ? s.faqCompact : ''}`} id={id}>
      <div className={`wrap ${s.faqGrid}`}>
        <h2 className={s.h2dark}>{title ?? t.fqH}</h2>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className={s.det}>
              <summary><h3>{f.q}</h3></summary>
              <p data-faq-answer>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      {structuredData && <JsonLd data={faqLd(faqs)} />}
    </section>
  );
}

export function FinalCta({locale}: {locale: Locale}) {
  const t = ui[locale];
  return (
    <section className={s.final}>
      <div className={s.fin}>
        <svg viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="600" cy="250" rx="560" ry="200" fill="none" stroke="rgba(18,27,40,.12)" strokeWidth="1.5" /><ellipse cx="600" cy="250" rx="380" ry="300" fill="none" stroke="rgba(18,27,40,.08)" strokeWidth="1.5" transform="rotate(-14 600 250)" /><circle cx="1150" cy="200" r="12" fill="#121B28" /><circle cx="90" cy="320" r="8" fill="#fff" /></svg>
        <img loading="lazy" decoding="async" className={s.finOrbi} src="/cartoon/orbi-telefono.svg" alt="" width={170} height={255} />
        <h2>{t.fH}</h2>
        <p>{t.fP}</p>
        <Button href={signupHref()} variant="navy" arrow>{t.ctaTrial}</Button>
      </div>
    </section>
  );
}
