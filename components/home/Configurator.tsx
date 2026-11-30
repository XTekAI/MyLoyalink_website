'use client';
import {useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {industries} from '@/content/industries';
import {signupHref} from '@/lib/links';
import {Phone, StatusBar, WalletTitle} from '@/components/product/Phone';
import {PassCard} from '@/components/product/PassCard';
import {Button} from '@/components/ui/Button';
import {Underline} from '@/components/ui/Underline';
import s from './sections.module.css';

const COLORS: [string, string][] = [['#121B28', '#394D6A'], ['#5B1530', '#B23A64'], ['#0E3B2C', '#2E8A62'], ['#2B1A56', '#6A48C8'], ['#0B2F52', '#2A79B8'], ['#3A2205', '#B06C0B']];

export function Configurator({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [name, setName] = useState('Bella Vita Salon');
  const [ind, setInd] = useState(1);
  const [col, setCol] = useState(0);
  const i = industries[ind];
  return (
    <section className={s.config} id="configurator">
      <div className={`wrap ${s.configGrid}`}>
        <div>
          <h2 className={s.h2dark}>{t.cfH} <Underline color="var(--color-navy)">MyLoyalink.</Underline></h2>
          <p className={s.cfLead}>{t.cfLead}</p>
          <label className={s.fl} htmlFor={`bn-${locale}`}>{t.cfName}</label>
          <input id={`bn-${locale}`} className={s.inp} value={name} maxLength={22} onChange={(e) => setName(e.target.value)} />
          <span className={s.fl} style={{marginTop: 22}}>{t.cfInd}</span>
          <div className={s.chips}>
            {industries.map((x, k) => (
              <button key={x.id} className={`${s.chip} ${k === ind ? s.chipOn : ''}`} onClick={() => setInd(k)} aria-pressed={k === ind}>
                <img loading="lazy" decoding="async" src={`/cartoon/negocio-${x.demo.storefront}.svg`} alt="" width={34} height={34} />{x.name[locale]}
              </button>
            ))}
          </div>
          <span className={s.fl}>{t.cfColor}</span>
          <div className={s.sws}>
            {COLORS.map((c, k) => (
              <button key={c[0]} aria-label={`${t.cfColor} ${k + 1}`} aria-pressed={k === col} className={`${s.sw} ${k === col ? s.swOn : ''}`}
                style={{background: `linear-gradient(140deg, ${c[1]}, ${c[0]})`}} onClick={() => setCol(k)} />
            ))}
          </div>
          <Button href={signupHref()} variant="navy" arrow>{t.ctaTrial}</Button>
        </div>
        <div className={s.configPhone}>
          <Phone>
            <StatusBar /><WalletTitle />
            <PassCard business={name || t.cfDefault} colors={COLORS[col]} stampsOn={i.demo.stampsOn} total={i.setup[locale].stamps} rewardLabel={t.nextReward} reward={i.setup[locale].reward} stampsLabel={t.stamps} />
          </Phone>
        </div>
      </div>
    </section>
  );
}
