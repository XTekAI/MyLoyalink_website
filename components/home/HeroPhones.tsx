'use client';
import {useEffect, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {Phone, StatusBar, WalletTitle, LockClock} from '@/components/product/Phone';
import {PassCard} from '@/components/product/PassCard';
import {Notification} from '@/components/product/Notification';
import s from './hero.module.css';

const CONFETTI = Array.from({length: 22}, (_, i) => {
  const a = (i / 22) * Math.PI * 2;
  const r = 90 + (i % 5) * 18;
  return {x: Math.cos(a) * r, y: Math.sin(a) * r, gold: i % 3 !== 0};
});

export function HeroPhones({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const a = setTimeout(() => setReady(true), 120);
    if (reduce) { const b = setTimeout(() => setOpened(true), 0); return () => { clearTimeout(a); clearTimeout(b); }; }
    let timers: ReturnType<typeof setTimeout>[] = [];
    const loop = () => {
      setOpened(true);
      timers.push(setTimeout(() => setOpened(false), 6500));
      timers.push(setTimeout(loop, 8200));
    };
    timers.push(setTimeout(loop, 1700));
    return () => { clearTimeout(a); timers.forEach(clearTimeout); timers = []; };
  }, []);

  return (
    <div className={`${s.fan} ${ready ? '' : s.pre}`}>
      <Phone className={`${s.ph} ${s.p1ph}`} style={{}} >
        <span data-hero-phone className={s.marker} />
        <StatusBar /><WalletTitle />
        <PassCard business="Fade & Co." stampsOn={8} rewardLabel={t.member} reward="Mateo R." stampsLabel={t.stamps} corner={<span className={s.tag}>{t.barbershop}</span>} />
      </Phone>

      <Phone className={`${s.ph} ${s.p2ph} ${opened ? s.opened : ''}`}>
        <span data-hero-phone className={s.marker} />
        <div className={s.reward}>
          <div className={s.coin}><img src="/cartoon/ic-recompensa.svg" alt="" width={96} height={96} /></div>
          <h2 className={s.rewardH}>{t.giftTitle}</h2>
          <p>{t.giftSub}</p>
        </div>
        <div className={s.wrapGift} aria-hidden="true">
          <div className={s.ribV} /><div className={s.ribH} />
          <svg className={s.bow} viewBox="0 0 150 80"><g fill="none" stroke="#F8D237" strokeWidth="14" strokeLinecap="round"><path d="M75 44 C 40 10, 6 14, 14 40 C 20 58, 52 52, 75 44" /><path d="M75 44 C 110 10, 144 14, 136 40 C 130 58, 98 52, 75 44" /></g><circle cx="75" cy="44" r="13" fill="#D79005" /><circle cx="75" cy="44" r="6" fill="#121B28" /></svg>
        </div>
        <div aria-hidden="true">
          {CONFETTI.map((c, i) => <i key={i} className={s.conf} style={{'--x': `${c.x}px`, '--y': `${c.y}px`, background: c.gold ? '#F2B006' : '#fff'} as React.CSSProperties} />)}
        </div>
      </Phone>

      <Phone lock className={`${s.ph} ${s.p3ph}`}>
        <span data-hero-phone className={s.marker} />
        <LockClock date={t.lockDate} />
        <div className={s.lockNotes}>
          <Notification app="Luna Nails" time={t.now} icon="cumpleanos" text={t.heroN1} animate show={opened} />
          <Notification app="Fade & Co." time="2h" icon="recompensa" text={t.heroN2} animate show={opened} style={{transitionDelay: '.5s'}} />
        </div>
      </Phone>
    </div>
  );
}
