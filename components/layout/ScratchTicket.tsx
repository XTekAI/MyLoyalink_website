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
  const [mobile, setMobile] = useState(false);
  const ticket = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const down = useRef(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch {}
    if (seen) return;
    let id: ReturnType<typeof setTimeout>;
    const show = () => {
      if (document.querySelector('dialog[open]')) { id = setTimeout(show, 1000); return; }
      setMobile(window.matchMedia('(max-width: 640px)').matches);
      setOpen(true);
    };
    id = setTimeout(show, 9000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)');
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch {}
  }, []);

  useEffect(() => {
    if (!open || !mobile) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const background = Array.from(document.querySelectorAll<HTMLElement>('body > header, body > main, body > footer, body > .skip'));
    const previousInert = background.map((el) => el.inert);
    background.forEach((el) => { el.inert = true; });
    document.body.style.overflow = 'hidden';
    ticket.current?.querySelector<HTMLButtonElement>('button')?.focus({preventScroll: true});
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const controls = ticket.current?.querySelectorAll<HTMLElement>('button, a[href], canvas[tabindex="0"]');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => {
      document.removeEventListener('keydown', trap);
      background.forEach((el, i) => { el.inert = previousInert[i]; });
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({preventScroll: true});
    };
  }, [open, mobile]);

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
      <div ref={ticket} className={`${s.scratch} ${won ? s.won : ''}`} role={mobile ? 'dialog' : 'complementary'} aria-modal={mobile ? true : undefined} aria-labelledby="sk-title">
        <img loading="lazy" decoding="async" className={s.lumi} src="/cartoon/lumi-cabeza.svg" alt="" width={150} height={140} />
        <button className={s.x} onClick={close} aria-label={t.close}>×</button>
        <div className={s.kicker}>{t.skK}</div>
        <h2 id="sk-title" className={s.skH}>{t.skH}</h2>
        <div className={s.ticket}>
          <div><b>{t.skV}</b><small>{t.skV2}</small></div>
          <canvas ref={cv} role="button" tabIndex={won ? -1 : 0} aria-label={t.skHint} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWon(true); } }} onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => (down.current = false)} onPointerCancel={() => (down.current = false)} onClick={() => setWon(true)} />
        </div>
        <div className={s.hint}>{t.skHint}</div>
        <p className={s.skP}>{t.skP}</p>
        <a className={s.skBtn} href={signupHref()} onClick={close}>{t.skC}</a>
      </div>
    </>
  );
}
