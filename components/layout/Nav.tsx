import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {LOGIN_URL, signupHref} from '@/lib/links';
import {ui} from '@/content/ui';
import {Button} from '@/components/ui/Button';
import {NavClient} from './NavClient';
import s from './layout.module.css';

export function Nav({locale}: {locale: Locale}) {
  const t = ui[locale];
  const links = [
    {href: pathFor(locale, 'features'), label: t.nFeatures},
    {href: pathFor(locale, 'industries'), label: t.nIndustries},
    {href: pathFor(locale, 'how'), label: t.nHow},
    {href: pathFor(locale, 'pricing'), label: t.nPricing},
    {href: pathFor(locale, 'faq'), label: t.faqH},
  ];
  return (
    <header className={s.nav}>
      <Link href={pathFor(locale, 'home')} className={s.logo} aria-label="MyLoyalink">
        <img src="/brand/logo-dark-bg.png" alt="MyLoyalink" width={130} height={47} />
      </Link>
      <nav className={s.links} aria-label="Main">
        {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
      </nav>
      <div className={s.right}>
        <NavClient locale={locale} links={links} login={{href: LOGIN_URL, label: t.login}} cta={{href: signupHref(), label: t.ctaTrial}} />
        <a href={LOGIN_URL} className={s.login}>{t.login}</a>
        <Button href={signupHref()} variant="gold" size="md" className={s.cta}>{t.ctaTrial}</Button>
      </div>
    </header>
  );
}
