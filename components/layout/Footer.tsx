import Link from 'next/link';
import type {Locale} from '@/lib/i18n';
import {pathFor} from '@/lib/routes';
import {ui} from '@/content/ui';
import {industries} from '@/content/industries';
import {features} from '@/content/features';
import s from './layout.module.css';

const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/myloyalink/'],
  ['Instagram ES', 'https://www.instagram.com/myloyalink_es/'],
  ['Facebook', 'https://www.facebook.com/people/My-Loyalink/61590445751640/'],
  ['LinkedIn', 'https://www.linkedin.com/in/my-loyalink-231205415/'],
  ['X', 'https://x.com/MyLoyalink'],
] as const;

export function Footer({locale}: {locale: Locale}) {
  const t = ui[locale];
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.fgrid}`}>
        <div>
          <img loading="lazy" decoding="async" src="/brand/logo-dark-bg.png" alt="MyLoyalink" width={150} height={54} />
          <p className={s.ftag}>{t.ftTag}</p>
          <p className={s.contact}>info@myloyalink.com<br />+1 609-912-6800</p>
        </div>
        <div>
          <p className={s.fh}>{t.ftProduct}</p>
          <Link href={pathFor(locale, 'features')}>{t.nFeatures}</Link>
          {features.map((f) => <Link key={f.id} href={pathFor(locale, 'feature', f.id)}>{f.name[locale]}</Link>)}
          <Link href={pathFor(locale, 'pricing')}>{t.nPricing}</Link>
        </div>
        <div>
          <p className={s.fh}>{t.ftIndustries}</p>
          {industries.map((i) => <Link key={i.id} href={pathFor(locale, 'industry', i.id)}>{i.name[locale]}</Link>)}
        </div>
        <div>
          <p className={s.fh}>{t.ftCompany}</p>
          <Link href={pathFor(locale, 'about')}>{locale === 'es' ? 'Nosotros' : 'About'}</Link>
          <Link href={pathFor(locale, 'how')}>{t.nHow}</Link>
          <Link href={pathFor(locale, 'faq')}>FAQ</Link>
          <p className={s.fh} style={{marginTop: 22}}>{t.ftLegal}</p>
          <Link href={pathFor(locale, 'privacy')}>{locale === 'es' ? 'Privacidad' : 'Privacy Policy'}</Link>
          <Link href={pathFor(locale, 'terms')}>{locale === 'es' ? 'Términos' : 'Terms of Service'}</Link>
          <Link href={pathFor(locale, 'cookies')}>{locale === 'es' ? 'Cookies' : 'Cookie Policy'}</Link>
        </div>
      </div>
      <div className={`wrap ${s.fbottom}`}>
        <span>© 2026 MyLoyalink. {t.rights}</span>
        <span className={s.social}>{SOCIAL.map(([n, u]) => <a key={u} href={u} rel="noopener" target="_blank">{n}</a>)}</span>
      </div>
    </footer>
  );
}
