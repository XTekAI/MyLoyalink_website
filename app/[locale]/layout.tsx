import '../globals.css';
import {notFound} from 'next/navigation';
import {fontVars} from '../fonts';
import {isLocale, locales} from '@/lib/i18n';
import {Nav} from '@/components/layout/Nav';
import {Footer} from '@/components/layout/Footer';
import {ScratchTicket} from '@/components/layout/ScratchTicket';
import {JsonLd} from '@/components/seo/JsonLd';
import {orgLd, websiteLd, SITE} from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export const metadata = {metadataBase: new URL(SITE), icons: {icon: '/brand/icon.png', apple: '/brand/icon.png'}};

export default async function LocaleLayout({children, params}: {children: React.ReactNode; params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={fontVars}>
      <body>
        <a href="#main" className="skip">{locale === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
        <Nav locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <ScratchTicket locale={locale} />
        <JsonLd data={[orgLd(), websiteLd(locale)]} />
      </body>
    </html>
  );
}
