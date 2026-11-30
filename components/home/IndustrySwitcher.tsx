'use client';
import Link from 'next/link';
import {useEffect, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {ui} from '@/content/ui';
import {industries} from '@/content/industries';
import {PassCard} from '@/components/product/PassCard';
import {Notification} from '@/components/product/Notification';
import {Underline} from '@/components/ui/Underline';
import s from './industries.module.css';

const ICON: Record<string, string> = {birthday: 'cumpleanos', anniversary: 'aniversario', inactive: 'inactividad', nearReward: 'recompensa', geopush: 'geopush', scheduled: 'notificacion'};

export function IndustrySwitcher({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => { setI((x) => (x + 1) % industries.length); setTick((n) => n + 1); }, 3800);
    return () => clearInterval(id);
  }, [auto]);

  const ind = industries[i];
  const note = ind.notifications[locale][0];
  const pick = (k: number) => { setAuto(false); setI(k); setTick((n) => n + 1); };

  return (
    <section className={s.section} id="industries">
      <div className="wrap">
        <h2 className={s.h2}>{t.indH} <Underline>{t.indA}</Underline></h2>
        <div className={s.tabs} role="tablist" aria-label={t.nIndustries}>
          {industries.map((x, k) => (
            <button key={x.id} role="tab" aria-selected={k === i} data-industry-tab={x.id} className={`${s.tab} ${k === i ? s.tabOn : ''}`} onClick={() => pick(k)}>
              <span className={s.thumb}><img loading="lazy" decoding="async" src={`/cartoon/negocio-${x.demo.storefront}.svg`} alt="" width={134} height={134} /></span>
              {x.name[locale]}
            </button>
          ))}
        </div>
        <div className={s.shell}>
          <div className={s.core}>
            <div key={`p${tick}`} className={`${s.passWrap} ${s.swap}`}>
              <PassCard business={ind.demo.business} colors={ind.demo.colors} stampsOn={ind.demo.stampsOn} total={ind.setup[locale].stamps} rewardLabel={t.nextReward} reward={ind.setup[locale].reward} stampsLabel={t.stamps} className={s.pass} />
              <img loading="lazy" decoding="async" className={s.owner} src={`/cartoon/${ind.demo.owner}-saluda.svg`} alt="" width={190} height={285} />
            </div>
            <div key={`t${tick}`} className={`${s.text} ${s.swap}`}>
              <h3>{ind.name[locale]}</h3>
              <p>{ind.intro[locale]}</p>
              <Notification app={ind.demo.business} time={t.now} icon={ICON[note.kind]} text={note.text} className={s.note} />
              <Link data-industry-link href={pathFor(locale, 'industry', ind.id)} className={s.link}>{ind.keyword[locale].replace(/^./, (c) => c.toUpperCase())}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
