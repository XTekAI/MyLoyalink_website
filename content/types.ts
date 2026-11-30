import type {L} from '@/lib/i18n';
import type {FeatureId, IndustryId} from './slugs';

export type Faq = {q: string; a: string};
export type NotificationKind = 'birthday' | 'anniversary' | 'inactive' | 'nearReward' | 'geopush' | 'scheduled';

type SeoPage = {
  keyword: L<string>;
  h1: L<string>;
  title: L<string>;
  description: L<string>;
};

export type Industry = SeoPage & {
  id: IndustryId;
  name: L<string>;
  intro: L<string>;
  pains: L<string[]>;
  setup: L<{stamps: number; reward: string}>;
  notifications: L<{kind: NotificationKind; text: string}[]>;
  faqs: L<Faq[]>;
  demo: {business: string; colors: [string, string]; stampsOn: number; owner: string; storefront: string};
};

export type Feature = SeoPage & {
  id: FeatureId;
  name: L<string>;
  intro: L<string>;
  bullets: L<string[]>;
  faqs: L<Faq[]>;
  icon: string;
};

export type SectionPage = SeoPage & {intro: L<string>};

export type Plan = {id: string; name: string; price: string; popular: boolean; bullets: string[]};
