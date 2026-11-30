import type {Metadata} from 'next';
import type {Locale} from '@/lib/i18n';
import {homeSeo} from '@/content/pages';
import {buildMetadata, softwareLd} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';
import {Hero} from '@/components/home/Hero';
import {Tale} from '@/components/home/Tale';
import {IndustrySwitcher} from '@/components/home/IndustrySwitcher';

type P = {params: Promise<{locale: Locale}>};

export async function generateMetadata({params}: P): Promise<Metadata> {
  const {locale} = await params;
  return buildMetadata({locale, key: 'home', title: homeSeo.title[locale], description: homeSeo.description[locale]});
}

export default async function Home({params}: P) {
  const {locale} = await params;
  return (
    <>
      <Hero locale={locale} />
      <Tale locale={locale} />
      <IndustrySwitcher locale={locale} />
      <JsonLd data={softwareLd(locale)} />
    </>
  );
}
