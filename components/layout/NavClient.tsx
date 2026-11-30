'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {locales, type Locale} from '@/lib/i18n';
import {switchLocalePath} from '@/lib/routes';
import {ui} from '@/content/ui';
import s from './layout.module.css';

type L = {href: string; label: string};

export function NavClient({locale, links, login, cta}: {locale: Locale; links: L[]; login: L; cta: L}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousTrigger = trigger.current;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    const desktop = window.matchMedia('(min-width: 1021px)');
    const onResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', onResize);
      previousTrigger?.focus({preventScroll: true});
    };
  }, [open]);

  const languages = (inMenu = false) => (
    <div className={s.lang} role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}>
      {locales.map((l) => (
        <Link key={l} href={switchLocalePath(pathname, l)} hrefLang={l} className={l === locale ? s.langOn : ''} aria-current={l === locale ? 'true' : undefined} onClick={inMenu ? () => setOpen(false) : undefined}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      {languages()}
      <button ref={trigger} className={`${s.burger} ${open ? s.burgerOpen : ''}`} aria-label={locale === 'es' ? 'Abrir menú' : 'Open menu'} aria-expanded={open} aria-controls={open ? 'mobile-navigation' : undefined} onClick={() => setOpen(true)}>
        <span /><span />
      </button>
      {open && createPortal(
        <dialog ref={dialog} id="mobile-navigation" className={`${s.sheet} ${s.sheetOpen}`} aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'} onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
          <div className={s.sheetTop}>
            {languages(true)}
            <button className={s.menuClose} onClick={() => setOpen(false)} aria-label={ui[locale].close} autoFocus>×</button>
          </div>
          <nav aria-label={locale === 'es' ? 'Principal' : 'Main'}>
            {links.map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{transitionDelay: `${80 + i * 50}ms`}} aria-current={pathname === l.href ? 'page' : undefined}>{l.label}</Link>
            ))}
            <a href={login.href}>{login.label}</a>
            <a href={cta.href} className={s.sheetCta}>{cta.label}</a>
          </nav>
        </dialog>, document.body,
      )}
    </>
  );
}
