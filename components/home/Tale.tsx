'use client';
import {useEffect, useRef, useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {Stamps} from '@/components/product/Stamps';
import {Notification} from '@/components/product/Notification';
import s from './tale.module.css';

type Scene = {bg: string; chars: {src: string; style: React.CSSProperties}[]; extra?: React.ReactNode};

export function Tale({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [active, setActive] = useState(0);
  const [stamps, setStamps] = useState(0);
  const markers = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.k))),
      {rootMargin: '-45% 0px -45% 0px'},
    );
    markers.current.forEach((m) => m && io.observe(m));
    return () => io.disconnect();
  }, []);

  // Stamps fill while chapter 2 (index 1) is on screen.
  useEffect(() => {
    if (active !== 1) return;
    let n = 0;
    const id = setInterval(() => { n = Math.min(3, n + 1); setStamps(n); if (n === 3) clearInterval(id); }, 500);
    return () => { clearInterval(id); setStamps(0); };
  }, [active]);

  const chapters: {h: string; p: string; scene: Scene}[] = [
    {h: t.t0h, p: t.t0p, scene: {bg: 'esc-calle', chars: [{src: 'ana-cafe-pie', style: {left: '-6%', width: '62%'}}, {src: 'lucia-cliente-pie', style: {right: '-8%', width: '58%'}}],
      extra: <div className={s.paper} aria-hidden="true">{Array.from({length: 8}, (_, i) => <i key={i} />)}</div>}},
    {h: t.t1h, p: t.t1p, scene: {bg: 'esc-interior', chars: [{src: 'ana-cafe-telefono', style: {left: '-4%', width: '64%'}}],
      extra: <div className={s.mpass}><div className={s.mpassHead}><span className={s.badge}>A</span>Café Ana</div><Stamps on={active === 1 ? stamps : 3} /><div className={s.mlabel}>{t.freeLatte}</div></div>}},
    {h: t.t2h, p: t.t2p, scene: {bg: 'esc-interior', chars: [{src: 'lucia-cliente-telefono', style: {left: '-2%', width: '62%'}}],
      extra: <img loading="lazy" decoding="async" className={s.qr} src="/cartoon/ic-qr.svg" alt="" width={96} height={96} />}},
    {h: t.t3h, p: t.t3p, scene: {bg: 'esc-parque', chars: [{src: 'pepe-cliente-telefono', style: {left: '-8%', width: '56%'}}, {src: 'sam-cliente-telefono', style: {right: '-8%', width: '56%'}}],
      extra: <>
        <Notification app="Café Ana" time={t.now} icon="cumpleanos" text={t.tn1} className={`${s.n} ${s.n1}`} />
        <Notification app="Café Ana" time={t.now} icon="inactividad" text={t.tn2} className={`${s.n} ${s.n2}`} />
      </>}},
    {h: t.t4h, p: t.t4p, scene: {bg: 'esc-muestra-clientes', chars: [{src: 'ana-cafe-saluda', style: {left: '-14%', width: '46%'}}]}},
  ];

  return (
    <section className={s.tale} aria-labelledby="tale-title">
      {chapters.map((_, k) => <span key={k} ref={(el) => { markers.current[k] = el; }} data-k={k} className={s.mark} style={{top: `${k * 100}svh`}} />)}
      <div className={s.stage}>
        <div className={`wrap ${s.grid}`}>
          <div className={s.textCol}>
            <h2 id="tale-title" className={s.srOnly}>{locale === 'es' ? 'La historia de Ana' : "Ana's story"}</h2>
            <div className={s.dots} aria-hidden="true">{chapters.map((_, k) => <i key={k} className={k <= active ? s.dotOn : ''} />)}</div>
            <div className={s.lumi}><img loading="lazy" decoding="async" src="/cartoon/lumi-cabeza.svg" alt="" width={110} height={103} /><span>{t.lumi}</span></div>
          </div>
          <div className={s.chapters}>
            {chapters.map((c, k) => (
              <article key={k} data-tale-chapter className={`${s.chapter} ${k === active ? s.on : ''}`}>
                <div className={s.copy}><h3>{c.h}</h3><p>{c.p}</p></div>
                <div className={s.frame} data-scene>
                  <img loading="lazy" decoding="async" className={s.bg} src={`/cartoon/${c.scene.bg}.svg`} alt="" />
                  {c.scene.chars.map((ch) => <img loading="lazy" decoding="async" key={ch.src} className={s.ch} src={`/cartoon/${ch.src}.svg`} alt="" style={ch.style} />)}
                  {c.scene.extra}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
