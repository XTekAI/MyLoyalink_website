'use client';
import {useEffect, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {Phone, LockClock} from '@/components/product/Phone';
import {Notification} from '@/components/product/Notification';
import {Underline} from '@/components/ui/Underline';
import {useInView} from '@/components/ui/Reveal';
import s from './sections.module.css';

const MAX = 110;
const PRESETS = {
  en: [['Slow Tuesday', 'Slow Tuesday at Café Ana: 2 for 1 lattes until 6 pm. Show your card!'], ['Happy hour', 'Happy hour from 4 to 6: any pastry for $1 with your coffee.'], ['New on the menu', 'New pumpkin latte is here. Your first one earns a double stamp.']],
  es: [['Martes flojo', 'Martes en Café Ana: lattes 2x1 hasta las 6 pm. ¡Muestra tu tarjeta!'], ['Happy hour', 'Happy hour de 4 a 6: cualquier pan dulce a $1 con tu café.'], ['Nuevo en el menú', 'Llegó el latte de calabaza. El primero te da doble sello.']],
} as const;
const WHEN = {
  en: [['Tue 3:00 pm', 'Tuesday', '3:00'], ['Fri 4:00 pm', 'Friday', '4:00'], ['Sat 10:00 am', 'Saturday', '10:00'], ['Now', 'Today', '9:41']],
  es: [['Mar 3:00 pm', 'martes', '3:00'], ['Vie 4:00 pm', 'viernes', '4:00'], ['Sáb 10:00 am', 'sábado', '10:00'], ['Ahora', 'hoy', '9:41']],
} as const;

export function ScheduleComposer({locale, business = 'Café Ana', presetIndex = 0}: {locale: Locale; business?: string; presetIndex?: number}) {
  const t = ui[locale];
  const [p, setP] = useState(presetIndex);
  const [w, setW] = useState(0);
  const [msg, setMsg] = useState<string>(PRESETS[locale][presetIndex][1]);
  const [sent, setSent] = useState<{text: string; when: number} | null>(null);
  const [flash, setFlash] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>(0.4);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setSent({text: PRESETS[locale][presetIndex][1], when: 0}), 400);
    return () => clearTimeout(id);
  }, [inView, locale, presetIndex]);

  const send = () => {
    setFlash(true);
    setTimeout(() => { setSent({text: msg || '...', when: w}); setFlash(false); }, 300);
  };
  const shown = sent ?? {text: '', when: w};
  const [, day, time] = WHEN[locale][sent ? sent.when : w];

  return (
    <section className={s.sched} id="scheduled">
      <div className={`wrap ${s.schedGrid}`}>
        <div>
          <h2 className={s.h2dark}>{t.scH} <Underline color="var(--color-gold-ink)">{t.scA}</Underline></h2>
          <p className={s.leadDark}>{t.scLead}</p>
          <div className={s.composer} data-composer>
            <div className={s.cmpTop}><img loading="lazy" decoding="async" src="/cartoon/ic-notificacion.svg" alt="" width={44} height={44} /><b>{t.scNew}</b></div>
            <div className={s.presets}>
              {PRESETS[locale].map(([label, text], i) => (
                <button key={label} data-preset className={`${s.preset} ${i === p ? s.presetOn : ''}`} onClick={() => { setP(i); setMsg(text); }}>{label}</button>
              ))}
            </div>
            <label className={s.fl} htmlFor={`msg-${locale}`}>{t.scMsg}</label>
            <textarea id={`msg-${locale}`} rows={3} maxLength={MAX} value={msg} onChange={(e) => setMsg(e.target.value)} />
            <div className={s.counter}>{msg.length}/{MAX}</div>
            <span className={s.fl}>{t.scWhen}</span>
            <div className={s.when}>
              {WHEN[locale].map(([label], i) => <button key={label} data-when className={i === w ? s.whenOn : ''} onClick={() => setW(i)}>{label}</button>)}
            </div>
            <button className={s.sendBtn} onClick={send}>
              <span>{t.scBtn}</span>
              <span className={s.sendArrow} aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
            </button>
            <p className={s.cnote}>{t.scNote}</p>
          </div>
        </div>
        <div className={s.schedVis} ref={ref}>
          <img loading="lazy" decoding="async" className={s.sOwner} src="/cartoon/ana-cafe-telefono.svg" alt="" width={220} height={330} />
          <Phone lock className={s.tilt}>
            <LockClock time={time} date={day} />
            <div style={{padding: '24px 10px 0'}} aria-live="polite">
              <Notification app={business} time={t.now} icon="notificacion" text={shown.text} animate show={!!sent && !flash} />
              <span className={s.srOnly} data-scheduled-note>{shown.text}</span>
            </div>
          </Phone>
          <div className={`${s.sBadge} ${sent && !flash ? s.sBadgeOn : ''}`} data-scheduled-badge>
            {t.scDone} <b>{WHEN[locale][sent ? sent.when : w][0]}</b>
          </div>
        </div>
      </div>
    </section>
  );
}
