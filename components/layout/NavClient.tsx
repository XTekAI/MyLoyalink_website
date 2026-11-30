'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {locales, type Locale} from '@/lib/i18n';
import {switchLocalePath} from '@/lib/routes';
import s from './layout.module.css';

type L = {href: string; label: string};

export function NavClient({locale, links, login, cta}: {locale: Locale; links: L[]; login: L; cta: L}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <div className={s.lang} role="group" aria-label="Language">
        {locales.map((l) => (
          <Link key={l} href={switchLocalePath(pathname, l)} hrefLang={l} className={l === locale ? s.langOn : ''} aria-current={l === locale ? 'true' : undefined}>
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
      <button className={`${s.burger} ${open ? s.burgerOpen : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
      <div className={`${s.sheet} ${open ? s.sheetOpen : ''}`} aria-hidden={!open}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{transitionDelay: open ? `${80 + i * 50}ms` : '0ms'}} tabIndex={open ? 0 : -1}>{l.label}</Link>
        ))}
        <a href={login.href} style={{transitionDelay: open ? '300ms' : '0ms'}} tabIndex={open ? 0 : -1}>{login.label}</a>
        <a href={cta.href} className={s.sheetCta} style={{transitionDelay: open ? '350ms' : '0ms'}} tabIndex={open ? 0 : -1}>{cta.label}</a>
      </div>
    </>
  );
}
