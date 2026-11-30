import {expect, test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {buildMetadata, softwareLd, faqLd, breadcrumbLd, orgLd, SITE} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';

test('buildMetadata sets canonical and hreflang alternates', () => {
  const m = buildMetadata({locale: 'es', key: 'industry', itemId: 'barber', title: 'T', description: 'D'});
  expect(m.alternates?.canonical).toBe(`${SITE}/es/industrias/barberias`);
  expect(m.alternates?.languages).toEqual({
    en: `${SITE}/en/industries/barbershops`,
    es: `${SITE}/es/industrias/barberias`,
    'x-default': `${SITE}/en/industries/barbershops`,
  });
  expect(m.openGraph).toMatchObject({locale: 'es_ES', url: `${SITE}/es/industrias/barberias`, title: 'T'});
});

test('softwareLd lists the three plans in USD', () => {
  const ld = softwareLd('en') as {offers: {price: string; priceCurrency: string}[]};
  expect(ld.offers.map((o) => o.price)).toEqual(['29.00', '49.00', '99.00']);
  expect(ld.offers.every((o) => o.priceCurrency === 'USD')).toBe(true);
});

test('orgLd has contact and socials', () => {
  const ld = orgLd() as {email: string; sameAs: string[]};
  expect(ld.email).toBe('info@myloyalink.com');
  expect(ld.sameAs).toContain('https://www.instagram.com/myloyalink_es/');
});

test('breadcrumbLd builds absolute item urls', () => {
  const ld = breadcrumbLd([{name: 'Home', path: '/en'}, {name: 'Industries', path: '/en/industries'}]) as {itemListElement: {position: number; item: string}[]};
  expect(ld.itemListElement[1]).toMatchObject({position: 2, item: `${SITE}/en/industries`});
});

test('JsonLd escapes markup so the script cannot be closed early', () => {
  const data = faqLd([{q: 'Is it "safe"?', a: '</script><b>bold</b> & more'}]);
  const html = renderToStaticMarkup(<JsonLd data={data} />);
  const inner = html.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
  expect(inner).not.toContain('</script>');
  expect(inner).not.toContain('<b>');
  expect(JSON.parse(inner)).toEqual(data);
});
