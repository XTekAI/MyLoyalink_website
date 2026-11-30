import type {Metadata} from 'next';
import type {Locale} from '@/lib/i18n';
import {buildMetadata} from '@/lib/seo';
import {sectionPages} from '@/content/pages';
import {industryById} from '@/content/industries';
import type {IndustryId} from '@/content/slugs';
import {IndustryPage} from './IndustryPage';
import {IndustriesIndex} from './IndustriesIndex';
import {FeaturePage, FeaturesIndex} from './FeaturePage';
import {featureById} from '@/content/features';
import type {FeatureId} from '@/content/slugs';

type SectionTpl = {metadata: (l: Locale) => Metadata; render: (l: Locale) => React.ReactNode};
type ItemTpl = {metadata: (l: Locale, id: string) => Metadata; render: (l: Locale, id: string) => React.ReactNode};

const sectionMeta = (key: keyof typeof sectionPages) => (locale: Locale) =>
  buildMetadata({locale, key, title: sectionPages[key].title[locale], description: sectionPages[key].description[locale]});

export const sectionTemplates: Partial<Record<string, SectionTpl>> = {
  industries: {metadata: sectionMeta('industries'), render: (l) => <IndustriesIndex locale={l} />},
  features: {metadata: sectionMeta('features'), render: (l) => <FeaturesIndex locale={l} />},
};

export const itemTemplates: Partial<Record<string, ItemTpl>> = {
  industry: {
    metadata: (locale, id) => {
      const i = industryById[id as IndustryId];
      return buildMetadata({locale, key: 'industry', itemId: id, title: i.title[locale], description: i.description[locale]});
    },
    render: (l, id) => <IndustryPage locale={l} id={id as IndustryId} />,
  },
  feature: {
    metadata: (locale, id) => {
      const f = featureById[id as FeatureId];
      return buildMetadata({locale, key: 'feature', itemId: id, title: f.title[locale], description: f.description[locale]});
    },
    render: (l, id) => <FeaturePage locale={l} id={id as FeatureId} />,
  },
};
