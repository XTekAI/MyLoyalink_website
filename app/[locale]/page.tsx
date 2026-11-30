import type {Metadata} from 'next';
import type {Locale} from '@/lib/i18n';
import {homeFaq, homeSeo} from '@/content/pages';
import {buildMetadata, softwareLd} from '@/lib/seo';
import {JsonLd} from '@/components/seo/JsonLd';
import {Hero} from '@/components/home/Hero';
import {Tale} from '@/components/home/Tale';
import {IndustrySwitcher} from '@/components/home/IndustrySwitcher';
import {StampStory} from '@/components/home/StampStory';
import {Notifications} from '@/components/home/Notifications';
import {ScheduleComposer} from '@/components/home/ScheduleComposer';
import {Configurator} from '@/components/home/Configurator';
import {Faq, FinalCta, GeoPush, HowItWorks, Pricing} from '@/components/home/StaticSections';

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
      <StampStory locale={locale} />
      <Notifications locale={locale} />
      <ScheduleComposer locale={locale} />
      <Configurator locale={locale} />
      <HowItWorks locale={locale} />
      <GeoPush locale={locale} />
      <Pricing locale={locale} />
      <Faq locale={locale} faqs={homeFaq[locale]} />
      <FinalCta locale={locale} />
      <JsonLd data={softwareLd(locale)} />
    </>
  );
}
