'use client';
import {useCallback, useEffect, useRef, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {Phone, StatusBar, WalletTitle} from '@/components/product/Phone';
import {PassCard} from '@/components/product/PassCard';
import {Underline} from '@/components/ui/Underline';
import {useInView} from '@/components/ui/Reveal';
import s from './sections.module.css';

const STEP_MS = 450; // constant cadence: no extra pause at 8 or 9
const VISITS = {
  en: [['Latte', 'Mon'], ['Croissant', 'Tue'], ['Cappuccino', 'Thu'], ['Iced latte', 'Sat'], ['Flat white', 'Mon'], ['Chai', 'Wed'], ['Cold brew', 'Fri'], ['Americano', 'Sat'], ['Mocha', 'Tue'], ['Latte', 'Thu']],
  es: [['Latte', 'lun'], ['Croissant', 'mar'], ['Capuchino', 'jue'], ['Latte frío', 'sáb'], ['Flat white', 'lun'], ['Chai', 'mié'], ['Cold brew', 'vie'], ['Americano', 'sáb'], ['Moca', 'mar'], ['Latte', 'jue']],
} as const;
const RAIN = Array.from({length: 36}, (_, i) => ({left: (i * 37) % 100, delay: (i % 9) * 0.2, h: 50 + ((i * 13) % 80)}));

export function StampStory({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [n, setN] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>(0.45);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const play = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    setN(0);
    timer.current = setInterval(() => setN((x) => {
      if (x >= 9 && timer.current) clearInterval(timer.current);
      return Math.min(10, x + 1);
    }), STEP_MS);
  }, []);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(() => (reduce ? setN(10) : play()), 0);
    return () => { clearTimeout(id); if (timer.current) clearInterval(timer.current); };
  }, [inView, play]);

  const done = n >= 10;
  const visible = VISITS[locale].slice(Math.max(0, Math.min(n, 10) - 5), Math.max(5, Math.min(n, 10)));
  const offset = Math.max(0, Math.min(n, 10) - 5);

  return (
    <section className={s.story} data-stamp-story>
      <div className={`${s.rain} ${done ? s.rainGo : ''}`} aria-hidden="true">{RAIN.map((r, i) => <i key={i} style={{left: `${r.left}%`, animationDelay: `${r.delay}s`, height: r.h}} />)}</div>
      <div className={`wrap ${s.storyGrid}`}>
        <div>
          <h2 className={s.h2dark}>{t.sH} <Underline color="var(--color-gold-ink)">{t.sA}</Underline></h2>
          <p className={s.leadDark}>{t.sLead}</p>
        </div>
        <div className={s.center} ref={ref}>
          <Phone island={n === 9 ? t.oneMore : null} islandBig={n === 9}>
            <StatusBar /><WalletTitle />
            <PassCard business="Café Luna" colors={['#121B28', '#394D6A']} stampsOn={n} rewardLabel={t.nextReward} reward={t.freeLatte} stampsLabel={t.stamps}
              corner={<span className={s.tagSmall}>{t.coffeeShop}</span>} />
            <span className={s.srOnly} data-stamp-count>{n}</span>
            <div className={`${s.done} ${done ? s.doneOn : ''}`}>
              <img loading="lazy" decoding="async" src="/cartoon/ic-recompensa.svg" alt="" width={90} height={90} />
              <h3>{t.doneH}</h3><p>{t.doneP}</p>
            </div>
          </Phone>
          <button className={s.replay} onClick={play}>{t.replay}</button>
        </div>
        <div>
          <ol className={s.visits}>
            {visible.map(([name, day], j) => {
              const k = offset + j;
              return (
                <li key={k} className={`${k < n ? s.vOn : ''} ${k === n - 1 ? s.vCur : ''}`}>
                  <span className={s.vNum}>{k + 1}</span><span><b>{name}</b><small>{day}</small></span><span className={s.vPlus}>+1</span>
                </li>
              );
            })}
          </ol>
          <div className={s.sum}><span>{t.visits}</span><b>{n}</b></div>
        </div>
      </div>
    </section>
  );
}
