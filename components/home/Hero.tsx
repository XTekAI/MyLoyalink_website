import type {Locale} from '@/lib/i18n';
import {ui} from '@/content/ui';
import {homeSeo} from '@/content/pages';
import {pathFor} from '@/lib/routes';
import {signupHref} from '@/lib/links';
import {Button} from '@/components/ui/Button';
import {Underline} from '@/components/ui/Underline';
import {HeroPhones} from './HeroPhones';
import s from './hero.module.css';

/** Splits the H1 so its last word gets the accent treatment. */
function splitH1(h1: string) {
  const i = h1.lastIndexOf(' ');
  return [h1.slice(0, i), h1.slice(i + 1)];
}

export function Hero({locale}: {locale: Locale}) {
  const t = ui[locale];
  const [lead, last] = splitH1(homeSeo.h1[locale]);
  return (
    <section className={s.hero}>
      <Orbits />
      <div className={`wrap ${s.text}`}>
        <h1 className={s.h1}>{lead} <Underline accent>{last}</Underline></h1>
        <p className={s.sub}>{t.heroSub}</p>
        <div className={s.ctas}>
          <Button href={signupHref()} variant="gold" arrow>{t.ctaTrial}</Button>
          <a className={s.link} href="#configurator">{t.ctaBuild}</a>
        </div>
        <p className={s.fine}>{t.fine}</p>
      </div>
      <HeroPhones locale={locale} />
      <img className={s.peek} src="/cartoon/orbi-saluda.svg" alt="" width={210} height={315} />
      <HeroBanner locale={locale} />
    </section>
  );
}

function HeroBanner({locale}: {locale: Locale}) {
  const t = ui[locale];
  const items = [
    {icon: 'wallet', text: t.ban1, extra: true},
    {icon: 'qr', text: t.ban2},
    {icon: 'sellos', text: t.ban3},
  ];
  return (
    <div className={s.banner} data-hero-banner>
      <div className={`wrap ${s.bannerRow}`}>
        {items.map((it) => (
          <div key={it.icon} className={s.bannerItem}>
            <img src={`/cartoon/ic-${it.icon}.svg`} alt="" width={44} height={44} />
            <span>{it.text}</span>
            {it.extra && (
              <span className={s.walletLogos}>
                <img src="/brand/apple-wallet.svg" alt="Apple Wallet" width={26} height={22} />
                <img src="/brand/google-wallet.svg" alt="Google Wallet" width={26} height={22} />
              </span>
            )}
          </div>
        ))}
        <a className={s.bannerLink} href={pathFor(locale, 'how')}>{t.nHow}</a>
      </div>
    </div>
  );
}

function Orbits() {
  return (
    <div className={s.orbs} aria-hidden="true">
      <svg viewBox="0 0 1700 900">
        <ellipse cx="850" cy="420" rx="780" ry="250" /><ellipse cx="850" cy="420" rx="560" ry="360" transform="rotate(-12 850 420)" /><ellipse cx="900" cy="470" rx="420" ry="170" transform="rotate(8 900 470)" />
      </svg>
      <span className={`${s.planet} ${s.p1}`} /><span className={`${s.planet} ${s.p2}`} /><span className={`${s.planet} ${s.p3}`} />
    </div>
  );
}
