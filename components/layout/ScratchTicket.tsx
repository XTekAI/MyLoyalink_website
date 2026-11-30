'use client';
import {useCallback, useEffect, useRef, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {signupHref} from '@/lib/links';
import s from './layout.module.css';

const KEY = 'ml-scratch-seen';

export function ScratchTicket({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [open, setOpen] = useState(false);
  const [won, setWon] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);
  const down = useRef(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch {}
    if (seen) return;
    const id = setTimeout(() => setOpen(true), 9000);
    return () => clearTimeout(id);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const c = cv.current;
    if (c) {
      const r = c.getBoundingClientRect();
      c.width = r.width * 2; c.height = r.height * 2;
      const x = c.getContext('2d')!;
      const g = x.createLinearGradient(0, 0, c.width, c.height);
      g.addColorStop(0, '#FBDA5A'); g.addColorStop(.5, '#F2B006'); g.addColorStop(1, '#D79005');
      x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = 'rgba(18,27,40,.18)';
      for (let i = 10; i < c.width; i += 26) for (let j = 10; j < c.height; j += 26) { x.beginPath(); x.arc(i, j, 2.4, 0, 7); x.fill(); }
      x.fillStyle = '#121B28'; x.font = '40px "Matcha", Righteous, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(t.skScratch, c.width / 2, c.height / 2);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, t.skScratch]);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!down.current || won) return;
    const c = cv.current!; const r = c.getBoundingClientRect(); const x = c.getContext('2d')!;
    x.globalCompositeOperation = 'destination-out';
    x.beginPath(); x.arc((e.clientX - r.left) * 2, (e.clientY - r.top) * 2, 34, 0, 7); x.fill();
    const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] === 0) n++;
    if (n / (d.length / 64) > .32) setWon(true);
  };

  if (!open) return null;
  return (
    <>
      <div className={s.backdrop} onClick={close} aria-hidden="true" />
      <div className={`${s.scratch} ${won ? s.won : ''}`} role="dialog" aria-modal="true" aria-labelledby="sk-title">
        <img loading="lazy" decoding="async" className={s.lumi} src="/cartoon/lumi-cabeza.svg" alt="" width={150} height={140} />
        <button className={s.x} onClick={close} aria-label={t.close}>×</button>
        <div className={s.kicker}>{t.skK}</div>
        <h2 id="sk-title" className={s.skH}>{t.skH}</h2>
        <div className={s.ticket}>
          <div><b>{t.skV}</b><small>{t.skV2}</small></div>
          <canvas ref={cv} aria-label={t.skHint} onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => (down.current = false)} onClick={() => setWon(true)} />
        </div>
        <div className={s.hint}>{t.skHint}</div>
        <p className={s.skP}>{t.skP}</p>
        <a className={s.skBtn} href={signupHref()} onClick={close}>{t.skC}</a>
      </div>
    </>
  );
}
