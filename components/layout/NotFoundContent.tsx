'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
import {Button} from '@/components/ui/Button';
import s from './not-found.module.css';

export function NotFoundContent({standalone = false}: {standalone?: boolean}) {
  const pathname = usePathname() || '/en';
  const locale = pathname.split('/')[1] === 'es' ? 'es' : 'en';
  const es = locale === 'es';
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  return (
    <div className={s.page}>
      {standalone && <header className={s.header}><Link href={`/${locale}`} aria-label="MyLoyalink"><img src="/brand/logo-dark-bg.png" alt="MyLoyalink" width={130} height={47} /></Link><div><Link href="/en">EN</Link><Link href="/es">ES</Link></div></header>}
      <section className={s.content} aria-labelledby="missing-title">
        <div className={s.art} aria-hidden="true">
          <span className={s.orbit} /><span className={s.orbitInner} /><i className={s.planet} />
          <span className={s.code}>4<span>0</span>4</span>
          <img src="/cartoon/orbi-saluda.svg" alt="" width={180} height={270} />
        </div>
        <span className={s.kicker}>{es ? 'Fuera de órbita' : 'Out of orbit'}</span>
        <h1 id="missing-title">{es ? 'Página no encontrada' : 'Page not found'}</h1>
        <p>{es ? 'Parece que este enlace se salió de órbita. Puede que la página haya cambiado de lugar o que la dirección esté incompleta.' : 'Looks like this link drifted out of orbit. The page may have moved, or the address may be incomplete.'}</p>
        <div className={s.actions}>
          <Button href={`/${locale}`} variant="gold" arrow>{es ? 'Volver al inicio' : 'Back to home'}</Button>
          <Link className={s.secondary} href={es ? '/es/funciones' : '/en/features'}>{es ? 'Explorar funciones' : 'Explore features'}<span aria-hidden="true">↗</span></Link>
        </div>
        <p className={s.help}>{es ? '¿Necesitas ayuda?' : 'Need a hand?'} <a href="mailto:info@myloyalink.com">info@myloyalink.com</a></p>
      </section>
    </div>
  );
}
