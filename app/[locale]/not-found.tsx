import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap" style={{padding: '180px 0 120px', textAlign: 'center'}}>
      <img src="/cartoon/orbi-saluda.svg" alt="" width={180} height={270} style={{margin: '0 auto'}} />
      <h1 style={{fontSize: 'clamp(36px,5vw,60px)', margin: '20px 0 12px'}}>404</h1>
      <p style={{color: '#C9D2DF', marginBottom: 28}}>This page does not exist. / Esta página no existe.</p>
      <Link href="/en" style={{color: 'var(--color-gold)', fontWeight: 700, marginRight: 20}}>myloyalink.com/en</Link>
      <Link href="/es" style={{color: 'var(--color-gold)', fontWeight: 700}}>myloyalink.com/es</Link>
    </section>
  );
}
